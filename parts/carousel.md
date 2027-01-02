# Carousel

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Default**: do not use one. A row that scrolls with the keyboard, or a grid, is easier to use and faster to load.
- **Use when**: I need a row of cards people can flick through, such as a set of photos or offers, and a grid will not fit.
- **No autoplay**: the slides must not move on their own. Nothing runs when nothing happens.
- **Controls**: previous and next are real buttons, at least 44 px, with words for screen readers such as "Next photo".
- **Pause**: stop any motion while focus is inside the carousel.
- **Reduced motion**: the slide changes at once, with no sliding.
- **Dots**: if you use dots, make each one a button with a label, and keep the chosen one in accent-text.
- **Common mistake**: a slide that is half hidden with no sign that more slides exist. Show the edge of the next card so people know to move.

Exact code: [design/code/carousel.html](../design/code/carousel.html).
