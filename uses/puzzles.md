# Puzzles

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
- **Layout**: the puzzle in the main part, with a small timer row above it. On a wide screen, hints sit beside it.
- **Parts**: a grid of real buttons for the cells, and a segmented control for difficulty.
- **Feedback**: a right answer uses accent-small text. A wrong one uses bad, with words such as "Not quite. Try again."
- **Hints**: a button in raise. A hint opens in a dialog only when I ask for it, never at once.
- **Timer**: ask me whether I want a timer at all. If I do, let me switch it off, and never show a penalty for slow answers.
- **Motion**: no flashing or pulsing board. One highlight follows the cell in focus.
- **Keyboard and controller**: direction keys move between cells, and the focus outline is always visible.
