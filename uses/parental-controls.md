# Parental controls

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of profiles as rows, and the chosen one's limits as rows beneath it. On a phone, each profile has its own screen.
- **Limits**: a slider for time in whole steps, and switches for each kind of content. Each switch takes effect at once and says what it blocks.
- **Locking**: changing the settings asks for a PIN. The PIN field has its label above it, and it is never shown as plain text.
- **Changes**: a toast confirms each change in one short line, so the person who made it knows it took effect.
- **Watch out**: these controls must never be used to read a person's private messages without their knowledge. Be clear about what is seen, and show it to the person concerned where it matters.
- **Keyboard**: every switch and row can be reached with Tab, and the PIN field works without a mouse.
