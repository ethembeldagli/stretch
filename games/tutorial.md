# Tutorial

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Purpose**: teach one thing at a time, on the screen where the player needs it, not in a long list at the start.
- **Parts**: a Toast-sized hint with one short line and one Big action to go on. Use a Card for a longer lesson.
- **Skip**: a player can skip any tutorial at once, and find it again in settings.
- **Controller and keyboard**: show the button or key in use, with its name in words beside the icon. Focus goes to the hint's action.
- **Progress**: show the step as words, such as Step 2 of 4. Use a Stepper only for choices.
- **Reduced motion**: arrows and highlights do not move. The hint appears at once.
- **Watch out**: a hint must not cover the thing it teaches. Let the player go on without waiting for a timer.
