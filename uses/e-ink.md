# An e-ink screen

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For a reader, a label or a panel on an e-paper display that shows an image and does not refresh fast.

- **Replace motion**: there is no spring and no glide. A change happens in one step, and the screen refreshes only when something changes. Never animate, and never blink to show a change.
- **Replace the accent**: most e-ink screens have no accent colour. Show the chosen thing with a heavy outline, a filled block or a word such as "Selected".
- **Layout**: large type, high contrast and fewer parts than on a phone. One task per screen.
- **Controls**: a press updates at once. Use a clear physical or keyboard order, and keep focus visible with a thick outline.
- **Watch out**: ghosting and slow refresh mean the page must settle before the next change. Avoid grey tints that dither. Keep text at least 4.5:1, in black on white.
