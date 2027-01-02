# Skill tree

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: skills as nodes on a wide canvas. On a phone, the tree scrolls, and a chosen node opens a Card with its details.
- **Parts**: each node has a Title and one short line. Points left show as a Heading at the top.
- **Unlock**: a locked node says what unlocks it. Unlocked nodes use accent-small, and the chosen node gets the one moving highlight.
- **Controller**: direction keys move along the lines, and the focus stays in view as it moves.
- **Keyboard**: arrow keys move, Enter spends a point, and Escape closes the details.
- **Respec**: offer a reset as a quiet text button. It asks first, because it cannot be undone.
- **Watch out**: a tree that is too wide cannot be read. Keep names short, and never show a node as an icon alone.
