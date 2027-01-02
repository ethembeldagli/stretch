# Feed reader

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of feeds on the left and the articles in the middle. On a phone, each one is its own screen.
- **Articles**: rows with the title and one short line of the summary. Unread rows use the bold weight in the text colour.
- **Reading**: the article opens in a column of up to 38rem, with plenty of space around it. A slider sets the text size.
- **Marking**: a switch or small button marks an article read or starred. A toast can confirm a mark-all action.
- **Adding**: a field for the web address with its label above it. Errors sit below it in words, such as "This feed could not be found".
- **Watch out**: articles can contain links and pictures that load other sites. Ask before opening an outside link, and keep images off unless I turn them on.
- **Keyboard**: arrow keys move through the rows, and the focused row is always in view.
