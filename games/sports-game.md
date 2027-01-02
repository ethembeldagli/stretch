# Sports game

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the pitch or court fills the screen, with the score and clock along the top.
- **Parts**: the score is a Heading, and the clock uses fixed-width digits. Substitutions are a Select or a list of Rows.
- **Controller**: the stick moves the player, and the buttons pass, shoot and sprint. Each button has its action named in a Small line.
- **Keyboard**: arrow keys move, and number keys pass and shoot.
- **Replay**: a Toast says the replay is ready, and the Big action is Watch replay.
- **Settings**: a Stepper sets match length, and a Switch turns on assist.
- **Watch out**: use only player names and team names that the player owns or has permission to use.
