# Clipboard history

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of copied items as rows, newest first. Text shows a short line, and pictures show a small preview.
- **Choosing**: a row press pastes or copies the item back. The focused row is highlighted with the line colour.
- **Search**: a field at the top filters the list. The label stays above it, and the results update as you type.
- **Pinning**: a switch or a small button keeps an item at the top. Pinned items stay when the list is cleared.
- **Clearing**: clearing the whole list asks first, and says how many items go.
- **Watch out**: passwords and card numbers can end up here. Offer a way to skip them, and clear the history when the app locks.
- **Small screens**: one item per row, with the full text on a new screen when it is long.
