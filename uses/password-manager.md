# Password manager

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of logins on the left on a wide screen, one at a time on a phone. Search sits at the top and gets focus first.
- **Parts**: rows for each login with the site and user name. A card for the selected login. Fields for the user name, the password and the web address.
- **Passwords**: the password is hidden by default. A switch or a small button shows it, and it hides again when the screen changes.
- **Generating**: use a segmented control for the length and switches for the character types. Show the new password before it is saved.
- **Controls**: Copy is a main button. Delete is bad text and asks first, with the site name in the words.
- **Watch out**: never show the master password on a screen others can see. Clear the clipboard after a copy, and lock the app after a while without use.
