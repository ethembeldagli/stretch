# Strategy

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the map fills the screen, with the selected unit and its actions in a Card at one edge.
- **Parts**: the turn or the clock is a Heading. The Big action is End turn.
- **Selection**: the selected unit shows its range as a tint of the accent, and its name in text.
- **Controller**: the stick moves a cursor, and a button selects. A shoulder button jumps to the next unit.
- **Keyboard**: arrow keys move the cursor, Enter selects, and a key opens the list of units.
- **Many units**: use a Select or a list of Rows when units cannot all fit on the map.
- **Watch out**: a move can be undone until the turn ends. Ask before ending a turn if any unit has not moved.
