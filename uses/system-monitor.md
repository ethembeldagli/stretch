# System monitor

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a few cards in a grid: processor, memory, disk and network. On a narrow screen they stack in one column.
- **Numbers**: use fixed-width digits so the numbers do not jump when they change. Each card has one title and one main number.
- **Charts**: one line in the accent colour per chart, with tints of it for more series. No shadows and no gradients.
- **Refresh**: a select for how often it updates. Pause it when the window is hidden, so nothing runs for nobody.
- **Warnings**: a high value gets words, such as "High use", not only a colour change.
- **Watch out**: a monitor should not use much of the thing it watches. Keep each update small and do not redraw the whole screen for each change.
- **Keyboard**: every card can be reached with Tab, and the focus outline stays visible over the charts.
