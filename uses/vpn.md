# VPN

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: one big switch at the top shows whether the connection is on. Below it, rows for the server and the options.
- **Status**: the words matter more than the colour. "Connected" or "Not connected", with the server name under it in soft text.
- **Parts**: a switch for on or off, a select for the server when there are five or more, and a segmented control for two or three choices.
- **Changing**: a change to the server while connected asks first, because the connection drops for a moment.
- **Errors**: a toast or a line under the switch says what failed and what to try next, such as "Check your network and try again".
- **Watch out**: never say the connection is private when it is not. If the app cannot confirm it is on, say so clearly.
- **Small screens**: the switch stays at the top and the list scrolls below it, so the state is always visible.
