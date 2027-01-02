# Weather

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For checking what the weather is now and what it will be later.

- **Start with** the place name and the current temperature, with the words for the sky beside it, such as "Light rain".
- **Layout**: now at the top, the hours in a row, then the days as a list. **Wide**: the days beside a chart for the week.
- **Parts**: a heading for the place, rows for each day with low and high, a segmented control for hours or days, and a table when people compare places.
- **Numbers**: use fixed-width digits for temperatures. Show the unit beside each value.
- **Controls**: arrow keys move along the hours, and Enter opens a day.
- **Watch out**: show the time of the last update and where the data came from. Say when a warning is active in words, not colour alone, and show the official warning link. Do not use alarm sounds to get attention. Ask for the location only when the person wants it.
