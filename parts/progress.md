# Progress

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: an upload, a download or a task takes long enough that people want to know how far it has got.
- **Determinate or not**: show a fill when I know how far it is. Use an indeterminate bar when I do not.
- **Words**: show a sentence with the percent or the step, such as "Uploading 3 of 8 photos". A bar alone is not enough.
- **Motion**: the fill moves smoothly. Stop all motion when the page is in reduced motion, and show the numbers only.
- **Keyboard and screen reader**: use a progress element with a label and a current value. Announce the end once.
- **Honesty**: never show 100 percent until the work is really done. Say what is still happening.
- **Safety**: for a payment or a file being deleted, say clearly whether it can be stopped, and how.
- **Common mistake**: a bar that loops forever with no way to cancel or retry.

Exact code: [design/code/progress.html](../design/code/progress.html).
