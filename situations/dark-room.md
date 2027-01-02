# Dark room

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when people read the app in low light, such as at night, in a bedroom or in a cinema.
- **Colours**: use the dark column only. Main text stays `text` and secondary text `soft`. White backgrounds are what hurt here.
- **Surfaces**: keep the page on `bg` and cards on `raise`, close in tone, so the screen does not glare.
- **Theme**: follow the system setting, but ask me whether the app should start dark when the room is dark.
- **Motion**: keep the spring and the fades. Nothing should flash or pulse, because sudden light changes are hard on the eyes.
- **Focus**: the 3 px focus outline stays in the text colour. Check that it shows against `raise`.
- **Alerts**: a full-screen bright alert can wake people at night. Use a `toast` or a small row instead.
- **Check it**: open every screen with the lights off and read it. If `soft` text is hard to read on `raise`, raise its contrast.
