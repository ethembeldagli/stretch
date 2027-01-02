# Search

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For finding things in an app, a shop, a file store or a help page.

- **Start with** the search field, focused and large, with its label saying what it searches.
- **Layout**: results in a list under the field. On wide screens, the chosen result opens beside it. On a phone, results fill the screen, and back returns to the field.
- **Parts**: a field with its label, rows for results, a segmented control to filter by kind when there are two to four kinds, and a select when there are more.
- **Controls**: results update as you type. Arrows move through them, Enter opens, and Escape clears the field. One highlight follows the focus.
- **Watch out**: show a clear empty message with a way to change the words. Keep what was typed after a page change. Never search private data for people who cannot see it, and never let a slow result block typing.
