# Badge and count

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a small number shows things waiting, such as unread messages, items in a basket or new alerts.
- **Don't use when**: the number is the only thing people need to act on. Put it in a row or a message instead.
- **Colour**: the badge uses the accent only when it is the one thing to look at on the screen. Otherwise use raise-hi with text.
- **Never colour alone**: the number must be read out, with its meaning, such as "3 unread messages".
- **Motion**: when the count steps up or down, the old number slides out and the new one slides in, in the direction of the change.
- **Keyboard and screen reader**: the count is part of the label of the item it sits on, for example "Messages, 3 unread".
- **Common mistake**: a red badge for errors that uses colour alone. Use bad with words, such as "2 errors".

Exact code: [design/code/badge-and-count.html](../design/code/badge-and-count.html).
