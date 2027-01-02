# Camera and security

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For live views, recordings and alerts from home or office cameras and alarms.

- **Start with** the live view of the chosen camera at full width, with the alert state in words above it.
- **Layout**: a grid of cameras on wide screens. On a phone, one camera at a time, with a segmented control for live and recorded.
- **Parts**: rows for alerts, a timeline slider for recordings, and a dialog for sharing a clip.
- **Motion**: the video itself never animates.
- **Controls**: arrows move between cameras and Enter opens one full screen.
- **Watch out**: the key point is privacy. Require a sign-in for each person, show who viewed a clip, and never share a live link.
