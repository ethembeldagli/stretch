# Touch controls

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Size**: every button is at least 44 px, and the Big action is 88 px. Leave space between buttons.
- **Placement**: thumbs reach the lower corners. Keep the main controls there, and the display at the top.
- **Gestures**: a swipe or a hold needs a visible hint and a button alternative. Never rely on a gesture alone.
- **Feedback**: a press scales to 0.965 in 120 ms, so the player sees that it worked.
- **Landscape**: in landscape, controls move to the sides of the screen, and the layout turns with the device.
- **Cancel**: let a player cancel a drag by moving off the button before they let go.
- **Watch out**: a control under a thumb or the system gesture bar cannot be pressed. Keep every control clear of the safe area edges.
