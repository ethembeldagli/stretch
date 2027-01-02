# Email client

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of messages on the left and the chosen message on the right. On a phone, the list and the message are separate screens.
- **Rows**: each row shows the sender and the subject, with one line of the text. Unread messages use the bold weight.
- **Composing**: a field for each of To, Subject and the message, with the labels above them. Send is the main button.
- **Sending**: a message is never sent on its own. Send asks first, and it cannot be taken back once it has gone.
- **Pictures**: pictures from outside senders are hidden until I allow them, because they can reveal that I opened the mail.
- **Watch out**: links can lead to a fake page. Show the full address when a link is pressed, and ask me before I open it or enter any details.
- **Keyboard**: arrow keys move through the list, and Escape goes back to the list from a message.
