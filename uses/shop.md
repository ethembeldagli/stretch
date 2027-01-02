# Shop and checkout

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For browsing goods, filling a basket and paying.

- **Start with** the products. Search and categories sit at the top, and each price is shown next to its name.
- **Layout**: products in a grid that gets wider with the space. **Phone**: one column. **Wide**: the basket stays beside the list.
- **Parts**: cards for products, a stepper for the quantity, a select for sort order, rows for basket lines, and one big action for the last step.
- **Controls**: Tab moves through products, Enter opens one, and the basket is one key away from any page.
- **Motion**: adding to the basket confirms with a toast of one short line. The basket count slides to its new value.
- **Watch out**: show the full total, with delivery and tax, before the final step. Never add items to the basket on the person's behalf, and never show a countdown or a fake "only 2 left".
