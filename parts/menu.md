# Menu

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a button opens a short list of actions, such as Share, Rename and Delete behind a more button.
- **Don't use when**: the list is a choice of values (use a select), there are two to four modes (use a segmented control), or there is one action (use a button).
- **Size and colour**: raise panel with a 26 px corner. Each item is at least 44 px. The highlight is raise-hi. A destructive item uses bad text and sits last.
- **States**: hover and focus move one highlight. Pressed scales to 0.965. Disabled items are soft. Loading shows a spinner in the working item.
- **Motion**: the panel rises from its button with the spring. Reduced motion shows it at once.
- **Keyboard and screen reader**: Enter or Space opens, arrows move, and Escape closes and returns focus. Announce a menu with its item count.
- **Ready for the web**: `st-menu` in `more.css` and `more.js`.
- **Common mistake**: a delete action right under the safe one, so people tap it by accident.

Exact code: [design/code/menu.html](../design/code/menu.html).
