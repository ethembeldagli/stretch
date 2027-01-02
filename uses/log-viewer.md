# Log viewer

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the log fills the window, with a filter bar at the top and a detail panel on the side on a wide screen. On a phone, the detail opens as its own screen.
- **Lines**: each line shows the time in fixed-width digits, the level in words and the message. Long lines wrap, so nothing is cut off.
- **Levels**: a segmented control for all, warnings and errors. Errors use the bad colour with the word "Error" beside them.
- **Filtering**: a field at the top filters the lines as I type. The label stays above it, and a count shows how many lines match.
- **Live view**: a switch follows new lines as they arrive. It pauses when I scroll up, so the line I am reading does not move.
- **Watch out**: logs can hold passwords, tokens or personal data. Hide those values by default, and ask before the log is shared or exported.
