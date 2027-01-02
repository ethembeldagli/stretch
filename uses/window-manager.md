# Window manager

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: windows fill the screen with a thin bar at the top for each one. The bar holds the name and the main controls.
- **Snapping**: when a window is dragged to an edge, a light outline shows where it will land. Snapping glides with the spring.
- **Focus**: the active window has a 3 px outline in the text colour with a 3 px gap, so it is always clear.
- **Workspaces**: a segmented control for two to four workspaces. A select when there are more.
- **Shortcuts**: every action works from the keyboard. Show the keys in a tooltip and never hide a window from Tab.
- **Watch out**: moving or resizing can hide a window behind another. Bring a lost window back on request, and never lose unsaved work when a window closes.
- **Screen changes**: when a monitor is added or removed, windows move to a place that is on the screen, and keep their size if they can.
