# Dialogue

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the speaker's name and the text sit in a Card at the bottom. The scene stays visible above it.
- **Text**: Body text at 1rem, with lines at most 38rem wide. Text appears as it is read, and a press shows the whole line at once.
- **Choices**: answers are Rows in the same Card. Three or fewer answers are all visible at once.
- **Controller**: the main button goes on, and direction keys pick an answer. Focus starts on the first answer.
- **Keyboard**: Enter goes on, and arrow keys or number keys choose.
- **Subtitles**: a line stays on screen long enough to read, and the player can turn the text size up.
- **Watch out**: a choice that cannot be undone should say so first. Don't hide the other answers behind a timer.
