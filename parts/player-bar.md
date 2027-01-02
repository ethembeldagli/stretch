# Player bar

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: an app plays music, video or audio and people want to pause, skip or see progress while using other screens.
- **Place**: a bar at the bottom on a phone, above the bottom bar. On a desktop, a bar along the bottom of the window.
- **Controls**: play or pause is the one big action on the bar. Back and forward are buttons of at least 44 px.
- **Keyboard**: Space plays or pauses, left and right arrows seek, and up and down change the volume. Tell people these keys in the help.
- **Remote or controller**: the focused control is always visible and the bar can be reached by direction keys.
- **Safety**: never start sound on its own. Pause other sound when this one starts.
- **Common mistake**: a seek bar that is only a few pixels high, which is impossible to hit on a phone.

Exact code: [design/code/player-bar.html](../design/code/player-bar.html).
