# Calendar grid

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people pick a day, see a month, or book a time on a date.
- **Don't use when**: people only look at a list of dates. An agenda list is easier to read and to use on a phone.
- **Phone**: show one week or an agenda list. A month of seven columns with small cells is unusable at 320 px wide.
- **Cell size**: each day is at least 44 px. Use fixed-width digits.
- **Colours**: the chosen day uses accent-small with on-accent text. Today has a line outline, not a second accent.
- **Keyboard and screen reader**: arrow keys move by day and by week. Page Up and Page Down move by month. Each day is read with its full date.
- **Words**: label the months in full, such as "March 2027", not only numbers.
- **Common mistake**: a grid with days that are too small to press, or a weekday row that is cut off on a narrow screen.

Exact code: [design/code/calendar-grid.html](../design/code/calendar-grid.html).
