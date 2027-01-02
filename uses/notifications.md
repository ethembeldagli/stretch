# Notifications

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For the list of alerts, mentions and updates an app sends to a person.

- **Start with** the newest unread item at the top, under a heading that says how many are unread, in words.
- **Layout**: one full width list. On wide screens, the chosen item opens beside it. On a phone, the list fills the screen.
- **Parts**: rows for each item, a toast for a new item that arrives during work, a switch for each kind of alert, and a segmented control for all and unread.
- **Controls**: arrows move through the list, Enter opens, and a key marks an item read. The place in the list stays put when new items arrive.
- **Watch out**: new items must not jump the list while someone is reading. Toasts stay short and go away on their own, with a way to find them later. Private text stays off the lock screen.
