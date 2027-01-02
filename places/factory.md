# Factory

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Who uses it**: operators, line supervisors and maintenance staff, on machine panels, line screens and tablets.
- **Main screens**: the machine panel, the production line dashboard and the operator log.
- **Alarms**: an alarm must stay visible and in words until it is acknowledged. It must never be dimmed, delayed or hidden by motion.
- **Emergency stop**: the stop control is never part of a menu, and it must always be one reach away.
- **Gloves and noise**: large targets, at least 52 px, and clear labels for every button. Do not rely on sound alone.
- **Machine panels**: use the light version with few moving parts, and a fixed layout that does not change with the window.
- **Never go wrong**: a wrong batch recorded, or an alarm missed. Ask me to confirm any change to a setting, and to recover on its own after power loss.
