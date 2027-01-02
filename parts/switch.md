# Switch

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: something is on or off and takes effect at once, such as notifications.
- **Don't use when**: the change waits for a Save button (use a checkbox), or there are more than two options (use a segmented control).
- **Size and colour**: fully round track, at least 52 px tall. Off is well with an edge outline. On is accent-small. Thumb is raise.
- **States**: hover uses raise-hi on the thumb. Pressed scales to 0.965. Focus is a 3 px outline. While saving, the thumb shows a spinner. If the save fails, the switch returns and a bad line says why.
- **Motion**: the thumb slides with the spring over 500 ms. Reduced motion changes at once.
- **Keyboard and screen reader**: Tab reaches it and Space toggles it. Announce the label and whether it is on or off.
- **Common mistake**: a label that names the opposite state, such as Disable notifications. Name the setting instead.
