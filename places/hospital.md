# Hospital

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Who uses it**: nurses, doctors, porters and managers, on ward tablets, bedside screens and wall boards.
- **Main screens**: the ward board, the medicine chart and the observations with alerts.
- **Patient identity**: always show the patient's full name and date of birth together, on every screen and every alert.
- **Alerts**: an alert must stay on screen until someone acknowledges it. Use the bad colour with words, and never animate it away.
- **Gloved touch**: staff often wear gloves. Use large targets, at least 52 px for controls.
- **Bedside and wall screens**: readable from across the room, with high contrast and no moving text.
- **Never go wrong**: a wrong patient, a wrong dose or a missed alert. Ask me to confirm the patient before a medicine is recorded, and to show a clear undo only for entries that can be reversed.
- **Power and network**: if the connection drops, keep the last data on screen and say clearly that it may be old.
