# An emulator frontend

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For a library of retro games that opens each one in an emulator.

- **Start with** the game library, with a search field above the covers.
- **Layout**: covers in a grid that fills the window. On a TV or with a controller, a row of games scrolls sideways.
- **Parts**: cards for each game, a segmented control for systems, and a big action "Play" on the game page.
- **Motion**: the focused game's title grows from 100 to 116 in width, and one highlight glides to the next cover.
- **Controls**: with a controller, A opens and B goes back. Everything is at least 25% larger.
- **Watch out**: load covers only when they are shown, and start the emulator only when a game starts.
