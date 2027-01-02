# Restaurant and menu

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For reading a menu, ordering food and asking for a table.

- **Start with** the menu sections, then the dishes. Allergens and dietary marks are written in words beside each dish.
- **Layout**: sections as a list that jumps to each part. **Wide**: the menu on the left and the order on the right. **Phone**: the order sits at the bottom and opens to full height.
- **Parts**: rows for dishes with the price on the right, a stepper for the number of each dish, a segmented control for the meal time, and a text field for notes.
- **Controls**: Tab moves through the dishes, and Enter adds the chosen one to the order.
- **Motion**: the order total changes with a short slide of the new number. Section jumps glide with the spring.
- **Watch out**: show the price with all charges before the final step. Say which dishes contain nuts or other common allergens, and never guess at them. Ask before sending the order to the kitchen.
