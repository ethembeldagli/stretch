# Cooking timer

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
- **Layout**: one row per timer, with the running one large in the main part.
- **Parts**: a big action to start, at 88 px. A stepper sets minutes in whole steps.
- **Hands**: buttons at least 52 px and a large readout that works with wet or floury hands.
- **Alerts**: a sound and a toast when a timer ends. An overdue timer uses bad, with words such as "Overdue".
- **Watch out**: a timer is not a food safety check. Show a note that says to check the food with a thermometer.
- **Parallel**: several timers at once, each with its own row, and the one ending next shown first.
- **Setup**: ask me which dishes I cook and whether the sound should be on by default.
