# From Material

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when the app is built with Material Design, such as Material components for Android or Material UI for the web.
- **Keep what works**: keep each component's behaviour, such as focus handling and keyboard use. Change only how it looks.
- **Colours**: replace the Material colour roles with the Stretch roles, and don't keep the Material palette underneath.
- **Corners**: set cards and rows to 26 px, and controls to 18 px.
- **Type**: use the Stretch type table with Google Sans Flex. Material's type scale is different.
- **Buttons**: map filled, outlined and text buttons to the Stretch main button, normal button and text button.
- **Motion**: replace Material motion with the Stretch spring, and keep the reduced-motion behaviour.
- **Check it**: compare each screen with the old one, and check the behaviour is the same, not only the look.
- **Watch out**: Material elevation and shadows must go. Stretch has no shadows.
