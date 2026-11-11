mod output;
mod prelude;
mod utils;
mod watcher;

use std::collections::{BTreeMap, BTreeSet};
use std::ffi::OsStr;
use std::sync::mpsc;

use anyhow::Context as _;
use clap::Parser;
use globset::GlobBuilder;
use notify::{RecursiveMode, Watcher, recommended_watcher};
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

    /// Directory containing JSON5 context files. Every `*.json5` file directly
    /// inside is deep-merged in filename order.
    #[arg(long, value_name = "DIR", default_value = "context", short = 'c')]
    context_dir: PathBuf,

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

struct ContextFiles {
    dir: PathBuf,
    values: BTreeMap<PathBuf, serde_json::Value>,
}

impl ContextFiles {
    fn load(dir: &Path) -> Result<Self> {
        let dir = fs::canonicalize(dir)
            .with_context(|| format!("failed to resolve context directory {}", dir.display()))?;
        let paths = discover_context_files(&dir)?;

        if paths.is_empty() {
            anyhow::bail!("no .json5 context files found in {}", dir.display());
        }

        let mut values = BTreeMap::new();

        for path in paths {
            let value = load_context_value(&path)?;
            values.insert(path, value);
        }

        Ok(Self { dir, values })
    }

    fn context(&self) -> Result<Context> {
        let mut merged = serde_json::Map::new();

        for (path, value) in &self.values {
            let serde_json::Value::Object(map) = value.clone() else {
                unreachable!("context files are validated as objects");
            };

            for (key, value) in map {
                match merged.get_mut(&key) {
                    Some(existing) => {
                        trace!(
                            "context key {key} from {} overrides earlier value",
                            path.display()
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
            self.values.len()
        );

        Context::from_serialize(&serde_json::Value::Object(merged))
            .context("failed to build Tera context from merged files")
    }

    fn refresh(&mut self) -> Result<()> {
        let paths = discover_context_files(&self.dir)?;
        let present = paths.iter().cloned().collect::<BTreeSet<_>>();

        for path in self
            .values
            .keys()
            .filter(|path| !present.contains(*path))
            .cloned()
            .collect::<Vec<_>>()
        {
            info!("context file {} was removed", path.display());
        }

        self.values.retain(|path, _| present.contains(path));

        for path in paths {
            match load_context_value(&path) {
                Ok(value) => {
                    self.values.insert(path, value);
                }
                Err(err) if self.values.contains_key(&path) => warn!(
                    "failed to reload context file {}; keeping last good value: {err:#}",
                    path.display()
                ),
                Err(err) => warn!(
                    "failed to load context file {}; skipping: {err:#}",
                    path.display()
                ),
            }
        }

        Ok(())
    }

    fn keys(&self) -> BTreeSet<&str> {
        self.values
            .values()
            .flat_map(|value| {
                value
                    .as_object()
                    .expect("context files are validated as objects")
                    .keys()
                    .map(String::as_str)
            })
            .collect()
    }

    fn dir(&self) -> &Path {
        &self.dir
    }

    fn is_context_event(&self, path: &Path) -> bool {
        path.parent() == Some(self.dir.as_path()) && path.extension() == Some(OsStr::new("json5"))
    }
}

fn discover_context_files(dir: &Path) -> Result<Vec<PathBuf>> {
    let mut paths = fs::read_dir(dir)
        .with_context(|| format!("failed to read context directory {}", dir.display()))?
        .collect::<io::Result<Vec<_>>>()?
        .into_iter()
        .map(|entry| entry.path())
        .filter(|path| path.is_file() && path.extension() == Some(OsStr::new("json5")))
        .collect::<Vec<_>>();

    paths.sort();
    trace!(
        "discovered {} context file(s) in {}",
        paths.len(),
        dir.display()
    );

    Ok(paths)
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
    let mut contexts = ContextFiles::load(&cli.context_dir)?;
    let (tx, rx) = mpsc::channel();

    info!("starting shadmorphic templater");
    info!(
        "templates: {} (glob {})",
        templates.dir.display(),
        templates.glob
    );
    info!("output: {}", cli.output_dir.display());
    info!(
        "context: {} ({} file(s))",
        contexts.dir().display(),
        contexts.values.len()
    );
    info!("exclude: {}", cli.exclude.join(", "));
    debug!("absolute templates dir: {}", templates.dir.display());

    let handler = watcher::NotifyHandler::new(tx.clone());
    let mut watcher = recommended_watcher(handler)?;

    trace!("watching {} recursively", templates.dir.display());
    watcher.watch(&templates.dir, RecursiveMode::Recursive)?;

    // Watch the directory rather than individual files so atomic saves (which
    // replace files) and added/removed context files still produce events.
    let mut context_watcher = recommended_watcher(watcher::NotifyHandler::new(tx))?;
    trace!("watching {} for context changes", contexts.dir().display());
    context_watcher.watch(contexts.dir(), RecursiveMode::NonRecursive)?;

    let mut tera = new_tera()?;
    load_templates(&mut tera, &templates)?;
    debug!("loaded {} templates", tera.get_template_names().count());

    let mut ctx = contexts.context()?;
    let mut unused = BTreeSet::new();

    info!("rendering {} templates", tera.get_template_names().count());
    output::render_all(&tera, &ctx, &cli.output_dir)?;
    output::copy_all(&tera, &templates, &cli.output_dir)?;
    report_unused_context(&tera, &contexts, &mut unused);
    info!("ready; watching for changes");

    loop {
        let batch = watcher::recv_batch(&rx)?;
        trace!("received batch of {} events", batch.len());

        let (context_events, batch) = split_context_events(batch, &contexts);

        if !context_events.is_empty() {
            if let Some(new_ctx) = reload_context(&mut contexts, &tera, &cli.output_dir)? {
                ctx = new_ctx;
                report_unused_context(&tera, &contexts, &mut unused);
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
        report_unused_context(&tera, &contexts, &mut unused);
    }
}

fn split_context_events(
    batch: Vec<WatchEvent>,
    contexts: &ContextFiles,
) -> (Vec<WatchEvent>, Vec<WatchEvent>) {
    batch
        .into_iter()
        .partition(|(_, path)| contexts.is_context_event(path))
}

fn reload_context(
    contexts: &mut ContextFiles,
    tera: &Tera,
    output_dir: &Path,
) -> Result<Option<Context>> {
    contexts.refresh()?;

    if contexts.values.is_empty() {
        warn!(
            "no .json5 context files in {}; keeping previous context",
            contexts.dir().display()
        );
        return Ok(None);
    }

    let ctx = contexts.context()?;
    info!("context changed; re-rendering all templates");
    output::render_all(tera, &ctx, output_dir)?;

    Ok(Some(ctx))
}

fn unused_context_keys(tera: &Tera, contexts: &ContextFiles) -> Result<BTreeSet<String>> {
    let mut used = BTreeSet::new();

    for name in tera.get_template_names() {
        used.extend(
            tera.get_template_variables(name)?
                .into_iter()
                .map(str::to_owned),
        );
    }

    Ok(contexts
        .keys()
        .into_iter()
        .filter(|key| !used.contains(*key))
        .map(str::to_owned)
        .collect())
}

fn report_unused_context(tera: &Tera, contexts: &ContextFiles, last: &mut BTreeSet<String>) {
    let unused = match unused_context_keys(tera, contexts) {
        Ok(unused) => unused,
        Err(err) => {
            warn!("failed to analyze template variables: {err:#}");
            return;
        }
    };

    if unused == *last {
        return;
    }

    if unused.is_empty() {
        debug!("all context entries are used by templates");
    } else {
        warn!(
            "unused context entries: {}",
            unused
                .iter()
                .map(String::as_str)
                .collect::<Vec<_>>()
                .join(", ")
        );
    }

    *last = unused;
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
