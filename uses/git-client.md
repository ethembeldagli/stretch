# Git client

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the list of changed files on the left and the diff on the right. On a phone, the list comes first and the diff opens on its own screen.
- **Files**: rows with the file name and a small word for its state, such as "Added" or "Changed". Colour is never the only sign.
- **Committing**: a field for the message with its label above it. The main button says "Commit", and it stays off until a message is typed.
- **Branches**: a select when there are five or more branches, and rows for each one. The current branch uses the line colour.
- **Pushing**: a push is a big action, and I must say yes first. Show which branch and where it goes.
- **Watch out**: never force a push or delete a branch without asking. Warn when changes will be lost, and say so in the words of the dialog.
- **Keyboard**: arrow keys move through the files, and Enter opens the diff.
