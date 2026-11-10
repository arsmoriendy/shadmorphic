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
    let templates_dir = path::absolute(TEMPLATES_DIR)?;
    let (tx, rx) = mpsc::channel();

    let mut rerender_n = 0usize;
    let mut watcher = recommended_watcher(move |event: notify::Result<Event>| {
        event
            .map(|event| {
                use notify::EventKind::*;
                match event.kind {
                    Remove(_) => {
                        for file_path in &event.paths {
                            let Ok(_) = rm_from_output(file_path) else {
                                continue;
                            };
                        }
                    }
                    Create(_) | Modify(_) => {
                        rerender_n += 1;
                        print!("\rchanges detected, rerender #{rerender_n}");
                        io::stdout().flush().unwrap();

                        for file_path in event.paths {
                            let Ok(relative_path) = file_path.strip_prefix(&templates_dir) else {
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

    render_all(&tera, &ctx)?;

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
                render_to(&tera, &path_str, &ctx)?;
            } else {
                copy_to_output(&path)?;
            }
        }
    }
}

fn render_all(tera: &Tera, ctx: &Context) -> Result<()> {
    let templates: Vec<String> = tera.get_template_names().map(str::to_owned).collect();

    for template in templates {
        render_to(tera, &template, ctx)?;
    }

    Ok(())
}

fn render_to(tera: &Tera, template: &str, ctx: &Context) -> Result<()> {
    let path = Path::new(OUTPUT_DIR).join(template);

    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent)?;
    }

    let mut file = fs::File::create(&path)?;
    tera.render_to(template, ctx, &mut file)?;

    Ok(())
}

fn copy_to_output(src: &Path) -> Result<()> {
    // Creation events also fire for directories; only files are mirrored.
    if !src.is_file() {
        return Ok(());
    }

    let dest = Path::new(OUTPUT_DIR).join(src);

    if let Some(parent) = dest.parent() {
        fs::create_dir_all(parent)?;
    }

    fs::copy(src, &dest)?;

    Ok(())
}

fn rm_from_output(src: &Path) -> Result<()> {
    let templates_dir = path::absolute(TEMPLATES_DIR)?;
    let relative_path = src.strip_prefix(&templates_dir)?;

    let output_path = path::PathBuf::from_iter([Path::new(OUTPUT_DIR), relative_path]);
    let _res = remove_path(output_path);

    Ok(())
}
