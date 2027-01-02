# Level editor

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the canvas fills the centre. Tools sit in a column on one side, and properties sit in a Card on the other.
- **Parts**: tools are a Segmented control or Rows. Layers are Rows, and a Dialog asks before anything is deleted.
- **Selection**: the selected object has one accent outline, and its name appears in text.
- **Controller**: the stick moves a cursor, and a button places. Shoulder buttons change tools.
- **Keyboard**: arrow keys move, Enter places, and Ctrl+Z undoes. Undo works for every change.
- **Testing**: Play test is the Big action. It runs the level and returns to the editor with one key.
- **Watch out**: never lose a player's work. Save drafts, and ask before publishing a level anyone else can see.
