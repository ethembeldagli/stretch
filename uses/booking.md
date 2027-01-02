# Booking and appointments

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For picking a time with a person, a room or a service.

- **Start with** the choice of service, then the date, then the time. Each step is one screen on a phone.
- **Layout**: a calendar grid for the month and a list of free times for the day. **Phone**: the list replaces the grid once a day is chosen.
- **Parts**: segmented control for the service type, a stepper for the number of guests, a select for staff, and a field for the name with its label always visible.
- **Controls**: arrow keys move across the calendar days, Enter picks one, and Escape closes any dialog without losing the choice.
- **Motion**: the chosen day's pill slides to the next one. The list of times fades in once, not on every change.
- **Watch out**: show the time zone next to every time. Show only times that are really free. Ask before a cancellation fee applies, and confirm the booking with a toast, not a dialog.
