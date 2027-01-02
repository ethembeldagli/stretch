# A drawing app

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For sketching, painting and drawing with a pen, a mouse or a finger.

- **Start with** the canvas, with the tools on one edge and nothing else in the way.
- **Layout**: tools and colours sit on the edges. On a phone, tools sit at the bottom and the canvas can be turned.
- **Parts**: a slider for brush size, a segmented control for two to four tools, a stepper for layers, and colour swatches with a text name.
- **Motion**: the stroke follows the pen directly, with no lag. Panels use the spring.
- **Controls**: a shortcut for each tool, shown beside it. Undo and redo go back a long way.
- **Watch out**: never lose a stroke, so save as the person draws. Keep input under 16 ms per frame.
