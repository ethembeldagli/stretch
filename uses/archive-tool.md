# Archive tool

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of files inside the archive as rows, with folders you can open. The size and date sit in columns on a wide screen.
- **Extracting**: a main button extracts to a new folder. Ask before putting files into a folder that already has things in it.
- **Creating**: a field for the name above it, and a segmented control for the format in two to four choices.
- **Progress**: a slim accent bar with the count of files done. It keeps moving, and it shows words if it stops.
- **Errors**: a damaged archive says what failed and which file, in words. The rest of the list still works.
- **Watch out**: a file inside an archive can have a path that leaves its folder, or be very large. Show these before extracting, and ask me first.
- **Passwords**: a password field has its label above it and a switch to show the text. Never store the password in plain text.
