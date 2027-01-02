# File upload

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people add one or more files from their device, such as a photo, a document or a data file.
- **Don't use when**: the files already live in the app (use rows), or a camera is needed now (use the system camera, then upload).
- **Size and colour**: the drop area is at least 88 px tall, on well with an edge outline and a 26 px corner. The choose button is a main button.
- **States**: when a file is dragged over, the edge becomes an accent-text outline. Uploading shows a row per file with an accent progress bar. Done shows a word. Errors sit under the file in bad text.
- **Motion**: file rows rise in over 600 ms. Reduced motion shows everything at once.
- **Keyboard and screen reader**: the choose button opens the file dialog with Enter or Space. Announce uploading and done.
- **Safety**: check the file type on the server, not only in the browser. Common mistake: a drop-only area with no button.

Exact code: [design/code/file-upload.html](../design/code/file-upload.html).
