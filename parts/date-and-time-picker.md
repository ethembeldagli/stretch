# Date and time picker

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: the person must choose a day or a time, such as a booking day, a deadline or a reminder.
- **Don't use when**: the date is quick to type and known, or only a year is needed (use a number field).
- **Size and colour**: the field is 52 px tall. Each day cell is at least 44 px with a 13 px corner. The chosen day is accent-small. Today has an edge outline. Unavailable days are soft.
- **States**: hover uses raise-hi on a day. Focus is an accent-text outline. Loading greys the grid. Errors sit below in bad text and say which dates are allowed.
- **Motion**: changing the month slides the grid in its direction. The chosen pill glides with the spring. Reduced motion changes at once.
- **Keyboard and screen reader**: arrows move by day, Page Up and Page Down by month, and Enter chooses. Read the full date in words.
- **Ready for the web**: `data-date` on a date input, with `more.css` and `more.js`.
- **Common mistake**: no time zone for a booking or deadline. Write the zone in words.

Exact code: [design/code/date-and-time-picker.html](../design/code/date-and-time-picker.html).
