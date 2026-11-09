mod prelude;
mod utils;

use std::io::Write;
use std::sync::mpsc;
use std::time::Duration;

use notify::{Event, RecursiveMode, Watcher, recommended_watcher};
use prelude::*;
use tera::Context;

use crate::utils::remove_path;

const TEMPLATES_DIR: &str = "src/templates";
const TEMPLATES_GLOB: &str = "src/templates/**/*.tsx";
const OUTPUT_DIR: &str = "output";

fn main() -> Result<()> {
    let (tx, rx) = mpsc::channel();

    let mut rerender_n = 0usize;
    let mut watcher = recommended_watcher(move |event: notify::Result<Event>| {
        event
            .map(|event| {
                if event.kind.is_remove() {
                    for file_path in event.paths {
                        let relative_path = file_path
                            .strip_prefix(path::absolute(TEMPLATES_DIR).unwrap())
                            .unwrap();

                        let output_path =
                            path::PathBuf::from_iter([Path::new(OUTPUT_DIR), relative_path]);
                        let _res = remove_path(output_path);
                    }
                }

                // filter for most write events only (dont watch file reads / access events)
                if event.kind.is_create() || event.kind.is_modify() {
                    rerender_n += 1;
                    print!("\rchanges detected, rerender #{rerender_n}");
                    io::stdout().flush().unwrap();
                    let _ = tx.send(());
                }
            })
            .unwrap_or_else(|err| eprintln!("watch error: {err}"));
    })?;

    watcher.watch(Path::new(TEMPLATES_DIR), RecursiveMode::Recursive)?;

    let mut tera = Tera::default();
    tera.load_from_glob(TEMPLATES_GLOB)?;

    let ctx = terra_context! {
        foo_class => "text-xl"
    };

    render_to(&mut tera, &ctx)?;

    loop {
        rx.recv()?;

        // Coalesce the burst of events emitted by a single save.
        while rx.recv_timeout(Duration::from_millis(100)).is_ok() {}

        render_to(&mut tera, &ctx)?;
    }
}

fn render_to(tera: &mut Tera, ctx: &Context) -> Result<()> {
    tera.full_reload()?;
    let template_names: Vec<_> = tera.get_template_names().collect();

    for template in template_names {
        let output = tera.render(template, ctx)?;
        let path = Path::new(OUTPUT_DIR).join(template);

        if let Some(parent) = path.parent() {
            fs::create_dir_all(parent)?;
        }

        fs::write(&path, output.as_bytes())?;
    }

    Ok(())
}
