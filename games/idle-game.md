# Idle game

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the main number is a Display only when it is the one thing on the screen. Upgrades are Rows, in order of cost.
- **Parts**: each upgrade is a Row with its cost and what it does. Buy the best one is the Big action.
- **Numbers**: big numbers use fixed-width digits so they do not jump. Long values use short words, with a setting to show the full number.
- **Controller and keyboard**: focus moves through the list, and Enter buys. A key buys the cheapest upgrade.
- **Away time**: show what was earned while away in a Toast. Never claim more than the game counted.
- **Pressure**: no countdowns, and no ads that stop the game to push a purchase.
- **Watch out**: never move the list while the player is trying to buy. Keep the row they are on in the same place.
