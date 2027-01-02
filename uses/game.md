# A game menu or launcher

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Start with** the name in Display type and one big action: Play or Continue. Settings and quit are quiet.
- **Settings**: groups, then rows. Segmented for two to four choices, stepper for quality and resolution, slider for volume. Changes show at once, and there is a way back to the defaults.
- **Controls**: made for a controller first, with hints for the one in use. [controls.md](../controls.md) has the buttons. The keyboard does all of it too.
- **Motion**: the big action may open to fill the screen when the game starts. In the game itself, menus open in under 200 ms.
- **In an engine** such as Unity, Godot or Unreal: use its own interface system, with these colours, sizes and the spring. Draw the menus at full resolution even when the game is upscaled.
- **Watch out**: readable on a handheld at arm's length, subtitles on offer, nothing shown by colour only, and the game pauses when a controller disconnects.
