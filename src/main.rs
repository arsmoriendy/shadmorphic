mod output;
mod prelude;
mod utils;
mod watcher;

use std::sync::mpsc;

use clap::Parser;
use notify::{RecursiveMode, Watcher, recommended_watcher};
use prelude::*;

#[derive(Parser)]
#[command(version, about = "Render and watch shadmorphic templates")]
struct Cli {
    /// Directory containing the source templates.
    #[arg(long, value_name = "DIR", default_value = "src/templates")]
    templates_dir: PathBuf,

    /// Glob selecting templates, relative to the working directory or absolute.
    /// Defaults to `<templates-dir>/**/*.tsx` and must stay under the templates
    /// directory.
    #[arg(long, value_name = "GLOB")]
    templates_glob: Option<String>,

    /// Directory rendered templates and mirrored files are written to.
    #[arg(long, value_name = "DIR", default_value = "output")]
    output_dir: PathBuf,
}

impl Cli {
    fn templates_glob(&self) -> String {
        self.templates_glob
            .clone()
            .unwrap_or_else(|| format!("{}/**/*.tsx", self.templates_dir.display()))
    }
}

fn main() -> Result<()> {
    let cli = Cli::parse();
    let templates_dir = path::absolute(&cli.templates_dir)?;
    let templates_glob = cli.templates_glob();
    let (tx, rx) = mpsc::channel();

    let handler = watcher::NotifyHandler::new(tx);
    let mut watcher = recommended_watcher(handler)?;

    watcher.watch(&templates_dir, RecursiveMode::Recursive)?;

    let mut tera = Tera::default();

    tera.set_delimiters(tera::Delimiters {
        variable_start: "<<".into(),
        variable_end: ">>".into(),
        block_start: "<%".into(),
        block_end: "%>".into(),
        comment_start: "<#".into(),
        comment_end: "#>".into(),
    })?;

    tera.load_from_glob(&templates_glob)?;

    let ctx = terra_context! {
        cm_primary_button_cva => "text-primary-fg bg-primary hover:bg-primary/80"
    };

    output::render_all(&tera, &ctx, &cli.output_dir)?;
    output::copy_all(&tera, &templates_dir, &cli.output_dir)?;

    loop {
        let batch = watcher::recv_batch(&rx)?;
        output::apply_events(&mut tera, &ctx, &templates_dir, &cli.output_dir, batch)?;
    }
}
