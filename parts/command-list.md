# Command list

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people run an action by name from a long list, such as a command palette, and type to filter it.
- **Don't use when**: there are only a few actions. Put those in a menu or as buttons.
- **Size and colour**: the panel is raise with a 26 px corner. Rows follow the row rules, and the field at the top follows the text field rules.
- **States**: one raise-hi highlight follows the keyboard or pointer. Pressed scales to 0.965. Loading shows placeholder rows. No matches shows a line saying what to try.
- **Motion**: the highlight glides with the spring, and filtering fades rows in. Reduced motion changes at once.
- **Keyboard and screen reader**: type to filter, arrows move, Enter runs, Escape closes. Announce a listbox with its result count.
- **Common mistake**: listing commands that can't run right now.

Exact code: [design/code/command-list.html](../design/code/command-list.html).
