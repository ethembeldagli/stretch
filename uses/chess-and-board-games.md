# Chess and board games

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
- **Layout**: the board centred, with the move list in a column beside it on a wide screen and below it on a phone.
- **Parts**: each square is a real button. The chosen square uses accent-small, and the legal moves show as small marks.
- **Turns**: a toast names whose turn it is and the last move, in one short line.
- **Undo**: a button in raise. The undone move slides out in the direction of the change.
- **Colours**: square colours come from well and line, not from a second accent. Pieces use the text colour, and both themes must stay readable.
- **Online play**: show the opponent's name and the clock. Ask me before a game is sent to anyone.
- **Keyboard and controller**: direction keys move the cursor across squares, Enter picks a square, and the focus outline is always visible.
