# Icon button

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a common action has a picture people know, such as close, more, search or back.
- **Don't use when**: the picture could mean two things, or the action is rare. Add a word, or use a text button.
- **Size and colour**: the press target is at least 44 px, even when the picture is smaller. Fill is raise, icon in the text colour, corner 18 px.
- **States**: hover uses raise-hi. Pressed scales to 0.965. Focus is a 3 px outline. A toggle that is on shows its icon in accent-text. Loading swaps the icon for a spinner.
- **Motion**: press uses the spring. A tooltip fades in over 200 ms.
- **Keyboard and screen reader**: use a real button with a text label, so a screen reader doesn't say only button. Show a tooltip on hover or focus.
- **Common mistake**: no label at all, or a target smaller than 44 px.

Exact code: [design/code/icon-button.html](../design/code/icon-button.html).
