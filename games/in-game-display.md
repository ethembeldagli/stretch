# In-game display

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the game fills the screen. The display sits at the edges, inside a 16 px margin, and never covers the centre of play.
- **Parts**: health, ammo and the objective as small rows on raise surfaces. Use a Display only for a big moment, such as a final result.
- **Values**: numbers that change in place use fixed-width digits. A changed value slides out in the direction of the change.
- **Choices**: let me hide or resize the display in settings. Keep the defaults readable without changes.
- **Controller and keyboard**: the display never takes focus. Prompts show the button in use, with a text label beside each icon.
- **Small and large screens**: on a handheld, text stays at least 1rem and high in contrast. On a wide screen, move extra information to the edges.
- **Watch out**: never show a state by colour only, such as red for low health. Add a number or a word, and hide the display when paused.
