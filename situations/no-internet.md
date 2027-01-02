# No internet

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when the app must work offline, such as on a plane, in a basement or where there is no signal.
- **Start**: the app opens and shows its first screen without a connection. Never stop at a blank page.
- **Saved data**: keep what people need on the device, and mark each item as saved or not yet sent.
- **Queue**: keep changes made offline and send them when the connection returns. Ask me which changes can wait.
- **Errors**: say what to do next, such as "Saved on this device. It will send when you are back online."
- **Returning online**: show what changed, and never overwrite newer work without saying so.
- **Check it**: turn on airplane mode, make a change, turn the network back on, and check the result.
- **Watch out**: never lose what was typed, and never show a payment as done while offline. Ask me before you add any offline payment.
