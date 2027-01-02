# A file manager

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For browsing, moving, copying and opening files and folders.

- **Start with** the folder you are in, as a heading with its full path. Nothing else sits above it.
- **Layout**: folders on the left, files in the middle and a preview on the right on wide screens. On a phone, one list with a path bar that scrolls sideways.
- **Parts**: rows for files, a table when people sort by size or date, a segmented control for list and grid, and a dialog for delete.
- **Controls**: arrows move, Enter opens, Space previews, and Ctrl or Cmd + A selects everything. Typing jumps to a matching name.
- **Watch out**: delete asks first, says it cannot be undone, and uses the system trash when there is one. Long names wrap or cut with the full name on focus. Large folders draw only the rows on screen.
