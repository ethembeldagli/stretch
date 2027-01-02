# A browser extension

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For a small tool that sits in the toolbar or in a side panel of a web browser.

- **Start with** the one action the extension does, as a button with its name and its shortcut.
- **Layout**: a small popup in one column with a fixed width. A side panel uses the full height, still in one column.
- **Parts**: a main button, rows for saved items, a switch to turn a feature on, and a field for a search or a setting.
- **Controls**: the toolbar button and a shortcut open it. Escape closes it, and Tab moves through its parts in order.
- **Watch out**: the popup closes when focus leaves it, so keep typed text in storage. Ask for a permission only when a feature needs it, and say which sites it covers. Never read a page's text without a clear reason shown to the person.
