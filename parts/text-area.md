# Text area

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: the answer is a note, a message or a description longer than one line.
- **Don't use when**: one short line will do (use a text field). In a chat, use the growing chat field, where Enter sends.
- **Size and colour**: 18 px corner, well fill, edge outline, label above. It starts at a few lines, grows with the text to a limit, then scrolls inside.
- **States**: focus is an accent-text outline. Loading shows a small word such as Saving beside the field. Errors sit below in bad text and say how to fix the text.
- **Motion**: the height grows with the spring, and the scroll position stays put. Reduced motion changes at once.
- **Keyboard and screen reader**: Enter makes a new line unless I tell you Enter sends. Read the label, error and any limit.
- **Common mistake**: a field that grows and pushes the Save or Send button off screen.

Exact code: [design/code/text-area.html](../design/code/text-area.html).
