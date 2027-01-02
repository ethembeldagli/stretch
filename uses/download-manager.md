# Download manager

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of downloads as rows. Each row shows the file name, the size and a slim progress line.
- **Progress**: a slim accent line with words, such as "4 of 10 files" in small text. It keeps moving while the download runs.
- **Controls**: pause and cancel are small buttons on the row. Cancel asks first, because the partial file is lost.
- **Finished**: a toast says the file is ready, with a button to open its folder.
- **Errors**: a failed row shows the reason and a "Try again" button. The other rows keep running.
- **Watch out**: a download is not safe only because it finished. Never run a downloaded file on its own, and ask before opening one from an unknown source.
- **Small screens**: the list fills the screen, and the controls sit at the end of each row so the thumb can reach them.
