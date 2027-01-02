# Automation builder

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the trigger at the top, the steps below it in a column, and the settings for the chosen step on the side on a wide screen.
- **Steps**: rows with an icon-free label such as "When a file arrives". Each row opens its settings in a card beside it.
- **Choosing**: a select for the trigger when there are five or more, and a segmented control for two to four choices.
- **Testing**: a dry run button shows what the automation would do, and changes nothing. Show the result as a list of rows.
- **Turning on**: a switch turns it on, and it takes effect at once. Say what it will do in plain words first.
- **Watch out**: an automation that sends messages, moves money or deletes files can cause harm. Ask before it is turned on, and show every action it will take.
