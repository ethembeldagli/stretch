# QR scanner

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a camera view fills the screen, with a frame in the accent colour to show where to aim. A thin bar at the bottom holds the main actions.
- **Result**: a card shows what was read, with the full text or the web address on it. The card appears above the camera.
- **Opening**: a link never opens on its own. A main button opens it, after I have read the address.
- **Errors**: say "No code found" in words, with a hint such as "Hold the phone steady", not only a warning colour.
- **Copy**: a small button copies the text. A toast confirms it in one short line.
- **Watch out**: a QR code can point to a fake site. Show the full address and ask me to check it before I open it or enter any details.
- **Small screens**: the camera fills the screen, and the result card sits at the bottom where a thumb can reach it.
