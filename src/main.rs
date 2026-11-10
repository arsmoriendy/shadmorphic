mod output;
mod prelude;
mod utils;

use std::io::Write;
use std::sync::mpsc;
use std::time::Duration;

use notify::{Event, RecursiveMode, Watcher, recommended_watcher};
use prelude::*;

const TEMPLATES_DIR: &str = "src/templates";
const TEMPLATES_GLOB: &str = "src/templates/**/*.tsx";

fn main() -> Result<()> {
    let templates_dir = path::absolute(TEMPLATES_DIR)?;
    let (tx, rx) = mpsc::channel();

    let watch_dir = templates_dir.clone();
    let mut rerender_n = 0usize;
    let mut watcher = recommended_watcher(move |event: notify::Result<Event>| {
        event
            .map(|event| {
                use notify::EventKind::*;
                match event.kind {
                    Remove(_) => {
                        for file_path in &event.paths {
                            let Ok(relative_path) = file_path.strip_prefix(&watch_dir) else {
                                continue;
                            };

                            let _ = output::rm_from_output(relative_path);
                        }
                    }
                    Create(_) | Modify(_) => {
                        rerender_n += 1;
                        print!("\rchanges detected, rerender #{rerender_n}");
                        io::stdout().flush().unwrap();

                        for file_path in event.paths {
                            let Ok(relative_path) = file_path.strip_prefix(&watch_dir) else {
                                continue;
                            };

                            let _ = tx.send(relative_path.to_owned());
                        }
                    }
                    _ => {}
                };
            })
            .unwrap_or_else(|err| eprintln!("watch error: {err}"));
    })?;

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
        foo_class => "text-xl"
    };

    output::render_all(&tera, &ctx)?;

    loop {
        let mut changed_files = vec![rx.recv()?];

        // Coalesce the burst of events emitted by a single save.
        while let Ok(template) = rx.recv_timeout(Duration::from_millis(100)) {
            changed_files.push(template);
        }

        changed_files.sort();
        changed_files.dedup();

        tera.full_reload()?;

        for path in changed_files {
            let path_str = path.to_string_lossy();
            if tera.contains_template(&path_str) {
                output::render_to(&tera, &path_str, &ctx)?;
            } else {
                output::copy_to_output(&templates_dir, &path)?;
            }
        }
    }
}
