# Switch control

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when people move through the app with one or two switches, such as iPhone Switch Control or Android Switch Access.
- **Focus order**: focus moves left to right and top to bottom. Check it after any layout change.
- **Targets**: each target is at least 52 px, and they are not packed tightly.
- **Groups**: group related controls, so a switch can jump to the group and then to the item.
- **No gestures**: every action works with a tap or a select. Swipes and drags need a button too.
- **Dialogs**: a dialog must catch focus and let people leave it with one switch.
- **Visible focus**: the 3 px focus outline must always show the current item.
- **Check it**: use the app with one switch, and time each task.
- **Watch out**: a timed scan can move on before someone chooses. Never make an action depend on timing.
