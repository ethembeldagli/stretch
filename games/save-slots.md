# Save slots

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: slots as Rows in a list. Each row shows the name, the place and the time saved, with a small screenshot at the side.
- **Parts**: Continue from the latest save is the Big action. An empty slot says Empty and offers New save.
- **Saving**: a Toast confirms each save. Keep the last good save until the new one has finished writing.
- **Controller**: direction keys move down the list. A button loads, and a delete button asks first.
- **Keyboard**: arrow keys move, Enter loads, and the Delete key asks before it removes anything.
- **Watch out**: deleting a save cannot be undone. Use a Dialog with bad as the text colour on the delete button, and name the save in the question.
- **Damaged saves**: show a clear error in words with one next step, such as try another slot. Never crash or load half a save.
