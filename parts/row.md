# Row

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: settings, files, people or any list where each item has a title, one short line and one control or value.
- **Don't use when**: people must compare columns (use a table), or the row is a single action (use a button).
- **Size and colour**: at least 88 px tall. Title is 1.375rem at width 100, short line is soft. No dividers and no boxes.
- **States**: hover or focus shows raise-hi as one highlight that follows the pointer or focus. Pressed scales to 0.965. Loading puts a spinner where the value goes. Errors show a bad line under the title.
- **Motion**: on hover or focus the title grows from width 100 to 116, so leave room. One highlight glides between rows with the spring.
- **Keyboard and screen reader**: up and down move the focus, and Enter opens. Read the value with the title, such as Notifications, on.
- **Common mistake**: several controls in one row, or a row under 88 px.

Exact code: [design/code/row.html](../design/code/row.html).
