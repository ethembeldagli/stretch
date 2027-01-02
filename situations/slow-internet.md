# Slow internet

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when people use the app on a weak mobile signal, in a rural area or on a train.
- **First screen**: show the layout at once, with `raise` blocks where content is still loading. A web page should be usable within 2.5 seconds on a slow phone connection.
- **Waiting**: use a short `soft` line that says what is happening, not an endless spinner.
- **Retry**: when a request fails, keep what the person typed and show "Try again" in words.
- **Old data**: keep the last data on screen and mark it as old, so people can still read it.
- **Size**: ship only the fonts and code the screen uses. Load the weights you need, not every one.
- **Check it**: test with the network throttled to slow, and with the connection cut in the middle of a task.
- **Watch out**: a payment or form that times out must never be sent twice. Ask me how to check before retrying.
