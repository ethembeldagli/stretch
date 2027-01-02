# Code block

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: the app shows code people read or copy, such as an API example, a snippet or a log.
- **Surface**: the block sits on well, with text in text colour. Its corner is 18 px, like a control.
- **Font**: use the platform's monospace font. It is not in the Stretch font list, so tell me if you want another.
- **Scrolling**: long lines scroll sideways inside the block on their own. Never shrink the font or wrap the code on a phone.
- **Copy button**: a real button with words, "Copy code", that changes to "Copied" for a moment. It is at least 44 px.
- **Screen reader**: the block is read as code, with the language named if known.
- **Keyboard**: the block can be focused and scrolled with arrow keys.
- **Common mistake**: a block that looks like code but cannot be selected, or a copy button that copies the line numbers too.

Exact code: [design/code/code-block.html](../design/code/code-block.html).
