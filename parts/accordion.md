# Accordion

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a page has groups of text people read only when needed, such as questions, settings or long form sections.
- **Don't use when**: the hidden part holds something people must see to decide, such as a price, a fee or a term.
- **Headers**: each header is a real button with its title and a chevron. The chevron turns when the section opens.
- **Motion**: the section grows with the spring, and the rest of the page moves down smoothly. No bounce on the text itself.
- **One or many**: let several sections open by default. Use one at a time only when I ask.
- **Keyboard and screen reader**: Enter or Space opens a section. The header says expanded or collapsed.
- **Safety**: if a closed section hides a fee, a deadline or a warning, show that line outside the accordion.
- **Common mistake**: an error inside a closed section. Open the section that has the error and move focus to it.

Exact code: [design/code/accordion.html](../design/code/accordion.html).
