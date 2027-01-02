# Slider

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people pick a place in a range, and the exact number matters less, such as volume or brightness.
- **Don't use when**: the exact value matters (use a number field), or the choice is on or off (use a switch).
- **Size and colour**: the track is well and fully round. The fill is accent. The thumb is raise with an edge outline. Touch area is 44 px or more.
- **States**: hover brightens the thumb to raise-hi. Focus is a 3 px outline on the thumb. Pressed scales the thumb to 0.965. Disabled is soft. Errors sit below in bad text.
- **Motion**: while dragging, the fill follows the pointer with no spring. A tap on the track uses the spring. Reduced motion jumps.
- **Keyboard and screen reader**: arrows change the value in small steps, Page Up and Page Down in larger ones, and Home and End go to the ends. Read name, value and unit.
- **Common mistake**: no visible value, so people can't tell what they set.
