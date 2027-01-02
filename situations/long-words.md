# Long words

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when words are long, such as in German or Finnish, or when people type names and codes.
- **Width**: a long word must never push a control off screen. Let it wrap, or break it with a soft hyphen where the language allows.
- **Space**: design for labels that may be much longer than the English ones.
- **Buttons**: a button grows with its label, but stays inside its row.
- **Headings**: a long heading wraps to two lines before it shrinks below its size.
- **Rows**: a row title may wrap, but its value stays on the right and never overlaps.
- **Line width**: keep each text line at most 38rem, so long words don't make long lines.
- **Check it**: use the longest word in each language for every label, and check the screen at 320 px.
- **Watch out**: a long value in a small field can hide its start. Show the whole value or a tooltip.
