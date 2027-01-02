# Cloud sync

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of synced folders as rows. Each row shows the folder, the place it syncs to and its state.
- **State**: use words for each state: "Up to date", "Syncing" or "Paused". A small icon can help, but never alone.
- **Conflicts**: when two copies change, show both with their times in a row, so people can pick one. Never choose for them silently.
- **Choosing folders**: a switch per folder takes effect at once. Big changes ask first.
- **Offline**: show a clear line that changes will sync later. Do not hide unsaved work.
- **Watch out**: deleting a file in one place can delete it everywhere. Ask before a delete that spreads, and say so in the words of the dialog.
- **Small screens**: one folder per screen, with the list as the first screen. On a wide screen, the details sit beside the list.
