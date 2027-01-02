# Charts

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For a chart that stands on its own, such as a single graph in a report or a card.

- **Start with** the chart's title as a heading, and one sentence saying what it shows.
- **Layout**: the chart takes its height from its card and never stretches. On narrow screens, a table sits below it.
- **Parts**: one accent for the main line, tints for a series, and labels on the lines.
- **Motion**: the bars or line grow once on first load, and change in place when the data changes.
- **Controls**: arrows move across points, and values show on focus as well as hover.
- **Watch out**: never start an axis where a small change looks big. Label each axis with its unit.
