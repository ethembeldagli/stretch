# Leaderboard

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a table, because people compare scores by column. A Segmented control switches between Today, Week and All time.
- **Rows**: each row has rank, name and score. The player's own row uses the one highlight and the word You.
- **Numbers**: scores use fixed-width digits, so the column lines up.
- **Controller**: focus moves down the list, and the shoulder buttons switch the period.
- **Keyboard**: arrow keys move through rows, and Tab moves between the tabs.
- **Small screens**: hide the least useful columns first. Keep rank, name and score, and never make the table scroll sideways.
- **Watch out**: never show a player's location or real name unless they agreed to it. Offer a setting that hides a player from the list.
