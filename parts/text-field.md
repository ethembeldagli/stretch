# Text field

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: the answer is one line, such as a name, a title, an email address or a short answer.
- **Don't use when**: the answer is long (use a text area), secret (use a password field), a number (use a number field), or a search (use a search box).
- **Size and colour**: 52 px tall, 18 px corner. Fill is well with an edge outline. The label sits above and stays visible. Help and errors sit below.
- **States**: hover lightens the outline to soft. Focus is an accent-text outline with a 3 px gap. Loading shows a spinner when a value is being checked. Errors say what to do next.
- **Motion**: the label never moves. An error slides in with ease out over 600 ms. Reduced motion shows it at once.
- **Keyboard and screen reader**: use a real input. Tie label, help and error to it.
- **Common mistake**: placeholder text used as the label. It vanishes once people type.

Exact code: [design/code/text-field.html](../design/code/text-field.html).
