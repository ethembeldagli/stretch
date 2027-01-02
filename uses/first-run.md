# First run

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For the first screens a person sees after they install or open an app.

- **Start with** what the app does in one line, and one big action to begin. Do not show menus yet.
- **Layout**: a single column with a short heading and one action. On a wide screen, a small picture may sit beside the text.
- **Parts**: a heading, one main button, a segmented control for a choice such as language, and a row for each permission asked.
- **Motion**: the parts rise and fade in once, in order. Reduced motion shows them at once.
- **Controls**: Enter moves to the next step. Skip is a plain text button, always there.
- **Watch out**: ask for each permission when it is needed, and explain it in a line. Never show a fake countdown.
