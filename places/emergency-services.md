# Emergency services

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Who uses it**: call handlers, dispatchers and crews on tablets and vehicle screens.
- **Main screens**: the call screen, the dispatch map and the crew tablet.
- **Alerts**: a new incident must appear at once and stay until it is acknowledged. Never animate it away or delay it.
- **Dispatch board**: dense, with rows for each incident, and a keyboard layout for speed.
- **Address**: show the incident address in words, in large type, at the top of every screen.
- **Vehicle screens**: follow the car guidance. Show only the job and the route, with no menus while moving.
- **Never go wrong**: a missed incident, a wrong address, or an alert hidden by a screen change. Keep the latest incident in view even when a view changes.
- **Reduced motion**: with reduced motion on, every change must show at once with no movement.
