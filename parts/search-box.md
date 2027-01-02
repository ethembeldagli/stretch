# Search box

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people must find something among many items, such as files, people, products or messages.
- **Don't use when**: there are only a few choices (use a select or segmented control), or there is no list to search.
- **Size and colour**: 52 px tall, 18 px corner. Well fill with an edge outline and a search icon on the left. The clear button is at least 44 px.
- **States**: empty shows a soft placeholder. Focus is an accent-text outline. Loading shows a small spinner. No results shows a line saying what to try. Clear appears only when there is text.
- **Motion**: results fade in over 600 ms. The list does not jump while typing. Reduced motion shows results at once.
- **Keyboard and screen reader**: Enter searches, the down arrow enters the results, and Escape clears. Announce the result count once, not on every key.
- **Common mistake**: searching on every key press with no pause, so the list flickers.

Exact code: [design/code/search-box.html](../design/code/search-box.html).
