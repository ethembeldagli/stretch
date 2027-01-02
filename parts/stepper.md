# Stepper

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: there are five or more choices in a set order, such as sizes from small to large, and people move one step at a time.
- **Don't use when**: the choices have no order (use a select), or the exact number matters (use a number field).
- **Size and colour**: minus and plus are 52 px, at least 44 px to press. The value sits between them in fixed-width digits. Track is well.
- **States**: hover uses raise-hi. Pressed scales to 0.965. Focus is a 3 px outline. At the end of the range, the blocked button is soft and off.
- **Motion**: the old value slides out in the direction of the change while the new one slides in. Reduced motion changes at once.
- **Keyboard and screen reader**: up and down arrows change the value. Announce a spin button with its value and limits.
- **Common mistake**: ends that look tappable but do nothing, or a value that changes width and moves the row.

Exact code: [design/code/stepper.html](../design/code/stepper.html).
