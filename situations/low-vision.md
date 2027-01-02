# Low vision

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when people have weak sight and need big text and strong contrast.
- **Text size**: text must scale to 200%, and controls must grow with it. Never clip a label.
- **Contrast**: body text stays at 4.5:1 or better. Use `text` for the words that matter most, not only `soft`.
- **Focus**: the 3 px focus outline in the text colour must stay visible at every size.
- **Layout**: when text gets bigger, move to one column instead of cutting words off.
- **Targets**: keep targets at 52 px or more, and rows at 88 px, so large text still fits and is easy to hit.
- **Motion**: with reduced motion on, nothing moves. Check that every meaning still comes across without movement.
- **Check it**: set the system text size to 200%, then use every screen without a mouse. Fix every cut label.
- **Watch out**: tiny `soft` print can vanish at low contrast. Keep important text in `text`.
