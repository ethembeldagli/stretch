# A spreadsheet

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For grids of numbers and text where people type, sort and add up values.

- **Start with** the grid itself, with no welcome screen in the way.
- **Layout**: the grid fills the window, with a formula bar on top and sheet tabs at the bottom. On a phone, the grid scrolls both ways and stays clear of the keyboard.
- **Parts**: a table for the grid, a field for the formula bar, and tabs for sheets.
- **Controls**: arrows move the cell, Tab moves across, and Enter moves down. Typing starts an edit with no menu first.
- **Watch out**: numbers line up on the right with fixed-width digits. Recalculate off the interface thread, and never lose typed values in a crash.
