# An API or database tool

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For sending requests, running queries and reading what comes back.

- **Start with** the request or query box, with the send button beside it and the last result below.
- **Layout**: the request on top and the response below on wide screens, or side by side with room. On a phone, the two sit in tabs.
- **Parts**: fields for the address and headers with labels always visible, a table for rows of results, and a segmented control for the response as text, table or raw.
- **Controls**: Ctrl or Cmd + Enter sends. A history list moves with arrows. Copy works on one cell or a whole result.
- **Watch out**: a query can change or delete data, so writes ask first and say what they will change. Keys and passwords go in the system keychain, never a plain file, and are never shown in full. Long results draw only the visible rows.
