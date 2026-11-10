use crate::prelude::*;

pub fn remove_path<P: AsRef<Path>>(path: P) -> io::Result<()> {
    let path = path.as_ref();

    // symlink_metadata doesn't follow symlinks, so a symlink to a directory
    // is treated as a link (removed as a file) rather than recursing into the target.
    let meta = fs::symlink_metadata(path)?;

    trace!(
        "remove {} ({})",
        path.display(),
        if meta.is_dir() { "dir" } else { "file" }
    );

    if meta.is_dir() {
        fs::remove_dir_all(path)
    } else {
        fs::remove_file(path)
    }
}
