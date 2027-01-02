# Screenshot tool

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a preview of the picture fills the window. A thin toolbar below it holds the main actions.
- **Capture**: a main button takes the shot. A segmented control picks the area: the full screen, a window or a chosen part.
- **Edit**: simple tools for cropping and marking. Each tool is a small button with a label, and the chosen one uses the accent.
- **Saving**: a field for the file name with its label above it. Save is the main button, and Copy is a normal button.
- **Toast**: one line confirms the file was saved, with a button to open its folder.
- **Watch out**: a screenshot can show private things such as messages or passwords. Show a preview before saving, and let me blur an area first.
- **Keyboard**: a key press takes the shot, and Escape cancels it. Show the keys in the tooltip.
