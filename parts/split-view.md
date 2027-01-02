# Split view

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people pick an item in a list and read or edit its details, such as mail, files or products.
- **Don't use when**: each item is a full task on its own. Use one page per item.
- **Wide screens**: the list sits beside the details. Give the list a fixed share and let the details take the rest.
- **Narrow screens**: show one side at a time. Opening an item moves to its details with a Back button that says where it goes.
- **Resize**: when the window changes size, keep the selected item, the scroll place, the focus and anything typed.
- **Motion**: the details slide in with the spring, and the list glides to its new width.
- **Keyboard and screen reader**: arrow keys move through the list. Enter opens the item and moves focus to its details.
- **Common mistake**: losing a draft in the details when the list updates, or resetting the selection after a resize.

Exact code: [design/code/split-view.html](../design/code/split-view.html).
