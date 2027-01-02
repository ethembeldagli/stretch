# Select

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: there are five or more choices with no set order, such as a country or a folder.
- **Don't use when**: there are two to four short choices (use a segmented control), or people need to type to find one (use a search box).
- **Size and colour**: 52 px tall, 18 px corner. The field is well with an edge outline. The open list is raise, and the chosen row uses line.
- **States**: hover uses raise-hi. Focus is an accent-text outline. Pressed scales to 0.965. Loading shows the word Loading in the field. Errors sit below in bad text.
- **Motion**: the list opens from the field with the spring, and the highlight glides to the chosen row. Reduced motion shows it at once.
- **Keyboard and screen reader**: Enter or Space opens, arrows move, Enter chooses, and Escape closes and returns focus. Read label and value.
- **Common mistake**: a closed field that hides the value, such as a price the person must check.

Exact code: [design/code/select.html](../design/code/select.html).
