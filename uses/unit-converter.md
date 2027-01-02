# Unit converter

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: two fields side by side, one for each unit. On a phone they stack, with the result below.
- **Fields**: each field has its unit name above it and its value below. Type in either field and the other updates.
- **Choosing units**: a select for the unit when there are five or more choices, and a segmented control for two to four, such as metric and imperial.
- **Result**: the result uses fixed-width digits. Show the rounding in small text if it is cut short.
- **Keypad**: for touch, show a large keypad with buttons at least 52 px tall.
- **Watch out**: a conversion can be wrong if the unit is not the one I meant. Show the unit name beside every number, so it is never unclear.
- **Keyboard**: Tab moves between the fields, and typing updates the result straight away.
