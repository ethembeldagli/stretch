# Chat, mail and AI assistants

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: conversations beside the open one on a wide screen, one at a time on a phone. The field stays at the bottom and grows to about six lines.
- **Parts**: my messages on `raise`, others on `bg`. No bubbles around long text. Rows for conversations, with the unread ones in bold.
- **AI answers**: show text as it arrives without moving what I am reading. Stop is where Send was. Code and tables scroll on their own.
- **Controls**: Enter sends and Shift+Enter makes a new line. Up edits my last message when the field is empty.
- **Watch out**: a message that could not be sent stays there with "Try again". Don't jump to the bottom if I scrolled up. Draw only the visible messages.
