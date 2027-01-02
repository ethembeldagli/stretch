# A watch app

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Screens from about 160 to 250 points wide, square or round. Seen for two seconds, with one hand busy.

- **One thing per screen**: a number, a state or a choice. Title size for it, Small for the label. No Display type and no long text.
- **Parts**: one button across the width, rows with a single line, a big switch. Use the crown or the bezel to scroll and to change a value. Steppers become plus and minus. No segmented control with more than two choices.
- **Round screens**: keep text and buttons out of the corners, with about 10% free on each side.
- **Colour**: pure black background to save power. The accent is for the one action.
- **Motion**: the same spring, smaller distances. Nothing on the always-on screen.
- **How**: SwiftUI for Apple Watch, Compose for Wear OS, both native. Web code only for watches that run web pages; `stretch.css` shrinks itself below 240 px.
- **Watch out**: a complication or tile is often better than an app. Save at once, because the screen can go dark at any moment. Do heavy work on the phone.
