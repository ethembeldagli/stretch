# Two-factor codes

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of accounts as rows. Each row shows the name and the current code in large fixed-width digits.
- **Codes**: the code changes on its own as time runs out. Show a thin progress line in the accent colour, and let it glide, not jump.
- **Adding**: a field for the setup key or a scan button. The label is above the field, and errors sit below it.
- **Hiding**: codes are hidden until a tap or a key press, so a screen seen by others shows nothing. Offer a switch to keep them hidden.
- **Copy**: a row press copies the code. A toast says "Code copied" in one short line.
- **Watch out**: a code that is about to expire must still be usable. Show the remaining time, and ask before anything is deleted, because losing an account can lock people out.
- **Keyboard and controller**: the focused row is always visible, and the copy action works from the keyboard alone.
