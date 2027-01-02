# Tree

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: items sit inside other items, such as folders, categories or comment threads, and people open and close branches.
- **Don't use when**: the items are flat, or the tree goes many levels deep. Use breadcrumbs or search instead.
- **Size**: rows keep their 88 px minimum, so long trees get long. Cut the depth before you shrink the rows.
- **Indent**: one step per level, from the spacing scale. On a narrow screen, show the full path in the header so people can find their place.
- **Motion**: children open with the spring. Keep the scroll place when a branch closes.
- **Keyboard and screen reader**: up and down move, right opens, left closes. Use the tree role with expanded and level states.
- **Common mistake**: a tiny arrow as the only way to open a branch. The whole row should open it, and the arrow should be at least 44 px.

Exact code: [design/code/tree.html](../design/code/tree.html).
