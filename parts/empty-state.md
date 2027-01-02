# Empty state

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a list, a page or a search has nothing to show yet.
- **Three kinds**: first use ("No projects yet"), no results after a search or filter, and a list that has been cleared. Each needs its own words.
- **Next step**: give one clear action as a button, such as "Create a project". For a filter, the action is "Clear filters".
- **Shape**: a short heading, one line of text and the button. Keep it left aligned, within 38rem.
- **Illustrations**: no decorative icons in coloured tiles. If I ask for a picture, keep it simple and on bg.
- **Motion**: the empty message fades in once. No bounce.
- **Screen reader**: the message is text in the page, read in order, not an image.
- **Common mistake**: a dead end with no button, or the words "Nothing here" with no reason and no way forward.

Exact code: [design/code/empty-state.html](../design/code/empty-state.html).
