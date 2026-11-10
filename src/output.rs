use anyhow::Context as _;
use notify::EventKind;

use crate::prelude::*;
use crate::utils::remove_path;
use crate::watcher::WatchEvent;
use crate::{Exclude, Templates};

pub fn render_all(tera: &Tera, ctx: &Context, output_dir: &Path) -> Result<()> {
    let templates = tera.get_template_names().collect::<Vec<_>>();

    debug!(
        "rendering {} templates into {}",
        templates.len(),
        output_dir.display()
    );

    for template in templates {
        render_to(tera, template, ctx, output_dir)?;
    }

    Ok(())
}

pub fn copy_all(tera: &Tera, templates: &Templates, output_dir: &Path) -> Result<()> {
    debug!(
        "mirroring non-template files from {} to {}",
        templates.dir.display(),
        output_dir.display()
    );

    let copied = copy_non_templates(
        tera,
        templates.dir.as_path(),
        output_dir,
        &templates.exclude,
        templates.dir.as_path(),
    )?;
    debug!("mirrored {copied} non-template files");

    Ok(())
}

pub fn apply_events(
    tera: &mut Tera,
    ctx: &Context,
    templates: &Templates,
    output_dir: &Path,
    batch: Vec<WatchEvent>,
) -> Result<()> {
    trace!("applying {} watch events", batch.len());

    let mut removed = Vec::new();
    let mut changed = Vec::new();

    for (kind, path) in batch {
        trace!("classify {:?}: {}", kind, path.display());

        let Some(relative) = relative_to(templates.dir.as_path(), &path) else {
            trace!("skip event outside templates dir: {}", path.display());
            continue;
        };

        if templates.exclude.is_match(relative) {
            trace!("skip excluded event: {}", path.display());
            continue;
        }

        match kind {
            EventKind::Remove(_) => removed.push(path),
            EventKind::Create(_) | EventKind::Modify(_) => changed.push(path),
            _ => {}
        }
    }

    debug!(
        "batch: {} removals, {} changed",
        removed.len(),
        changed.len()
    );

    if removed.is_empty() && changed.is_empty() {
        trace!("no non-excluded events to apply");
        return Ok(());
    }

    // Remove first so a remove+create save still leaves the output in place.
    for path in &removed {
        if let Some(relative) = relative_to(templates.dir.as_path(), path) {
            rm_from_output(output_dir, relative);
        } else {
            trace!("skip removal outside templates dir: {}", path.display());
        }
    }

    changed.sort();
    changed.dedup();
    trace!("{} unique changed paths", changed.len());

    trace!("reloading all Tera templates");
    crate::load_templates(tera, templates)?;

    for path in &changed {
        let Some(relative) = relative_to(templates.dir.as_path(), path) else {
            trace!("skip change outside templates dir: {}", path.display());
            continue;
        };

        if is_template(tera, relative) {
            let Some(template) = relative.to_str() else {
                warn!("skip non-UTF-8 template path: {}", relative.display());
                continue;
            };
            render_to(tera, template, ctx, output_dir)?;
        } else {
            copy_to_output(templates.dir.as_path(), output_dir, relative)?;
        }
    }

    info!(
        "applied {} change(s) and {} removal(s)",
        changed.len(),
        removed.len()
    );

    Ok(())
}

fn relative_to<'a>(base: &Path, path: &'a Path) -> Option<&'a Path> {
    path.strip_prefix(base).ok()
}

fn render_to(tera: &Tera, template: &str, ctx: &Context, output_dir: &Path) -> Result<()> {
    let path = output_dir.join(template);
    trace!("render {template} -> {}", path.display());

    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent)
            .with_context(|| format!("failed to create {}", parent.display()))?;
    }

    let mut file =
        fs::File::create(&path).with_context(|| format!("failed to create {}", path.display()))?;
    tera.render_to(template, ctx, &mut file)
        .with_context(|| format!("failed to render {template}"))?;
    trace!("rendered {template}");

    Ok(())
}

fn copy_non_templates(
    tera: &Tera,
    templates_dir: &Path,
    output_dir: &Path,
    exclude: &Exclude,
    dir: &Path,
) -> Result<usize> {
    let mut entries: Vec<fs::DirEntry> = fs::read_dir(dir)?.collect::<io::Result<_>>()?;
    entries.sort_by_key(|entry| entry.file_name());

    let mut copied = 0;

    for entry in entries {
        let path = entry.path();
        let Some(relative) = relative_to(templates_dir, &path) else {
            continue;
        };

        if exclude.is_match(relative) {
            trace!("skip excluded {}", relative.display());
            continue;
        }

        if path.is_dir() {
            copied += copy_non_templates(tera, templates_dir, output_dir, exclude, &path)?;
        } else if !is_template(tera, relative) {
            copy_to_output(templates_dir, output_dir, relative)?;
            copied += 1;
        }
    }

    Ok(copied)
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
        trace!("skip {} (not a file)", src.display());
        return Ok(());
    }

    let dest = output_dir.join(relative);
    trace!("copy {} -> {}", src.display(), dest.display());

    if let Some(parent) = dest.parent() {
        fs::create_dir_all(parent)
            .with_context(|| format!("failed to create {}", parent.display()))?;
    }

    fs::copy(&src, &dest)
        .with_context(|| format!("failed to copy {} to {}", src.display(), dest.display()))?;

    Ok(())
}

fn rm_from_output(output_dir: &Path, relative: &Path) {
    let output_path = output_dir.join(relative);
    trace!("remove output {}", output_path.display());

    match remove_path(&output_path) {
        Ok(()) => trace!("removed {}", output_path.display()),
        Err(err) if err.kind() == io::ErrorKind::NotFound => {
            trace!("already absent: {}", output_path.display());
        }
        Err(err) => warn!("failed to remove {}: {err}", output_path.display()),
    }
}
