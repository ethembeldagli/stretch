# Login and sign up

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For the screens where people prove who they are, or make an account.

- **Start with** one field at a time: email, then password. The button says "Log in" or "Create account".
- **Layout**: one centred column with the form and nothing else, on phones and wide screens alike.
- **Parts**: fields with labels always visible, a main button full width on a phone, and a toast for "Check your email".
- **Controls**: tab order follows the form. Password managers and autofill must work. Enter submits once.
- **Watch out**: passwords are sent only over an encrypted connection and never written to a log. Errors say what to do next without saying which part was wrong.
