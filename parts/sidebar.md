# Sidebar

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: the app has five or more sections that people move between often, on a wide screen.
- **Don't use when**: the screen is narrow. Use the bottom bar on a phone instead.
- **Width**: use a fixed share of the width and let the content take the rest. A sidebar should never take up a third of a tablet.
- **Colours**: the sidebar sits on bg or raise. The chosen item uses the line colour, and one highlight slides between items.
- **Collapse**: a button shows and hides the sidebar with words, such as "Hide menu", and says its state.
- **Motion**: the highlight moves with the spring. When the sidebar opens or closes, the content glides to its new width.
- **Keyboard and screen reader**: use a nav element with a label. Tab moves through the items, and the focus outline stays visible.
- **Ready for the web**: `st-side` in `more.css` and `more.js`.
- **Common mistake**: icons with no words. Show the label next to each item, or it is not clear what the item does.

Exact code: [design/code/sidebar.html](../design/code/sidebar.html).
