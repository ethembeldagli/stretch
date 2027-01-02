# Toast

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: one short line confirms that something just happened, such as Changes saved.
- **Don't use when**: the message needs a decision or reports an error to fix. Use a dialog, or text next to the field.
- **Size and colour**: one line in bg colour on a text colour surface, with an 18 px corner, at the bottom. An optional Undo button sits at the end, at least 44 px. An error says so in words and stays until it is closed.
- **States**: it appears, waits, then leaves. Loading shows a spinner, then the result. Focus on Undo is a 3 px outline.
- **Motion**: it rises and fades in over 600 ms with ease out. Several toasts wait their turn. Reduced motion shows it without movement.
- **Keyboard and screen reader**: announce it in a polite live region, and never take focus away. Keep it long enough for Undo to be reached.
- **Common mistake**: a toast that vanishes before people can read it or reach Undo.

Exact code: [design/code/toast.html](../design/code/toast.html).
