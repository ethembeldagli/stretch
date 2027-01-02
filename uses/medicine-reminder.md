# Medicine reminder

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
- **Layout**: today's doses in rows in the main part, with the next dose at the top in heading size.
- **Parts**: a row for each medicine with its time and a switch for taken. A stepper sets the dose in whole units.
- **Safety**: a card says to follow the label and the doctor's advice. Never change a dose from what I was told, and ask a pharmacist if unsure.
- **Alerts**: a dialog only for a missed dose that needs a choice now. A toast confirms a dose taken.
- **Watch out**: a reminder can fail if the phone is off. Say so, and never claim it always works.
- **Large text**: buttons at least 52 px, and text that still works at 200% size.
- **Setup**: ask me for each medicine, its times and who else takes them. Do not give dose advice.
