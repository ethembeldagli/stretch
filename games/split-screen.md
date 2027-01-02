# Split screen

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the screen divides into two or four views. Each player has one view, and that player's display sits inside it.
- **Parts**: shared status, such as a timer or score, stays in one small strip. Don't repeat it in every view.
- **Joining**: a new player is told to press a button to join. The view splits again, and a Toast confirms it.
- **Controller**: each player uses their own controller, and focus stays in their own part of the screen.
- **Keyboard**: one keyboard can share controls only if the split is clear. Say which keys belong to which player.
- **Small screens**: on a phone or small display, use one view per player with a clear border. Keep text readable at 320 px.
- **Watch out**: never hide a player's health or ammo in a place that another player can cover. Make the split easy to read, not tiny.
