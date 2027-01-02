# Table

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people compare the same fields across many items, such as orders, users or prices.
- **Don't use when**: there are two or three simple facts per item. A row does that better.
- **Size**: rows are 64 px tall. Numbers use fixed-width digits and line up on the right.
- **Colours**: the table sits on raise. Use line for a quiet divider only where the eye needs help across wide rows.
- **Motion**: rows glide to their new order with the spring. Never animate the font width of a whole column.
- **Keyboard and screen reader**: use real table markup with header cells. Arrow keys move between cells. Sort buttons say the column and the direction.
- **Phone**: keep the first column in view while the rest scrolls sideways, or turn each row into a stacked card.
- **Ready for the web**: `st-table` in `more.css` and `more.js`.
- **Common mistake**: sort controls that are plain text, not real buttons, so keyboard users cannot reach them.

Exact code: [design/code/table.html](../design/code/table.html).
