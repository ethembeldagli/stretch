# Pause menu

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a Card over the frozen game, with the scene dimmed under the bg colour. The game stops behind it.
- **Parts**: Resume is the Big action. Settings, Save, Load and Quit are quiet Rows. Quit uses bad as its text colour and asks first.
- **Motion**: the menu rises 24 px and fades in with the spring. With reduced motion on, it appears at once.
- **Controller**: the menu button opens and closes the menu. Focus starts on Resume every time.
- **Keyboard**: Escape opens and closes it. Arrow keys move, and Enter chooses.
- **Online play**: the game does not pause for other players. Say so on the menu, so nobody is surprised.
- **Watch out**: quitting without saving loses progress. Ask before it happens, and say exactly what will be lost.
