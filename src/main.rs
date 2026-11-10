mod output;
mod prelude;
mod utils;
mod watcher;

use std::sync::mpsc;

use notify::{RecursiveMode, Watcher, recommended_watcher};
use prelude::*;

const TEMPLATES_DIR: &str = "src/templates";
const TEMPLATES_GLOB: &str = "src/templates/**/*.tsx";

fn main() -> Result<()> {
    let templates_dir = path::absolute(TEMPLATES_DIR)?;
    let (tx, rx) = mpsc::channel();

    let handler = watcher::NotifyHandler::new(tx);
    let mut watcher = recommended_watcher(handler)?;

    watcher.watch(Path::new(TEMPLATES_DIR), RecursiveMode::Recursive)?;

    let mut tera = Tera::default();

    tera.set_delimiters(tera::Delimiters {
        variable_start: "<<".into(),
        variable_end: ">>".into(),
        block_start: "<%".into(),
        block_end: "%>".into(),
        comment_start: "<#".into(),
        comment_end: "#>".into(),
    })?;

    tera.load_from_glob(TEMPLATES_GLOB)?;

    let ctx = terra_context! {
        cm_primary_button_cva => "text-primary-fg bg-primary hover:bg-primary/80"
    };

    output::render_all(&tera, &ctx)?;
    output::copy_all(&tera, &templates_dir)?;

    loop {
        let batch = watcher::recv_batch(&rx)?;
        output::apply_events(&mut tera, &ctx, &templates_dir, batch)?;
    }
}
