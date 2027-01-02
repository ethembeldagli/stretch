# White label

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when one app is given to many clients, and each client wants its own name, logo and colours.
- **Brand settings**: keep the brand in one place: name, logo and accent colour. Nothing else changes.
- **Colour checks**: when a client gives a colour, check its text contrast at 4.5:1 or better, and change only the accent group.
- **Logos**: accept logos only in the sizes and formats the app needs, and check them on both themes.
- **Text**: keep words in language files, so each client can change them without touching code.
- **Fallback**: if a client gives nothing, use the default Stretch look, not a half-finished one.
- **Consistency**: layout, motion and parts stay the same for every client, so one fix helps them all.
- **Check it**: switch the brand for two clients and check every screen in both themes.
- **Watch out**: a client's name or logo must never appear in another client's app.
