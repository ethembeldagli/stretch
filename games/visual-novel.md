# Visual novel

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the scene fills the screen, and the text sits in a Card at the bottom. Characters stand in the scene, not over the text.
- **Text**: Body text at 1rem, at most 38rem wide. Text speed is a Slider.
- **Choices**: decisions are Rows in a Card. The player can look back at the log of past lines.
- **Controller and keyboard**: a button or Enter goes on. Direction keys pick an answer, and Auto mode is a Switch.
- **Accessibility**: a text size Slider that reaches 200%, and subtitles that stay on for every line.
- **Saving**: save on each choice, and show the last save in Small text.
- **Watch out**: a choice that cannot be undone should say so. Never hide the way back from the log.
