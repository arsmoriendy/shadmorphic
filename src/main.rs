mod output;
mod prelude;
mod utils;
mod watcher;

use std::collections::BTreeSet;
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
    #[arg(long, value_name = "DIR", default_value = "templates", short = 'd')]
    templates_dir: PathBuf,

    /// Glob selecting templates, relative to the working directory or absolute.
    /// Defaults to `<templates-dir>/**/*.tsx` and must stay under the templates
    /// directory.
    #[arg(long, value_name = "GLOB", short = 'g')]
    templates_glob: Option<String>,

    /// Directory rendered templates and mirrored files are written to.
    #[arg(long, value_name = "DIR", default_value = "output", short = 'o')]
    output_dir: PathBuf,

    /// JSON5 file providing the Tera render context. Repeat to merge files;
    /// later files override earlier ones.
    #[arg(
        long,
        value_name = "FILE",
        default_value = "context.json5",
        short = 'c'
    )]
    context_file: Vec<PathBuf>,

    /// Glob patterns to exclude from templates and mirrored files, relative to
    /// the templates directory. Repeat to exclude more than one. Defaults to
    /// `node_modules`.
    #[arg(long, value_name = "GLOB", default_value = "node_modules", short = 'e')]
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

struct ContextSource {
    path: PathBuf,
    value: serde_json::Value,
}

struct ContextFiles {
    sources: Vec<ContextSource>,
}

impl ContextFiles {
    fn load(paths: &[PathBuf]) -> Result<Self> {
        let mut sources: Vec<ContextSource> = Vec::with_capacity(paths.len());

        for path in paths {
            let path = fs::canonicalize(path)
                .with_context(|| format!("failed to resolve context file {}", path.display()))?;

            if sources.iter().any(|source| source.path == path) {
                trace!("skip duplicate context file {}", path.display());
                continue;
            }

            let value = load_context_value(&path)?;
            sources.push(ContextSource { path, value });
        }

        if sources.is_empty() {
            anyhow::bail!("at least one context file is required");
        }

        Ok(Self { sources })
    }

    fn context(&self) -> Result<Context> {
        let mut merged = serde_json::Map::new();

        for source in &self.sources {
            let serde_json::Value::Object(map) = source.value.clone() else {
                unreachable!("context files are validated as objects");
            };

            for (key, value) in map {
                match merged.get_mut(&key) {
                    Some(existing) => {
                        trace!(
                            "context key {key} from {} overrides earlier value",
                            source.path.display()
                        );
                        merge_value(existing, value);
                    }
                    None => {
                        merged.insert(key, value);
                    }
                }
            }
        }

        debug!(
            "merged context with {} top-level keys from {} file(s)",
            merged.len(),
            self.sources.len()
        );

        Context::from_serialize(&serde_json::Value::Object(merged))
            .context("failed to build Tera context from merged files")
    }

    fn watch_dirs(&self) -> Vec<PathBuf> {
        let mut dirs = BTreeSet::new();

        for source in &self.sources {
            if let Some(parent) = source.path.parent() {
                dirs.insert(parent.to_path_buf());
            }
        }

        dirs.into_iter().collect()
    }

    fn contains(&self, path: &Path) -> bool {
        self.sources.iter().any(|source| source.path == path)
    }
}

