# Disk tool

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of drives as rows with a slim bar that shows how full each one is. The chosen drive's details sit beside it on a wide screen.
- **Usage**: the bar uses the accent for used space and the well colour for free space. Add the number in words, such as "220 GB free" in plain text.
- **Checks**: a main button runs a check. Show its progress and the result in one line when it ends.
- **Formatting**: this erases everything. Ask before it runs, and ask me to type the drive name in a field to confirm.
- **Errors**: say what was found and what to do next, in words. Never show an error only in colour.
- **Watch out**: a drive that is being used by the system cannot be changed. Say so clearly, instead of trying it.
- **Small screens**: the list fills the screen first. Details open on their own screen, so the bar is easy to read.
