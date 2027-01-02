# Diff viewer

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: side by side on a wide screen, and one column on a phone with the old and new lines stacked.
- **Lines**: added and removed lines use a tint of the accent and the bad colour, and each also has a plus or minus sign. Colour is never alone.
- **Text**: a monospace font for code, at a size that can be read. Long lines scroll on their own and never push the layout.
- **Navigation**: a row of small buttons jumps to the next change. The current change uses the line colour.
- **Folding**: unchanged parts can be folded into one row with the number of lines in words.
- **Watch out**: a diff can hide a change in whitespace or in a file that is large. Show a clear note when the view is cut short.
- **Keyboard**: a key press moves to the next and previous change, and the focus stays on the code.
