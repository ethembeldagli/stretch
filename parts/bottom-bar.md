# Bottom bar

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a phone app has three to five main places to go, such as Home, Search, Messages and Me.
- **Don't use when**: there are more than five places, or the app runs on a desktop. Use a sidebar there.
- **Shape**: each item has an icon and a label that is always visible. Never icons alone.
- **Chosen item**: the current place gets the one accent, in accent-text, with the chosen pill sliding to the next item.
- **Safe area**: keep the bar above the system bar and the home indicator.
- **Motion**: the pill slides with the spring. The page change is a short fade, not a full slide.
- **Keyboard and screen reader**: items are real buttons or links in a nav region. Each says the place and whether it is chosen.
- **Common mistake**: a bar that covers the big action or the last row of a list. Check the bottom of each screen at 320 px wide.

Exact code: [design/code/bottom-bar.html](../design/code/bottom-bar.html).
