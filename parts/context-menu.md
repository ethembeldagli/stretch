# Context menu

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people right-click or long-press an item to see actions for that item only, such as a file or a row.
- **Don't use when**: the only way to reach a task is here. Put the same actions in a visible menu too.
- **Size and colour**: as a menu, raise with a 26 px corner. It opens at the pointer or touch point and stays on screen. Each item is at least 44 px.
- **States**: hover and focus move one highlight. Pressed scales to 0.965. Disabled items are soft.
- **Motion**: it appears in place over 600 ms with ease out. Reduced motion shows it at once.
- **Keyboard and screen reader**: the menu key or Shift and F10 opens it, and Escape closes it. Announce the item it belongs to.
- **Common mistake**: hiding the only delete action behind a right click. Keyboard and touch users can't reach it.

Exact code: [design/code/context-menu.html](../design/code/context-menu.html).
