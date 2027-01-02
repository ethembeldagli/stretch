# Analytics

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For charts, funnels and reports on how people use a site or product.

- **Start with** the one change that matters, in words: "Sign-ups fell after the last update". The charts come after.
- **Layout**: the main chart full width at the top, with smaller charts in a grid. On a phone, one chart per screen, with a segmented control for the range.
- **Parts**: a segmented control for the date range, a select for the metric, a table beside each chart for the numbers, and a heading above each chart.
- **Controls**: arrows move across the points, and values show on focus as well as on hover. Keys change the range.
- **Watch out**: say what each number counts. Never cut an axis short to make a small change look big. Event lists must not show who a person is.
