# Card

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: the content is one thing of its own, such as a product, a plan or a person with one action.
- **Don't use when**: every piece of text would go in one. Use plain text or rows. Never nest cards more than one level.
- **Size and colour**: 26 px corner, raise on the bg page, 24 px padding. Depth comes from surface colours.
- **States**: hover uses raise-hi only when the whole card opens something. Pressed scales to 0.965. Focus is a 3 px outline around the card. Loading shows a placeholder the same size, not a spinner.
- **Motion**: on first load the card rises 24 px and fades in over 600 ms, with ease out. Cards glide to new places with the spring when the width changes.
- **Keyboard and screen reader**: if the whole card is clickable, make it one link or button. Read the title first.
- **Common mistake**: two links to the same place inside one card, so keyboard users stop twice for one thing.

Exact code: [design/code/card.html](../design/code/card.html).
