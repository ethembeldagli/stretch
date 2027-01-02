# A shop till or point of sale

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For a counter, a cafe or a market stall where someone rings up sales.

- **Start with** the total and the big action to take payment, both always in view.
- **Layout**: on a tablet, the product grid sits beside the basket. On a phone, the basket stays at the bottom with the big action.
- **Parts**: a big action for "Take payment", rows for basket lines, a stepper for quantity, and a segmented control for two to four payment types.
- **Controls**: a keypad works by touch and keyboard. Escape removes the last line. Payment needs a confirm step, and Enter alone never charges a card.
- **Watch out**: card details never go into a field you build. A sale must still be recorded when the network drops, then sync later.
