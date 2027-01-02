# Settings menu

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Groups**: settings sit in groups, each with a Heading, such as Display, Sound, Controls and Accessibility.
- **Rows**: two to four choices use a Segmented control. Quality and resolution use a Stepper, volume uses a Slider, and on or off uses a Switch.
- **Immediate**: changes apply at once, so the player sees the result. Offer Reset to defaults at the bottom as a quiet button.
- **Controller**: direction keys move through groups and rows. Left and right change a Slider or a Stepper.
- **Keyboard**: Tab moves between rows, and arrow keys change values.
- **Restart needed**: if a setting needs a restart, say so before the player leaves. Keep the screen readable at 320 px and at 200% text size.
- **Sound first**: subtitles and volume belong in their own group near the top, not buried under graphics.