fn merge_value(target: &mut serde_json::Value, source: serde_json::Value) {
    match (target, source) {
        (serde_json::Value::Object(target), serde_json::Value::Object(source)) => {
            for (key, value) in source {
                match target.get_mut(&key) {
                    Some(existing) => merge_value(existing, value),
                    None => {
                        target.insert(key, value);
                    }
                }
            }
        }
        (target, source) => *target = source,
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
    let mut contexts = ContextFiles::load(&cli.context_file)?;
    let (tx, rx) = mpsc::channel();

    info!("starting shadmorphic templater");
    info!(
        "templates: {} (glob {})",
        templates.dir.display(),
        templates.glob
    );
    info!("output: {}", cli.output_dir.display());
    info!(
        "context: {}",
        contexts
            .sources
            .iter()
            .map(|source| source.path.display().to_string())
            .collect::<Vec<_>>()
            .join(", ")
    );
    info!("exclude: {}", cli.exclude.join(", "));
    debug!("absolute templates dir: {}", templates.dir.display());

    let handler = watcher::NotifyHandler::new(tx.clone());
    let mut watcher = recommended_watcher(handler)?;

    trace!("watching {} recursively", templates.dir.display());
    watcher.watch(&templates.dir, RecursiveMode::Recursive)?;

    // Watch the parent directories rather than the files so atomic saves (which
    // replace the file) still produce events.
    let mut context_watcher = recommended_watcher(watcher::NotifyHandler::new(tx))?;
    for dir in contexts.watch_dirs() {
        trace!("watching {} for context changes", dir.display());
        context_watcher.watch(&dir, RecursiveMode::NonRecursive)?;
    }

    let mut tera = new_tera()?;
    load_templates(&mut tera, &templates)?;
    debug!("loaded {} templates", tera.get_template_names().count());

    let mut ctx = contexts.context()?;

    info!("rendering {} templates", tera.get_template_names().count());
    output::render_all(&tera, &ctx, &cli.output_dir)?;
    output::copy_all(&tera, &templates, &cli.output_dir)?;
    info!("ready; watching for changes");

    loop {
        let batch = watcher::recv_batch(&rx)?;
        trace!("received batch of {} events", batch.len());

        let (context_events, batch) = split_context_events(batch, &contexts);

        if !context_events.is_empty() {
            if let Some(new_ctx) =
                reload_context(&mut contexts, &tera, &cli.output_dir, &context_events)?
            {
                ctx = new_ctx;
            }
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
    contexts: &ContextFiles,
) -> (Vec<WatchEvent>, Vec<WatchEvent>) {
    batch
        .into_iter()
        .partition(|(_, path)| contexts.contains(path))
}

fn reload_context(
    contexts: &mut ContextFiles,
    tera: &Tera,
    output_dir: &Path,
    events: &[WatchEvent],
) -> Result<Option<Context>> {
    let mut updated = false;

    for source in &mut contexts.sources {
        let path_events = events
            .iter()
            .filter(|(_, path)| path == &source.path)
            .collect::<Vec<_>>();

        if path_events.is_empty() {
            continue;
        }

        let modified = path_events
            .iter()
            .any(|(kind, _)| matches!(kind, EventKind::Create(_) | EventKind::Modify(_)));

        if !modified {
            warn!(
                "context file {} was removed; keeping last good value",
                source.path.display()
            );
            continue;
        }

        match load_context_value(&source.path) {
            Ok(value) => {
                source.value = value;
                updated = true;
                info!("reloaded context file {}", source.path.display());
            }
            Err(err) => warn!(
                "failed to reload context file {}; keeping last good value: {err:#}",
                source.path.display()
            ),
        }
    }

    if !updated {
        return Ok(None);
    }

    let ctx = contexts.context()?;
    info!("context changed; re-rendering all templates");
    output::render_all(tera, &ctx, output_dir)?;

    Ok(Some(ctx))
}

fn init_logging() {
    env_logger::Builder::from_env(env_logger::Env::default().default_filter_or("shadmorphic=info"))
        .format_timestamp_millis()
        .init();
}

fn load_context_value(path: &Path) -> Result<serde_json::Value> {
    trace!("reading context from {}", path.display());

    let contents = fs::read_to_string(path)
        .with_context(|| format!("failed to read context file {}", path.display()))?;
    let value: serde_json::Value = json5::from_str(&contents)
        .with_context(|| format!("failed to parse context file {}", path.display()))?;

    let serde_json::Value::Object(map) = &value else {
        anyhow::bail!("context file {} must contain a JSON object", path.display());
    };

    let keys = map
        .keys()
        .map(String::as_str)
        .collect::<Vec<_>>()
        .join(", ");
    debug!(
        "loaded context file {} with {} top-level keys ({keys})",
        path.display(),
        map.len()
    );

    Ok(value)
}
