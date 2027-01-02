# Rating

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people give a score to a product, a place or a service, and I have real ratings to show.
- **Never invent**: do not show a score, a count or a star rating that I have not collected. Made-up reviews are never allowed.
- **Shape**: a row of drawn stars or a segmented control of one to five, with the chosen value in accent-small. No emoji as stars.
- **Words**: show the number with the unit, such as "4 out of 5", so the value does not depend on colour or shape.
- **Touch size**: each star or choice is at least 44 px.
- **Keyboard and screen reader**: each choice is a button or a radio in a group, labelled with its value.
- **Pressure**: do not ask people to rate again after they said no, and do not reward a rating.
- **Common mistake**: a rating where only the highlighted star shows its meaning and no words say the score.

Exact code: [design/code/rating.html](../design/code/rating.html).
