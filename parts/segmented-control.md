# Segmented control

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: there are two to four short choices, all visible, and exactly one is chosen, such as Day, Week or Month.
- **Don't use when**: there are five or more choices (use a stepper or select), or the choice needs Save and the screen doesn't say so.
- **Size and colour**: 52 px tall, 18 px corner on the control and 13 px on each segment. The track is well. The chosen pill is accent-small with on-accent text.
- **States**: unchosen segments are soft. Hover uses raise-hi. Pressed scales to 0.965. Focus is a 3 px outline. Errors appear below in bad text.
- **Motion**: the chosen pill slides to the next segment with the spring. Reduced motion makes it jump.
- **Keyboard and screen reader**: Tab enters the group, and arrow keys move and select. Announce it as a radio group.
- **Common mistake**: labels that wrap, so the segments are uneven and the pill jumps. Keep each label to one or two words.

Exact code: [design/code/segmented-control.html](../design/code/segmented-control.html).
