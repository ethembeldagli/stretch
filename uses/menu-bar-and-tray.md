# A menu bar or tray app

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For small apps that live in the top bar of a Mac, or the tray of Windows and Linux.

- **Start with** the status in one line, such as "Sync is on", and one action beside it.
- **Layout**: a small panel that opens from the icon, in one column, never taller than the screen.
- **Parts**: rows for items, a switch for on or off, a segmented control for two to four modes, and a menu for the rest.
- **Motion**: the panel opens with the spring. The icon changes only when the state changes.
- **Controls**: a shortcut opens the panel, arrows move through rows, and Escape closes it.
- **Watch out**: the icon must read on dark and light bars. Quit must always be in the menu.
