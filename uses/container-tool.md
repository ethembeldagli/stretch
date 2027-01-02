# Container tool

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of containers as rows, with the chosen one's details beside it on a wide screen. On a phone, details open on their own screen.
- **Status**: one word per container, such as "Running" or "Stopped", with the accent only on the main start or stop button.
- **Ports**: a row per port with the number in fixed-width digits. A field for a new port has its label above it.
- **Logs**: a scrolling area for the output, with a search field at the top. Long lines wrap.
- **Removing**: removing a container asks first. Say whether its stored data will be lost too.
- **Watch out**: a container can be given access to your files or network. Show what it can reach before I start it, and never expose a port to the internet without asking.
- **Keyboard**: every row and button can be reached with Tab, and the start and stop actions work from the keyboard alone.
