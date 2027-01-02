# Number field

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: the person needs an exact number, such as a quantity, an age or a size.
- **Don't use when**: a rough value is enough (use a slider), or the choices are few and ordered (use a stepper).
- **Size and colour**: 52 px tall, 18 px corner, well with an edge outline. Digits are fixed width. Optional plus and minus are at least 44 px.
- **States**: focus is an accent-text outline. Loading shows a spinner while checking. Errors sit below in bad text and state the allowed range in words.
- **Motion**: when the buttons change the value, the old number slides out and the new one slides in. Reduced motion changes at once.
- **Keyboard and screen reader**: typing fills the number, arrows step it, and Enter confirms. Announce the minimum, maximum and unit.
- **Common mistake**: checking the range only after Save. If the number is money, show the total before anything is charged.

Exact code: [design/code/number-field.html](../design/code/number-field.html).
