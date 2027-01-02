# Error message

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Say what happened and what to do next**: "Your card was declined. Try another card." Not "Error 402".
- **Place it near the cause**: a field error sits below the field, in bad with words. A form error sits at the top, with a link to the first bad field.
- **Focus**: when a form is sent with errors, move focus to the first error so keyboard and screen reader users find it.
- **Announce**: use a polite live region for a message that can wait, and an urgent one only when the work has stopped.
- **Don't blame**: say "This date is not valid", not "You entered the wrong date".
- **Safety**: never show a password, a key, a stack trace or a personal detail in an error. Log it elsewhere.
- **Retry**: when the cause is a connection, offer a retry button and keep what was typed.
- **Common mistake**: "Something went wrong" with no next step.

Exact code: [design/code/error-message.html](../design/code/error-message.html).
