# Button

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a group needs an action that is not the one big action, such as Save, Add or Cancel.
- **Don't use when**: it is the only thing on screen (use a big action), or it only opens another page (use a link).
- **Size and colour**: 52 px tall, 18 px corner. The main button is accent-small with on-accent text, and at most one per group. Others are raise with text. Destructive ones use bad text and ask first.
- **States**: hover uses raise-hi. Pressed scales to 0.965 in 120 ms. Focus is a 3 px outline with a 3 px gap. Loading shows a spinner and keeps the width.
- **Motion**: colour changes take 200 ms, and press uses the spring.
- **Keyboard and screen reader**: use a real button. Enter and Space press it. The label says what it does, such as Save changes, not Submit.
- **Common mistake**: a destructive button styled like Save, or a target under 44 px.

Exact code: [design/code/button.html](../design/code/button.html).
