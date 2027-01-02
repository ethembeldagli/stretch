# Dentist

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Who uses it**: receptionists, dentists, hygienists and patients. The chairside screen is often a tablet on a moving arm.
- **Main screens**: the appointment diary, the tooth chart and the treatment plan with costs.
- **Tooth chart**: a grid of teeth is a table, so use the table part. Each tooth must show its state in words as well as colour.
- **Chairside**: use large targets and keep the chart visible while the dentist works. Avoid motion that moves the chart under a finger.
- **Diary**: show the day in columns. Make a double booking impossible to miss, and ask before overwriting a slot.
- **Never go wrong**: a treatment must be recorded on the right tooth, and a payment must never be taken without a confirm step. Show the total before any charge.
- **Patient view**: show a clear plan with costs, and say what happens if the patient does nothing.
