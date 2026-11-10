use std::io::Write;
use std::sync::mpsc;
use std::time::Duration;

use notify::{Event, EventHandler, EventKind};

use crate::prelude::*;

pub type WatchEvent = (EventKind, PathBuf);

pub struct NotifyHandler {
    tx: mpsc::Sender<WatchEvent>,
    rerender_n: usize,
}

impl NotifyHandler {
    pub fn new(tx: mpsc::Sender<WatchEvent>) -> Self {
        Self { tx, rerender_n: 0 }
    }

    fn send_paths(&self, kind: EventKind, paths: Vec<PathBuf>) {
        for path in paths {
            let _ = self.tx.send((kind, path));
        }
    }
}

impl EventHandler for NotifyHandler {
    fn handle_event(&mut self, event: notify::Result<Event>) {
        let event = match event {
            Ok(event) => event,
            Err(err) => return eprintln!("watch error: {err}"),
        };

        let Event { kind, paths, .. } = event;

        match kind {
            EventKind::Remove(_) => self.send_paths(kind, paths),
            EventKind::Create(_) | EventKind::Modify(_) => {
                self.rerender_n += 1;
                print!("\rchanges detected, rerender #{}", self.rerender_n);
                io::stdout().flush().unwrap();
                self.send_paths(kind, paths);
            }
            _ => {}
        }
    }
}

pub fn recv_batch(rx: &mpsc::Receiver<WatchEvent>) -> Result<Vec<WatchEvent>> {
    let mut batch = vec![rx.recv()?];

    // Coalesce the burst of events emitted by a single save.
    while let Ok(event) = rx.recv_timeout(Duration::from_millis(100)) {
        batch.push(event);
    }

    Ok(batch)
}
