mod output;
mod prelude;
mod utils;
mod watcher;

use std::sync::mpsc;

use anyhow::Context as _;
use clap::Parser;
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
}

impl Cli {
    fn templates_glob(&self) -> String {
        self.templates_glob
            .clone()
            .unwrap_or_else(|| format!("{}/**/*.tsx", self.templates_dir.display()))
    }
}

fn main() -> Result<()> {
    init_logging();

    let cli = Cli::parse();
    let templates_dir = path::absolute(&cli.templates_dir)?;
    let templates_glob = cli.templates_glob();
    let context_path = fs::canonicalize(&cli.context_file).with_context(|| {
        format!(
            "failed to resolve context file {}",
            cli.context_file.display()
        )
    })?;
    let (tx, rx) = mpsc::channel();

    info!("starting shadmorphic templater");
    info!(
        "templates: {} (glob {templates_glob})",
        templates_dir.display()
    );
    info!("output: {}", cli.output_dir.display());
    info!("context: {}", context_path.display());
    debug!("absolute templates dir: {}", templates_dir.display());

    let handler = watcher::NotifyHandler::new(tx.clone());
    let mut watcher = recommended_watcher(handler)?;

    trace!("watching {} recursively", templates_dir.display());
    watcher.watch(&templates_dir, RecursiveMode::Recursive)?;

    // Watch the parent directory rather than the file so atomic saves (which
    // replace the file) still produce events.
    let context_dir = context_path.parent().unwrap_or_else(|| Path::new("."));
    let mut context_watcher = recommended_watcher(watcher::NotifyHandler::new(tx))?;
    trace!("watching {} for context changes", context_dir.display());
    context_watcher.watch(context_dir, RecursiveMode::NonRecursive)?;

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

    tera.load_from_glob(&templates_glob)?;
    debug!("loaded {} templates", tera.get_template_names().count());

    let mut ctx = load_context(&context_path)?;

    info!("rendering {} templates", tera.get_template_names().count());
    output::render_all(&tera, &ctx, &cli.output_dir)?;
    output::copy_all(&tera, &templates_dir, &cli.output_dir)?;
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
            .filter(|(_, path)| path.starts_with(&templates_dir))
            .collect();

        if batch.is_empty() {
            continue;
        }

        output::apply_events(&mut tera, &ctx, &templates_dir, &cli.output_dir, batch)?;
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
