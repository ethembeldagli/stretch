# From Apple style

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when the app follows Apple's look, such as a SwiftUI app with standard iOS or macOS controls.
- **Keep the platform**: keep the system's own controls and behaviour underneath, and give them Stretch colours, corners and type.
- **Colours**: replace the system colours with the Stretch roles, and check both themes.
- **Corners**: use 26 px for cards and rows and 18 px for controls, instead of the system's corners.
- **Type**: use the Stretch type table. Google Sans Flex can be loaded into the app.
- **Blur and glass**: remove blur and glass effects, since Stretch uses flat surfaces.
- **Motion**: use the Stretch spring, with its one overshoot, and keep the system's reduced-motion setting.
- **Navigation**: keep the platform's navigation and back gestures working as people expect.
- **Check it**: compare each screen with the old one on a phone and a Mac, and check the gestures still work.
