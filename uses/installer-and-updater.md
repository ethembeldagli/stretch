# An installer or updater

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For the screens that install an app, or download and apply a new version.

- **Start with** what will be installed, with the version and the size, in words.
- **Layout**: one column with the steps in order and one main button. A progress bar fills as the work goes on.
- **Parts**: a main button for "Install" or "Update later", a progress bar in the accent, and a dialog for a restart that loses work.
- **Motion**: progress fills smoothly. Reduced motion shows the bar at its new value.
- **Controls**: Enter starts, and Escape cancels while that is safe.
- **Watch out**: download only from the app's own source and check its signature first. Never ask the person to turn off antivirus. Keep the old version until the new one works.
