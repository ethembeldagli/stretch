# Accessibility first

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For any app whose first job is to work for people who use a screen reader, a keyboard, a switch or big text.

- **Start with** the main task on the first screen, under a heading that names it in plain words.
- **Layout**: one column that works at 200% text size and at 320 px wide.
- **Parts**: real buttons, links and fields, each with a visible label.
- **Motion**: with reduced motion on, every change happens at once. Weak devices use the light version.
- **Controls**: every action works by keyboard alone. Focus is a 3 px outline with a 3 px gap.
- **Watch out**: colour is never the only sign. Test with a screen reader, and say what you heard.
