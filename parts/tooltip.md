# Tooltip

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: an icon on its own needs a name, or a short word explains a control. It shows on hover and on keyboard focus.
- **Don't use when**: the person needs the words to finish the task, such as an error or a price. Put them on screen. Touch has no hover.
- **Size and colour**: one or two short lines, 13 px corner, raise-hi fill with text. It sits beside the control and never covers it.
- **States**: hidden, then shown on hover or focus. It hides when the pointer leaves or Escape is pressed.
- **Motion**: fades in over 200 ms. Reduced motion shows it at once.
- **Keyboard and screen reader**: it shows on focus, and is linked to the control as its description.
- **Common mistake**: a disabled button explained only in a tooltip. Say why in words beside it.

Exact code: [design/code/tooltip.html](../design/code/tooltip.html).
