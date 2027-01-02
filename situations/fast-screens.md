# Fast screens

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when a screen must respond at once, such as a game menu, a live dashboard, a keypad or a timer.
- **Response**: something visible happens within 100 ms of a press.
- **Frames**: each frame's work stays under 8 ms, so 120 Hz screens stay smooth.
- **Measure first**: measure the slow part before you change it. Never switch between measuring and changing in a loop.
- **Motion**: use the light version when frames come late, keeping the pill, highlight and fades.
- **Updates**: change only the part that changed, not the whole screen.
- **Lists**: draw only the visible rows, and keep pictures at the size shown.
- **Check it**: time a press to the change on screen on the oldest device you have, and say what you measured.
- **Watch out**: speed must never cost correct results. A fast screen that shows a wrong number is worse than a slow one.
