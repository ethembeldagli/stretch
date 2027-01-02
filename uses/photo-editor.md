# A photo editor

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For adjusting, cropping and retouching pictures.

- **Start with** the picture, as large as the window allows, with its tools at the edge.
- **Layout**: tools on one edge and the chosen tool's settings on the other. On a phone, tools sit at the bottom and a panel slides up.
- **Parts**: sliders with the number typed in too, a segmented control for before and after, and icon buttons for crop and rotate.
- **Motion**: the picture does not animate while it changes. Panels use the spring.
- **Controls**: one key flips between before and after. Undo goes back a long way.
- **Watch out**: show colours as they will be saved. Keep the original file, and run full quality work off the interface thread.
