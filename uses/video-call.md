# A video call

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For calls with one person or a group, with camera, microphone and a chat beside the video.

- **Start with** the people in the call, with a big action to leave and a switch to mute, both always visible.
- **Layout**: people in a grid that fills the space, and the chat at one edge. On a phone, the main person is large.
- **Parts**: switches for camera and microphone that take effect at once, and a dialog to confirm leaving.
- **Motion**: a person's tile glides to its new place when someone joins. The video never animates.
- **Controls**: keys mute, turn the camera off and leave. Focus stays on the call when the chat opens.
- **Watch out**: show clearly when the camera or microphone is on. Ask before a recording starts, and show it while it runs.
