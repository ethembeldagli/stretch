# Password field

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: someone signs in or sets a password, and it is the only secret on the screen.
- **Don't use when**: the value is a code or a name people can read back (use a text field).
- **Size and colour**: same as a text field, 52 px tall, 18 px corner. A show button sits at the end, at least 44 px to press.
- **States**: hidden input shows dots. Show button turns raise-hi on hover. Focus is an accent-text outline. Loading shows a spinner while checking. Errors say what to do next and never say which part was wrong.
- **Motion**: showing or hiding the text changes at once. Reduced motion has no movement.
- **Keyboard and screen reader**: a real password input that allows paste and password managers. The toggle says Show password or Hide password.
- **Safety**: never put a real password in chat, a link, a log or a screenshot. Common mistake: blocking paste.

Exact code: [design/code/password-field.html](../design/code/password-field.html).
