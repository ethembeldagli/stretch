# Screen reader

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when people use a screen reader, such as VoiceOver, TalkBack or NVDA, to hear the app.
- **Real parts**: use real buttons, links, inputs and headings. A screen reader needs them to say what each thing is.
- **Names**: every icon-only button needs a spoken name, such as "Save changes", not "Submit".
- **Order**: the reading order must match the visual order. Check it after any layout change.
- **Updates**: announce a saved message or an error once, in a live region.
- **Moving highlight**: the sliding pill must not move the focus. Focus stays on the chosen item.
- **Motion**: with reduced motion on, the result arrives at once, and the screen reader hears it the same way.
- **Check it**: turn on a screen reader and finish each task with your eyes closed.
- **Watch out**: a dialog must trap focus inside it, and return focus to where it was when it closes.
