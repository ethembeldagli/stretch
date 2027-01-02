# Comments

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people discuss a thing in the app, such as a post, a file or an order.
- **Don't use when**: the talk is long and threaded. Use a full thread page instead.
- **Shape**: each comment is a row with the name and time in soft, then the text. No bubbles around long text.
- **Replies**: indent one step from the spacing scale and keep the reply button at least 44 px.
- **Delete**: deleting a comment cannot be undone, so ask first with a dialog. Use bad with the word "Delete".
- **Privacy**: do not show an email address or a phone number in a comment. Hide those details from others.
- **Keyboard and screen reader**: the reply button names the person it answers, such as "Reply to Sam".
- **Common mistake**: a comment box that loses the text when a new comment arrives.

Exact code: [design/code/comments.html](../design/code/comments.html).
