# Top bar

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a screen needs a title, a back button and up to two actions.
- **Don't use when**: the screen needs more than two actions. Move the rest into a menu with words on it.
- **Content**: the title is a Heading or a Title, left aligned. The big action never goes here.
- **Colours**: the bar sits on bg. Use raise only when it needs to lift away from the content.
- **Scroll**: the bar can stay fixed, or it can sit on the page. Pick one for the whole app.
- **Short windows**: keep the title and the back button visible, and let the rest scroll away.
- **Keyboard and screen reader**: the back button says where it goes, such as "Back to orders". Focus order runs from the back button to the title and then the actions.
- **Common mistake**: five icon-only buttons in a row. On a phone this becomes a cramped, unlabelled strip.

Exact code: [design/code/top-bar.html](../design/code/top-bar.html).
