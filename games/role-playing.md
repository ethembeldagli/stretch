# Role-playing game

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the world on one side, and the character and party in Cards on the other. Status fits along the top.
- **Menus**: a main menu with Rows for Items, Skills, Equipment, Party and Quests. Each opens one screen.
- **Stats**: stat values use fixed-width digits, and the character name is a Title. Bars use accent for health only.
- **Controller**: the stick moves the cursor in menus, and a button picks. Focus returns to the same row when a menu closes.
- **Keyboard**: arrow keys move, Enter picks, and Escape goes back one screen at a time.
- **Small screens**: stack the party and the stats in one column.
- **Watch out**: a menu must never hide the way back. Every screen has a visible Back.
