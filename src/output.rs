use crate::prelude::*;
use crate::utils::remove_path;
use tera::Context;

const OUTPUT_DIR: &str = "output";

pub fn render_all(tera: &Tera, ctx: &Context) -> Result<()> {
    let templates: Vec<String> = tera.get_template_names().map(str::to_owned).collect();

    for template in templates {
        render_to(tera, &template, ctx)?;
    }

    Ok(())
}

pub fn render_to(tera: &Tera, template: &str, ctx: &Context) -> Result<()> {
    let path = Path::new(OUTPUT_DIR).join(template);

    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent)?;
    }

    let mut file = fs::File::create(&path)?;
    tera.render_to(template, ctx, &mut file)?;

    Ok(())
}

pub fn copy_to_output(templates_dir: &Path, relative: &Path) -> Result<()> {
    let src = templates_dir.join(relative);

    // Creation events also fire for directories; only files are mirrored.
    if !src.is_file() {
        return Ok(());
    }

    let dest = Path::new(OUTPUT_DIR).join(relative);

    if let Some(parent) = dest.parent() {
        fs::create_dir_all(parent)?;
    }

    fs::copy(&src, &dest)?;

    Ok(())
}

pub fn rm_from_output(relative: &Path) -> Result<()> {
    let output_path = Path::new(OUTPUT_DIR).join(relative);
    let _res = remove_path(output_path);

    Ok(())
}
