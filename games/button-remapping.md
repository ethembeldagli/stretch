# Button remapping

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of actions as Rows, with the current button shown on the right in a well surface.
- **Change**: press Change, then press the new button. A Toast confirms it.
- **Clashes**: if a button is taken, name the action that uses it and ask what to do. Never swap two actions silently.
- **Controller**: show the button icons the player uses, with the name beside each icon as text.
- **Keyboard**: Enter starts a change and Escape cancels it. Show the key name in a Field, with the label above it.
- **Reset**: offer Reset to defaults as a quiet text button. It asks first.
- **Watch out**: never let a player remap the only button for pause or cancel without another way out. Keep one key that always works.
