# Undo

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Prefer undo to a question**: for an action that can be reversed, such as archiving or moving an item, act at once and offer Undo.
- **Toast**: one short line that confirms what happened, with an Undo button inside it, such as "Message archived. Undo".
- **Time**: keep Undo on screen long enough to read and to reach with a keyboard. Do not let it vanish during a screen reader's read-out.
- **Can't be undone**: for a delete that cannot be reversed, ask first in a dialog with the big action in bad words.
- **Safety**: never promise Undo for a payment, a sent message or a transfer unless the service can really reverse it. Say so when it cannot.
- **Keep the data**: undo puts back the same text, order and place, not a blank copy.
- **Common mistake**: an Undo that works only for the last item, or one that quietly fails.

Exact code: [design/code/undo.html](../design/code/undo.html).
