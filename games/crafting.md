# Crafting

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: recipes as a list on the left and the chosen recipe on the right, with the items it needs.
- **Parts**: each needed item is a Row with how many the player has and how many they need. Missing items use the word Missing, not colour alone.
- **Action**: Craft is the Big action. It stays off until everything is there, and a Toast confirms the result.
- **Controller**: direction keys move the list, and a button crafts. Focus moves to Craft once a recipe is chosen.
- **Keyboard**: arrow keys move, Enter crafts, and a key filters the list to what can be made now.
- **Small screens**: the recipe and the list stack in one column, with the Big action at the bottom.
- **Watch out**: show what is missing before the player tries. Never use up materials until the craft has finished.
