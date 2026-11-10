mod output;
mod prelude;
mod utils;
mod watcher;

use std::sync::mpsc;

use anyhow::Context as _;
use clap::Parser;
use globset::GlobBuilder;
use notify::{EventKind, RecursiveMode, Watcher, recommended_watcher};
use prelude::*;
use watcher::WatchEvent;

#[derive(Parser)]
#[command(version, about = "Render and watch shadmorphic templates")]
struct Cli {
    /// Directory containing the source templates.
    #[arg(long, value_name = "DIR", default_value = "templates")]
    templates_dir: PathBuf,

    /// Glob selecting templates, relative to the working directory or absolute.
    /// Defaults to `<templates-dir>/**/*.tsx` and must stay under the templates
    /// directory.
    #[arg(long, value_name = "GLOB")]
    templates_glob: Option<String>,

    /// Directory rendered templates and mirrored files are written to.
    #[arg(long, value_name = "DIR", default_value = "output")]
    output_dir: PathBuf,

    /// JSON file providing the Tera render context.
    #[arg(long, value_name = "FILE", default_value = "context.json")]
    context_file: PathBuf,

    /// Glob patterns to exclude from templates and mirrored files, relative to
    /// the templates directory. Repeat to exclude more than one. Defaults to
    /// `node_modules`.
    #[arg(long, value_name = "GLOB", default_value = "node_modules")]
    exclude: Vec<String>,
}

impl Cli {
    fn templates_glob(&self) -> String {
        self.templates_glob
            .clone()
            .unwrap_or_else(|| format!("{}/**/*.tsx", self.templates_dir.display()))
    }
}

pub(crate) struct Templates {
    pub(crate) dir: PathBuf,
    pub(crate) glob: String,
    pub(crate) exclude: Exclude,
}

pub(crate) struct Exclude {
    matchers: Vec<globset::GlobMatcher>,
}

impl Exclude {
    fn new(patterns: &[String]) -> Result<Self> {
        let mut matchers = Vec::with_capacity(patterns.len());

        for pattern in patterns {
            if pattern.is_empty() {
                anyhow::bail!("exclude pattern must not be empty");
            }

            let matcher = GlobBuilder::new(pattern)
                .literal_separator(true)
                .build()
                .with_context(|| format!("invalid exclude pattern {pattern}"))?
                .compile_matcher();
            matchers.push(matcher);
        }

        Ok(Self { matchers })
    }

    pub(crate) fn is_match(&self, relative: &Path) -> bool {
        let relative = relative.to_string_lossy().replace('\\', "/");

        self.matchers.iter().any(|matcher| {
            matcher.is_match(&relative)
                || relative
                    .split('/')
                    .any(|component| !component.is_empty() && matcher.is_match(component))
        })
    }
}

fn new_tera() -> Result<Tera> {
    let mut tera = Tera::default();

    tera.set_delimiters(tera::Delimiters {
        variable_start: "<<".into(),
        variable_end: ">>".into(),
        block_start: "<%".into(),
        block_end: "%>".into(),
        comment_start: "<#".into(),
        comment_end: "#>".into(),
    })?;
    trace!("configured Tera delimiters: << >>, <% %>, <# #>");

    Ok(tera)
}

pub(crate) fn load_templates(tera: &mut Tera, templates: &Templates) -> Result<()> {
    let entries = tera::load_from_glob(&templates.glob)?;
    let mut loaded = new_tera()?;
    let mut files = Vec::with_capacity(entries.len());

    for (path, name) in entries {
        if templates.exclude.is_match(Path::new(&name)) {
            trace!("skip excluded template {name}");
            continue;
        }

        files.push((path, Some(name)));
    }

    loaded.add_template_files(files)?;
    *tera = loaded;

    Ok(())
}

