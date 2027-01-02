# Calendar

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For seeing the days, adding events and keeping track of what is next.

- **Start with** today, with the next event in words above the grid.
- **Layout**: a month grid, a week of time slots, or a day list. **Wide**: the week grid with the event details beside it. **Phone**: a day list, and the month opens from the top.
- **Parts**: a segmented control for day, week or month, a field for the event name with its label above it, a switch for all day, a select for the calendar, and a dialog only when an event is deleted.
- **Controls**: arrow keys move between days, Page Up and Page Down change the month, and Enter opens an event.
- **Motion**: changing the week slides it in the direction of the move. Events glide to a new time with the spring.
- **Watch out**: always show the time zone, and keep it right for invites from other zones. Keep what was typed when the person moves away. Never invite people without their yes.
