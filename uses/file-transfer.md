# File transfer

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: two lists side by side on a wide screen: what is sent and who it goes to. On a phone, one step at a time.
- **Recipient**: a field with the name above it. Show the device or person in a row, so it is clear where files go.
- **Progress**: a slim accent bar per file, with the count and the size in small text. It glides, never jumps back.
- **Accepting**: an incoming file shows its name and size in a dialog before it is saved. Decline is as easy to press as accept.
- **Errors**: say what failed and what to do next, such as "Try again" beside the file. Keep the rest of the list working.
- **Watch out**: check the recipient before sending private files, and do not send files to a device you have not chosen.
- **Keyboard**: the list moves with the arrow keys, and the send button is reachable by Tab.
