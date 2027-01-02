# A mod manager

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For installing, turning on and ordering add-ons for a game or an app.

- **Start with** the mods that are on, with their count and a button to update them, in words.
- **Layout**: a list of mods on the left and the chosen mod's details and settings on the right. On a phone, one at a time, with back.
- **Parts**: rows for each mod, a switch that turns a mod on at once, a stepper for load order, a field for search, and a dialog before a mod is removed.
- **Controls**: arrows move through the list and Space toggles a switch. The load order can also be changed from the keyboard.
- **Watch out**: a mod can run code, so show where it comes from and ask before installing one from outside the official list. Back up saves before a change. If an order change breaks something, say what changed.
