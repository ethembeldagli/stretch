# Sheet

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a phone or narrow window needs a panel for one task, such as choosing filters. It rises from the bottom or comes in from the side.
- **Don't use when**: a second column would fit beside the page. Never open a sheet from another sheet.
- **Size and colour**: raise with a 26 px top corner. Keep 16 px margins, respect safe areas, and put the main button full width near the bottom.
- **States**: opening, open and closing. Loading shows placeholders inside. Errors appear inside in bad text.
- **Motion**: it rises with the spring over 500 ms. Dragging down follows the finger, then closes or springs back. Reduced motion shows it at once.
- **Keyboard and screen reader**: focus moves in, Tab stays inside, and Escape closes. Give it a title.
- **Common mistake**: closing only by swiping. Always add a close button, because people who can't swipe get stuck.

Exact code: [design/code/sheet.html](../design/code/sheet.html).
