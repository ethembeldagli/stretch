# Loading

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Show the screen first**: draw the layout with placeholders, then fill in the data. The page should look finished before all data arrives.
- **Placeholders**: use raise and raise-hi blocks in the shape of the real text. No shimmer or endless animation.
- **Speed**: something visible must happen within 100 ms of a press, even if it is only the button changing.
- **Delay**: do not flash a spinner for a fast answer. Wait a short moment before showing any loading sign.
- **Long waits**: after a reasonable time, say what is slow and offer a way to cancel or try again.
- **Screen reader**: mark the area as busy while it loads, then announce the result once.
- **Keep what is there**: when a new page of data loads, keep the old items on screen until the new ones are ready.
- **Common mistake**: a spinner that never stops when the network drops. Every loading state needs an error path.

Exact code: [design/code/loading.html](../design/code/loading.html).
