# Tag and filter

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Filters**: a filter changes which items show. It is a toggle with a pressed state, and it must say which filter it is.
- **Choice of control**: use a segmented control for two to four filters. For five or more, use a select.
- **Count**: show the number of results, and update it when a filter changes.
- **Clear**: give a clear button with words, such as "Clear filters", and show it only when a filter is on.
- **Colours**: a chosen filter uses accent-small with on-accent text. Only one accent per screen.
- **Motion**: the chosen pill slides to the next choice with the spring. Results change with a short fade.
- **Keyboard and screen reader**: each filter is a real button with its pressed state. The new result count is announced once.
- **Common mistake**: filters that hide everything with no message and no way to clear them. Say why the list is empty.

Exact code: [design/code/tag-and-filter.html](../design/code/tag-and-filter.html).
