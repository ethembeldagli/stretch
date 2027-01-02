# Dialog

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a decision must be made now before anything else works, such as confirming a delete that can't be undone.
- **Don't use when**: a short message will do (use a toast), or the task is long (give it a screen). Never stack dialogs.
- **Size and colour**: raise card with a 26 px corner, centred on wide screens, full width at the bottom on a phone.
- **States**: a destructive confirm uses bad text. Loading shows a spinner on the confirm button. Errors appear inside in bad text with what to do next.
- **Motion**: it rises 24 px and fades in over 600 ms with ease out. The page behind stays still. Reduced motion shows it at once.
- **Keyboard and screen reader**: focus moves in, Tab stays inside, and Escape closes. Give it a title, and return focus to the button that opened it.
- **Safety**: say in words what will happen and whether it can be undone. Common mistake: a question the screen could answer inline.

Exact code: [design/code/dialog.html](../design/code/dialog.html).
