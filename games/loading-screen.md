# Loading screen

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the game title on the bg colour, with a bar under it. Show this screen within 100 ms of starting.
- **Progress**: use the accent bar only when the real progress is known. Otherwise show the word Loading and nothing that moves forever.
- **Tips**: one short tip at a time, in Body text under the bar. A tip changes no faster than the player can read it.
- **Motion**: the bar moves with the spring. With reduced motion on, it fills without easing.
- **Controller and keyboard**: nothing on this screen takes focus. Escape cancels the load when the game allows it.
- **Failures**: a failed load says what failed, and offers Try again and Main menu.
- **Watch out**: never show a fake progress bar. If the load is stuck, say so and give a way out.
