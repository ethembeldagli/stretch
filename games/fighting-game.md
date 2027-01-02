# Fighting game

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the two fighters fill the lower screen. Each player's health bar sits at the top on their side, and the round count sits between them.
- **HUD**: health uses accent for the player's own side, with the name in text. The round timer uses fixed-width digits.
- **Controller**: the stick moves, and a button attacks. A Switch sets simple or full controls.
- **Keyboard**: arrow keys move, and the key for each attack is shown in a Small line.
- **Training**: a Dialog explains the input to try. A Switch turns the input display on or off.
- **Settings**: a Stepper sets difficulty, and a Switch turns the input display on or off.
- **Watch out**: never show a move's meaning by colour alone. Move names must be readable at arm's length on a handheld.
