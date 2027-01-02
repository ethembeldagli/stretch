# Puzzle game

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the puzzle in the centre, sized to fit the screen. Hints and moves sit in a row at the bottom.
- **Parts**: the Big action is Check or Next. Hint is a quiet button that shows one step at a time.
- **Feedback**: a right answer shows a Toast with a word. A wrong one names the part to look at.
- **Controller**: the stick moves a cursor over the cells, and a button places a piece.
- **Keyboard**: arrow keys move, Enter places, and Backspace or Delete clears a cell.
- **Undo**: offer undo for every move. Never lock the puzzle after a mistake.
- **Watch out**: pieces need a shape or a number as well as colour. Never show a wrong answer by colour alone.
