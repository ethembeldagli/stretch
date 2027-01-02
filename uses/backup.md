# Backup

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a status card at the top with the last backup time and the next one. Below it, rows for each folder or source.
- **Status**: the last time it ran, in plain words such as "Last backed up yesterday". A warning uses the bad colour with words, not colour alone.
- **Setup**: a field for the place to save, with its label above it. A select for how often it runs when there are five or more choices.
- **Restoring**: a row opens a list of saved versions. Restoring asks first and says which files will change.
- **Progress**: a slim accent line with the count of files done. It keeps moving, and it never shows a frozen line without words.
- **Watch out**: a backup that has never been tested is not a backup. Offer a small check and show its result.
- **Safety**: say where the copy is kept and whether it is on the same disk. Never delete old copies without asking.
