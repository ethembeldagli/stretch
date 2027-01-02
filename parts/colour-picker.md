# Colour picker

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: the person picks a colour for their own content, such as a label or a theme shade in my app.
- **Don't use when**: a few named colours are enough (use a select with names). Colour alone must never show a state.
- **Size and colour**: the swatch is at least 44 px with an edge outline. The area and hue strip sit on well. Controls have an 18 px corner.
- **States**: the current colour shows as a swatch with its name. Hover uses raise-hi. Focus is a 3 px outline. Errors show in bad text when text would fail the contrast check.
- **Motion**: the marker follows the pointer while dragging and springs into place on release. Reduced motion jumps.
- **Keyboard and screen reader**: arrows move the marker, and a text field takes a hex value. Read the colour name and value in words.
- **Common mistake**: letting people pick text that can't be read on the background. Check text at 4.5:1.

Exact code: [design/code/colour-picker.html](../design/code/colour-picker.html).
