# Game map

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the map fills the screen. The player's place sits near the centre, and the legend sits at one edge in a Card.
- **Parts**: place names are Titles. The Big action is Set waypoint, or Fast travel if the game has it.
- **Markers**: each marker uses a shape and a word as well as colour. One accent marks the player's own place.
- **Controller**: the stick pans and a trigger zooms. A button jumps to the selected place, and the focus ring always shows the current spot.
- **Keyboard**: arrow keys pan, plus and minus zoom, and Tab cycles through places.
- **Small screens**: on a phone, the map fills the screen and the legend folds into a short bar at the bottom.
- **Watch out**: a lost player needs a way back. Always offer a Recenter control. Show another player's location only if they share it.
