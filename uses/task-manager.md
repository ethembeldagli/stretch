# Task manager

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a table of processes with columns for name, use and memory. On a phone, show a row per process with the key numbers.
- **Sorting**: tap a column heading to sort it. The chosen heading has the line colour and an arrow.
- **Stopping**: ending a process asks first, with its name in the words of the dialog. Say that unsaved work may be lost.
- **Filter**: a field at the top filters the rows as you type. The label stays above it, and nothing is hidden without a clear reason.
- **Updates**: the list refreshes on a timer you can pause. Keep the row you chose in place when it refreshes.
- **Watch out**: stopping a system process can freeze the computer. Warn before the action, and never stop one without asking me.
- **Long lists**: draw only the rows you can see, so scrolling stays smooth with many processes.
