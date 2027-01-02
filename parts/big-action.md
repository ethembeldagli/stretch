# Big action

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: the screen has one obvious next step, such as Continue or Start. Ask me if unsure.
- **Don't use when**: there are two main steps, or the action deletes something. Use a main button or a dialog instead.
- **Size and colour**: 88 px tall, full width near the bottom. Accent fill, on-accent label, 26 px corner. Label left, icon right.
- **States**: hover and focus grow the label from width 100 to 130, and the button keeps its size. Pressed scales to 0.965 in 120 ms. Loading swaps the icon for a spinner. Errors sit below in bad text.
- **Motion and keys**: the spring runs on press and hover. Enter or Space presses it. Reduced motion drops the scale and the growing label.
- **Screen reader**: read it as one button with its full label. Announce loading once.
- **Common mistake**: a label that grows into the space of other parts. If the action charges money, put the amount in the label.

Exact code: [design/code/big-action.html](../design/code/big-action.html).
