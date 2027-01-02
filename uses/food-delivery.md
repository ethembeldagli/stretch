# Food delivery

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For ordering food to be brought to a door, and following it on the way.

- **Start with** the address for delivery, shown in words, and the restaurants open now beside it.
- **Layout**: restaurants as cards, and the menu opens on its own screen. **Wide**: the restaurant list beside the basket. **Phone**: the basket sits at the bottom.
- **Parts**: cards for restaurants, rows for dishes, a stepper for each dish, a segmented control for delivery or pick-up, a select for the time, and one big action to pay.
- **Motion**: the basket total slides to its new value. The delivery status updates in words, not only an animated icon.
- **Controls**: Enter adds a dish, and the basket is one key away.
- **Watch out**: show the delivery fee, service fee and any tip before the final step. Never prompt for a tip by default at a high amount. Show the real wait time as a range in words, and never make it look like a countdown to pressure a choice.
