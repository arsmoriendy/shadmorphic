use std::sync::mpsc;
use std::time::{Duration, Instant};

use notify::{Event, EventHandler, EventKind};

use crate::prelude::*;

pub type WatchEvent = (EventKind, PathBuf);

pub struct NotifyHandler {
    tx: mpsc::Sender<WatchEvent>,
}

impl NotifyHandler {
    pub fn new(tx: mpsc::Sender<WatchEvent>) -> Self {
        Self { tx }
    }

    fn send_paths(&self, kind: EventKind, paths: Vec<PathBuf>) {
        for path in paths {
            trace!("queue {:?}: {}", kind, path.display());

            if self.tx.send((kind.clone(), path)).is_err() {
                warn!("watch queue closed; dropping remaining events");
                break;
            }
        }
    }
}

impl EventHandler for NotifyHandler {
    fn handle_event(&mut self, event: notify::Result<Event>) {
        let event = match event {
            Ok(event) => event,
            Err(err) => return error!("watch error: {err}"),
        };

        let Event { kind, paths, .. } = event;
        trace!("watch event {kind:?} {paths:?}");

        match kind {
            EventKind::Remove(_) | EventKind::Create(_) | EventKind::Modify(_) => {
                self.send_paths(kind, paths);
            }
            _ => {}
        }
    }
}

pub fn recv_batch(rx: &mpsc::Receiver<WatchEvent>) -> Result<Vec<WatchEvent>> {
    let started = Instant::now();
    let mut batch = vec![rx.recv()?];

    // Coalesce the burst of events emitted by a single save.
    while let Ok(event) = rx.recv_timeout(Duration::from_millis(100)) {
        batch.push(event);
    }

    trace!(
        "coalesced {} events in {:?}",
        batch.len(),
        started.elapsed()
    );

    Ok(batch)
}
