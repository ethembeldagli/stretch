# An admin panel

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For managing users, settings, permissions and the data behind an app.

- **Start with** the one thing that needs a decision now, in words: "2 accounts are waiting for approval".
- **Layout**: a list on one side, the chosen record's details on the other. On a phone, one at a time, with back.
- **Parts**: rows for records, a table when admins compare roles, a select for roles when there are five or more, a switch for a permission that takes effect at once.
- **Controls**: arrows move through the list, Enter opens, and Ctrl or Cmd + K finds any user.
- **Watch out**: deletes and permission changes ask first and say what cannot be undone. Never show a password or token in full.
