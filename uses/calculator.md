# Calculator

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For adding, dividing and working out sums, with a view of the steps.

- **Start with** the display, large and right aligned, with the sum being typed above it in small text.
- **Layout**: the keys in a grid of equal size. **Wide**: a history of sums beside the keys. **Phone**: the keys fill the lower half.
- **Parts**: a grid of buttons for digits and operations, with the operation on the accent. A toast can show "Copied" after the result is copied.
- **Numbers**: fixed-width digits so the display does not move as numbers change. Keep the decimal mark the person's language uses.
- **Controls**: the number keys and the operator keys work on the keyboard, Enter gives the result, and Escape clears.
- **Watch out**: never round a result without saying so. Show an error in words, such as "Cannot divide by zero", and keep the last result when an error clears. Keep the history on the device.
