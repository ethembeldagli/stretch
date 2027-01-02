# Ebook reader

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For reading books, with page turns, text size and a place to keep the bookmark.

- **Start with** the book's title and the page or chapter where the person stopped.
- **Layout**: one column of text with lines up to 38rem, and the chapter list from the side. **Wide**: two pages side by side if the text allows. **Phone**: one page, with the page edge showing the place.
- **Parts**: a slider for the place in the book with the page number beside it, a segmented control for light, dark or sepia, a stepper for the text size, and rows for the contents.
- **Text**: body text at the body size or larger, with the line height from the type table. Never justify lines.
- **Controls**: arrow keys and Page Up and Page Down turn pages, and Enter opens a chapter.
- **Watch out**: keep the place when the app closes and on every device that reads the book. Page turns must not jump. Let the person change the size, and never hide the text behind an image.
