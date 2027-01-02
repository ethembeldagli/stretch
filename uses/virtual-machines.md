# Virtual machines

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of machines as rows on the left, with the chosen one's details and a big action on the right.
- **Status**: one word per machine, such as "Running" or "Stopped", with the accent only on the action that starts or stops it.
- **Parts**: a select for the system when there are five or more, a segmented control for memory or disk size in two to four steps, and a slider for less exact numbers.
- **Snapshots**: a row per snapshot with its name and time. Restoring asks first, because current work is lost.
- **Watch out**: changing disk or network settings can lose data. Ask before a change that cannot be undone, and say which machine it affects.
- **Sizes**: on a wide screen the list and details sit side by side. On a phone, the details open as their own screen.
