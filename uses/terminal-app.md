# A terminal app

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For an app that shows a terminal inside its own window, such as a shell or a log viewer.

- **Replace motion**: the text is the interface. Lines do not animate, and new output appears at once.
- **Replace the accent**: one colour marks the cursor or the selection, and it must reach 4.5:1 against the background. Use the text colour and bold for everything else.
- **Layout**: the terminal fills the window. A tab bar sits above it and a small status line below.
- **Controls**: every key the shell expects works. Copy, paste and search are in the menu with their shortcuts. Focus goes to the terminal on open.
- **Watch out**: large output must not freeze the window, so read it in chunks. A password must never show as it is typed. Pasting a multi-line command asks first.
