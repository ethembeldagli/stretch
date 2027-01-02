# Inventory

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a grid of items on the left and the details of the chosen item on the right. On a phone, the details sit below the grid.
- **Parts**: each slot is a Card at the smallest size, at least 44 px. The item name is a Heading, and stats are Rows.
- **Actions**: Use or Equip is the one Big action. Drop uses bad as its text colour and asks first.
- **Sorting**: a Select for sort order, because the choices have no fixed order. Use a Segmented control only for two or three filters.
- **Controller**: the focused slot always stays in view. Direction keys move through the grid, and the shoulder buttons jump between tabs.
- **Keyboard**: arrow keys move, Enter uses the item, and Escape closes the screen.
- **Watch out**: a full inventory must say what to do next, such as drop or sell. Never remove an item that cannot be recovered without asking first.
