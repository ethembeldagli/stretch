# AI agent panel

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a panel on the side of the work, with the chat on top and the agent's steps below. On a phone, it opens as a full screen.
- **Steps**: a list of rows for each step the agent takes. Each row shows the action in words and its state.
- **Stopping**: a Stop button is always visible while the agent works. It sits where Send was, and it works at once.
- **Asking first**: an action that changes files, sends messages or spends money shows a dialog first, with the details in words.
- **Answers**: text appears as it arrives without moving what I am reading. Code and tables scroll on their own.
- **Watch out**: the agent can be wrong or be pushed by text it reads from outside. Show where each fact came from, and ask before it acts on anything from a web page.
- **Keyboard**: Enter sends, Shift plus Enter makes a new line, and Escape stops the agent.
