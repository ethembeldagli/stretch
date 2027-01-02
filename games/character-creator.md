# Character creator

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the character on the left and the choices on the right. On a phone, the character is small at the top and the choices scroll below.
- **Parts**: each feature is a Row with a Stepper or a Segmented control. The name is a Field with its label above it.
- **Preview**: the character turns with a Slider and updates at once. Keep the preview and the Big action apart.
- **Random**: a quiet button for Randomize, and the player can still change each part after it.
- **Controller**: the stick turns the model, and the shoulder buttons move between groups.
- **Keyboard**: Tab moves between groups, and arrow keys change values.
- **Watch out**: the name field must accept any name the player chooses. Never ask for a real name, address or age. Keep the preview readable at 320 px.