fn main() -> Result<()> {
    init_logging();

    let cli = Cli::parse();
    let templates = Templates {
        dir: path::absolute(&cli.templates_dir)?,
        glob: cli.templates_glob(),
        exclude: Exclude::new(&cli.exclude)?,
    };
    let context_path = fs::canonicalize(&cli.context_file).with_context(|| {
        format!(
            "failed to resolve context file {}",
            cli.context_file.display()
        )
    })?;
    let (tx, rx) = mpsc::channel();

    info!("starting shadmorphic templater");
    info!(
        "templates: {} (glob {})",
        templates.dir.display(),
        templates.glob
    );
    info!("output: {}", cli.output_dir.display());
    info!("context: {}", context_path.display());
    info!("exclude: {}", cli.exclude.join(", "));
    debug!("absolute templates dir: {}", templates.dir.display());

    let handler = watcher::NotifyHandler::new(tx.clone());
    let mut watcher = recommended_watcher(handler)?;

    trace!("watching {} recursively", templates.dir.display());
    watcher.watch(&templates.dir, RecursiveMode::Recursive)?;

    // Watch the parent directory rather than the file so atomic saves (which
    // replace the file) still produce events.
    let context_dir = context_path.parent().unwrap_or_else(|| Path::new("."));
    let mut context_watcher = recommended_watcher(watcher::NotifyHandler::new(tx))?;
    trace!("watching {} for context changes", context_dir.display());
    context_watcher.watch(context_dir, RecursiveMode::NonRecursive)?;

    let mut tera = new_tera()?;
    load_templates(&mut tera, &templates)?;
    debug!("loaded {} templates", tera.get_template_names().count());

    let mut ctx = load_context(&context_path)?;

    info!("rendering {} templates", tera.get_template_names().count());
    output::render_all(&tera, &ctx, &cli.output_dir)?;
    output::copy_all(&tera, &templates, &cli.output_dir)?;
    info!("ready; watching for changes");

    loop {
        let batch = watcher::recv_batch(&rx)?;
        trace!("received batch of {} events", batch.len());

        let (context_events, batch) = split_context_events(batch, &context_path);

        if !context_events.is_empty() {
            reload_context(
                &mut ctx,
                &tera,
                &context_path,
                &cli.output_dir,
                &context_events,
            )?;
        }

        // The context watch also reports unrelated files in its directory.
        let batch: Vec<WatchEvent> = batch
            .into_iter()
            .filter(|(_, path)| path.starts_with(&templates.dir))
            .collect();

        if batch.is_empty() {
            continue;
        }

        output::apply_events(&mut tera, &ctx, &templates, &cli.output_dir, batch)?;
    }
}

fn split_context_events(
    batch: Vec<WatchEvent>,
    context_path: &Path,
) -> (Vec<WatchEvent>, Vec<WatchEvent>) {
    batch
        .into_iter()
        .partition(|(_, path)| path.as_path() == context_path)
}

fn reload_context(
    ctx: &mut Context,
    tera: &Tera,
    context_path: &Path,
    output_dir: &Path,
    events: &[WatchEvent],
) -> Result<()> {
    let changed = events
        .iter()
        .any(|(kind, _)| matches!(kind, EventKind::Create(_) | EventKind::Modify(_)));

    if !changed {
        warn!(
            "context file {} was removed; keeping previous context",
            context_path.display()
        );
        return Ok(());
    }

    match load_context(context_path) {
        Ok(new_ctx) => {
            *ctx = new_ctx;
            info!("context changed; re-rendering all templates");
            output::render_all(tera, ctx, output_dir)
        }
        Err(err) => {
            warn!("failed to reload context; keeping previous context: {err:#}");
            Ok(())
        }
    }
}

fn init_logging() {
    env_logger::Builder::from_env(env_logger::Env::default().default_filter_or("shadmorphic=info"))
        .format_timestamp_millis()
        .init();
}

fn load_context(path: &Path) -> Result<Context> {
    trace!("reading context from {}", path.display());

    let contents = fs::read_to_string(path)
        .with_context(|| format!("failed to read context file {}", path.display()))?;
    let value: serde_json::Value = serde_json::from_str(&contents)
        .with_context(|| format!("failed to parse context file {}", path.display()))?;

    if !value.is_object() {
        anyhow::bail!("context file {} must contain a JSON object", path.display());
    }

    if let Some(map) = value.as_object() {
        let keys = map
            .keys()
            .map(String::as_str)
            .collect::<Vec<_>>()
            .join(", ");
        debug!("loaded context with {} top-level keys ({keys})", map.len());
    }

    Context::from_serialize(&value)
        .with_context(|| format!("failed to load context file {}", path.display()))
}
