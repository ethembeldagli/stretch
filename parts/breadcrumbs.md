# Breadcrumbs

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a page is two or more levels deep in a site or app, such as Shop, Shoes, Running.
- **Don't use when**: the page is at the top level, or as the main menu.
- **Shape**: each level is a link except the current page. Mark the last item with the current state and do not make it a link.
- **Separator**: a plain character or a small chevron in soft. Not a coloured icon.
- **Colours**: links use accent-text. The current page uses text.
- **Narrow screens**: collapse the middle levels into one control with a 44 px target. Keep the parent link visible, so people can always go back one level.
- **Keyboard and screen reader**: use a nav element with a label such as "You are here". Each link is reachable with Tab.
- **Common mistake**: a long path that pushes the page title off a phone screen, or a trail that shows the path but has no link to the parent.

Exact code: [design/code/breadcrumbs.html](../design/code/breadcrumbs.html).
