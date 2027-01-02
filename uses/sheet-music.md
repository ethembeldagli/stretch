# Sheet music

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
- **Layout**: staves in the main part and page controls on the side. On a phone, one page on screen at a time.
- **Parts**: a segmented control switches between one page and two pages, with both choices visible.
- **Page turns**: the page slides in the direction of the turn, and the place is kept when the screen changes size.
- **Tempo**: a stepper for the tempo marking, with buttons at least 52 px so it works while playing.
- **Watch out**: a page turn must never hide the next line a player needs. Ask me for my page break rules before you build.
- **Notation**: Stretch does not draw notes. Use the notation library my app already has, and put Stretch around it.
- **Pedal or key**: a pedal or key turns the page, and the turn is shown clearly.
