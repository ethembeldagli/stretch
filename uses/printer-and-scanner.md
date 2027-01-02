# Printer and scanner

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of printers as rows, with the chosen one's status and its settings beside it on a wide screen.
- **Status**: use words such as "Ready", "Out of paper" or "Low ink". The warning uses the bad colour with the words too.
- **Printing**: a preview shows the page before it is sent. A main button prints, and a field for the copies has its label above it.
- **Scanning**: a segmented control for colour, greyscale or black and white. A preview appears before the file is saved.
- **Progress**: a slim accent bar with the number of pages done, and a Cancel button beside it.
- **Errors**: say what went wrong and what to do next, such as "Load paper and try again", in words.
- **Watch out**: a scan can hold private papers. Show where the file will be saved, and ask before it is sent anywhere.
