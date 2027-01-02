# A TV app

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Seen from three metres, with a remote or a controller.

- **Layout**: 5% free at every edge. Rows of things from left to right, and up and down between rows. Text at least 24 px on a 1080p screen.
- **Focus** is everything: something is always focused, with the outline, a wider label and a small scale of 1.04. Each row remembers where it was.
- **Parts**: avoid typing. Offer a code to enter on a phone, or voice.
- **Controls**: `controls({ page: true })` on the web, and [controls.md](../controls.md) elsewhere. Back always goes back, and never leaves the app by surprise.
- **Watch out**: TV chips are slow. Use the light version of the motion if frames come late, load pictures at the size shown, and don't play sound by itself.
