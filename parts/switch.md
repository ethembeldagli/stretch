# Switch

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: something is on or off and takes effect at once, such as notifications.
- **Don't use when**: the change waits for a Save button (use a checkbox), or there are more than two options (use a segmented control).
- **Size and colour**: fully round track, 56 by 34 px, with a touch area of at least 44 px. Off is well with a 2 px edge outline and a soft 22 px knob. On is accent-small with an on-accent knob.
- **States**: pressed makes the knob wider, 28 px. Focus is a 3 px outline. While saving, the thumb shows a spinner. If the save fails, the switch returns and a bad line says why.
- **Motion**: the thumb slides with the spring over 500 ms. Reduced motion changes at once.
- **Keyboard and screen reader**: Tab reaches it and Space toggles it. Announce the label and whether it is on or off.
- **Common mistake**: a label that names the opposite state, such as Disable notifications. Name the setting instead.

Exact code: [design/code/switch.html](../design/code/switch.html).
