# Contacts

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of people as rows, grouped by their first letter on a wide screen. The chosen person's details sit beside the list.
- **Rows**: each row shows the name and one short line, such as a phone number or a company, in soft text.
- **Editing**: fields for each detail, with the labels above them. Save is the main button, and the changes are kept as I type.
- **Search**: a field at the top filters the list as I type. The label stays above it, and no result is hidden without a reason.
- **Duplicates**: when two contacts look the same, show both in a row and ask before they are joined.
- **Deleting**: a delete asks first, and says that it cannot be undone. Use a bad text colour with words on the button.
- **Watch out**: importing contacts sends my list to a service. Ask me to confirm the import and the place it goes.
