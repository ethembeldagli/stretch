# Health and medical records

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For tracking symptoms, medicines, appointments and health readings.

- **Start with** the list of what the person tracks today, such as medicines or readings, and the next appointment below it.
- **Layout**: rows of entries with dates. **Wide**: the history as a table beside the entry form. **Phone**: one entry at a time, with back.
- **Parts**: fields with labels always visible, a select for the unit, a segmented control for time of day, and a dialog only for a change that must be made now.
- **Numbers**: show a reading with its unit and its date. Use fixed-width digits in tables.
- **Controls**: Tab moves through the fields, and Enter saves the entry.
- **Watch out**: this is private data. Lock it behind the device's own lock, keep it out of previews and notifications, and never send it anywhere without clear consent. Do not diagnose or advise on doses. Show the emergency number and a plain line to call a doctor or emergency services when a reading or symptom is serious.
