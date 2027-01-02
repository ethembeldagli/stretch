# Pages and endless lists

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use pages when**: people jump to a place, need a count, or come back to the same spot.
- **Use endless lists when**: people browse a feed and do not need to find one known item.
- **Don't use endless lists for**: anything people must reach in full, such as a footer or a final total.
- **Load more**: give it a real button. Keyboard users need it, and the button says how many more will load.
- **Nothing is lost**: when new items arrive, keep the scroll place, the focus and anything typed.
- **States**: show a loading row at the end and an error with a retry button. Say when the list has no more items.
- **Screen reader**: announce a new page once, for example "20 more loaded", not on every item.
- **Common mistake**: an endless list that pulls focus back to the top, or a footer that can never be reached.

Exact code: [design/code/pages-and-endless-lists.html](../design/code/pages-and-endless-lists.html).
