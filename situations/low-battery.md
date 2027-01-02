# Low battery

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when people use the app on a nearly empty phone, or on a device that must run for days.
- **Motion**: use the light version. Keep the pill and the fades, and drop moving font widths and gliding layout.
- **Timers**: stop any timer, poll or animation that runs when nothing is happening. These drain the battery most.
- **Sensors**: ask for location and other sensors only when a task needs them, and stop them after use.
- **Sync**: sync less often, in batches. Ask me whether large downloads should wait for Wi-Fi or a charger.
- **Screen**: dark colours can save power on some screens, so ask me which theme to use.
- **Measure**: run the app on battery for an hour with the usual tasks, and compare the drain with the old version.
- **Watch out**: a low battery must never stop saving. Save first, then dim the screen.
