# In-game shop

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Purpose**: show what the player can buy with the currency they have, and show any real-money price clearly.
- **Layout**: items in a grid of Cards. The price sits in a Small line under each item.
- **Buying**: Buy opens a Dialog with the item, the total and the currency left. Nothing is bought on the first press.
- **Real money**: the real price shows before the last button. That button names the amount, such as Buy for the price shown.
- **Controller and keyboard**: direction keys move, and Enter opens an item. Only the confirm button in the Dialog buys.
- **Watch out**: never use countdowns, fake discounts or a price hidden behind a tap. Don't suggest that the player spend more to keep going.
- **Young players**: if the game may reach children, offer a way to turn off purchases and ask a grown-up for the payment step.
