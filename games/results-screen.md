# Results screen

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the result at the top as a Display, with the score, time and rank under it in Rows.
- **Parts**: Play again or Continue is the Big action. Main menu is a quiet button beside it.
- **Motion**: the numbers count up to the result in place, and the rows rise 24 px and fade in 55 ms apart.
- **Controller**: focus starts on the Big action, so one press carries on.
- **Keyboard**: Enter continues, and Escape goes to the main menu.
- **Failed runs**: say what went wrong in plain words, and show one thing to try next. Never just say Game over.
- **Watch out**: a score that is shared must wait for the player to press a button. Never post a result on their behalf.
