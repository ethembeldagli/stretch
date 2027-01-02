# PDF reader

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the page fills the centre, with a thin toolbar at the top and the page list on the side on a wide screen.
- **Reading**: continuous scrolling by default. A segmented control switches to one page at a time for small screens.
- **Zoom**: a slider for the size, and a button for fit to width. The text stays sharp at every size.
- **Search**: a field opens at the top and finds the next match with a button. Matches use a tint of the accent colour.
- **Bookmarks**: a row per bookmark in a list on the side. The current page is the one with the line colour.
- **Watch out**: a PDF can contain links and forms. Ask before opening a link, and never fill in a form without me asking.
- **Keyboard**: arrow keys and Page Up and Page Down move through the pages, and Ctrl plus F opens search.
