# Platformer

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the level fills the screen, with lives and score in small rows along the top edge.
- **HUD**: keep the area ahead of the player clear, so the next jump is always visible.
- **Controller**: the stick moves, one button jumps, and a trigger runs. A Switch sets whether jump happens on press or on hold.
- **Keyboard**: arrow keys move, Space or Up jumps, and a key pauses.
- **Touch**: the left and right sides are buttons of at least 44 px, with the jump button on the right.
- **Settings**: a Stepper sets game speed, and Switches turn on assist modes.
- **Watch out**: a death must say why and offer a retry at once. Never make a retry wait on a timer or a purchase.
