# Title screen

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the game title as a Display on the bg colour, with Play or Continue as the Big action. Nothing else competes with it.
- **Motion**: the title rises 24 px and fades in once. The menu follows 55 ms later.
- **Menu**: Play, Settings and Quit as Rows. Quit is quiet and asks first if there is unsaved progress.
- **Controller**: focus starts on Play or Continue. Direction keys move down the list.
- **Keyboard**: arrow keys move, Enter chooses, and Escape goes back.
- **Any screen**: the title fits in a 320 px screen, and on an ultrawide screen it stays to the left.
- **Watch out**: if a controller disconnects, the game pauses and says which one to reconnect. Don't start loud music on first load.
