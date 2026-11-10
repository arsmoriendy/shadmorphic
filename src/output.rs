use notify::EventKind;

use crate::prelude::*;
use crate::utils::remove_path;
use crate::watcher::WatchEvent;
use tera::Context;

pub fn render_all(tera: &Tera, ctx: &Context, output_dir: &Path) -> Result<()> {
    for template in tera.get_template_names() {
        render_to(tera, template, ctx, output_dir)?;
    }

    Ok(())
}

pub fn copy_all(tera: &Tera, templates_dir: &Path, output_dir: &Path) -> Result<()> {
    copy_non_templates(tera, templates_dir, output_dir, templates_dir)
}

pub fn apply_events(
    tera: &mut Tera,
    ctx: &Context,
    templates_dir: &Path,
    output_dir: &Path,
    batch: Vec<WatchEvent>,
) -> Result<()> {
    let mut removed = Vec::new();
    let mut changed = Vec::new();

    for (kind, path) in batch {
        match kind {
            EventKind::Remove(_) => removed.push(path),
            EventKind::Create(_) | EventKind::Modify(_) => changed.push(path),
            _ => {}
        }
    }

    // Remove first so a remove+create save still leaves the output in place.
    for path in &removed {
        if let Some(relative) = relative_to(templates_dir, path) {
            let _ = rm_from_output(output_dir, relative);
        }
    }

    changed.sort();
    changed.dedup();

    tera.full_reload()?;

    for path in &changed {
        let Some(relative) = relative_to(templates_dir, path) else {
            continue;
        };

        if is_template(tera, relative) {
            let Some(template) = relative.to_str() else {
                continue;
            };
            render_to(tera, template, ctx, output_dir)?;
        } else {
            copy_to_output(templates_dir, output_dir, relative)?;
        }
    }

    Ok(())
}

fn relative_to<'a>(base: &Path, path: &'a Path) -> Option<&'a Path> {
    path.strip_prefix(base).ok()
}

fn render_to(tera: &Tera, template: &str, ctx: &Context, output_dir: &Path) -> Result<()> {
    let path = output_dir.join(template);

    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent)?;
    }

    let mut file = fs::File::create(&path)?;
    tera.render_to(template, ctx, &mut file)?;

    Ok(())
}

fn copy_non_templates(
    tera: &Tera,
    templates_dir: &Path,
    output_dir: &Path,
    dir: &Path,
) -> Result<()> {
    let mut entries: Vec<fs::DirEntry> = fs::read_dir(dir)?.collect::<io::Result<_>>()?;
    entries.sort_by_key(|entry| entry.file_name());

    for entry in entries {
        let path = entry.path();
        let Some(relative) = relative_to(templates_dir, &path) else {
            continue;
        };

        if path.is_dir() {
            copy_non_templates(tera, templates_dir, output_dir, &path)?;
        } else if !is_template(tera, relative) {
            copy_to_output(templates_dir, output_dir, relative)?;
        }
    }

    Ok(())
}

fn is_template(tera: &Tera, relative: &Path) -> bool {
    relative
        .to_str()
        .is_some_and(|name| tera.contains_template(name))
}

fn copy_to_output(templates_dir: &Path, output_dir: &Path, relative: &Path) -> Result<()> {
    let src = templates_dir.join(relative);

    // Creation events also fire for directories; only files are mirrored.
    if !src.is_file() {
        return Ok(());
    }

    let dest = output_dir.join(relative);

    if let Some(parent) = dest.parent() {
        fs::create_dir_all(parent)?;
    }

    fs::copy(&src, &dest)?;

    Ok(())
}

fn rm_from_output(output_dir: &Path, relative: &Path) -> Result<()> {
    let output_path = output_dir.join(relative);
    let _res = remove_path(output_path);

    Ok(())
}
