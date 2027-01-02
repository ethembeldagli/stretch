# Remote desktop

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the remote screen fills the window, with a thin toolbar at the top that stays visible.
- **Connection**: a row per computer with its name and status. A field for the address has its label above it.
- **Status**: a clear banner that says who is connected, in words. A big, visible Disconnect button is always on the toolbar.
- **Controls**: a switch for clipboard sharing and for full screen. Each switch takes effect at once and says so.
- **Permission**: a dialog asks before anyone takes control. The person at the other end must see it.
- **Watch out**: never start a session without the other side knowing. Show a visible mark whenever the screen is being watched or controlled.
- **Sizes**: the remote view scales to fit the window, and the toolbar moves to the side on a tall screen.
