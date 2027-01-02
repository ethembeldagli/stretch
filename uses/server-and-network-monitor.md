# A server or network monitor

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For watching machines, services and traffic, and raising a warning when something goes wrong.

- **Start with** the state of everything, in words: "One service is down".
- **Layout**: a list of hosts, and a chart of the chosen one. On wide screens they sit side by side.
- **Parts**: rows for hosts, a status word with its colour, a segmented control for the time range, and a table for the numbers.
- **Charts**: one accent for the main line, soft grey for the rest, with labels on the lines.
- **Controls**: arrows move through hosts and Enter opens one.
- **Watch out**: a warning never relies on colour alone. Update only the values that changed, and keep a warning visible until someone clears it.
