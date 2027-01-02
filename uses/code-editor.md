# A code editor

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For writing, reading and running code in files, with a tree of folders.

- **Start with** the file you are editing, with its name and path, and no welcome screen.
- **Layout**: the file tree on one edge, the code in the middle and problems at the bottom. On a phone, the tree opens as a panel.
- **Parts**: tabs for open files, a panel for problems, and a field for search.
- **Motion**: the text never animates. Panels and the file tree use the spring.
- **Controls**: Ctrl or Cmd + K opens the command list. Each shortcut is shown next to its command.
- **Watch out**: typing must stay under 16 ms per key. Never run code the person did not choose, and never send code to a server without saying so.
