# Recipes

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For finding a dish, following its steps and buying what it needs.

- **Start with** the recipe name, the time it takes and the number of servings, with a stepper to change the servings.
- **Layout**: ingredients on one side and steps on the other. **Wide**: both at once. **Phone**: ingredients first, then steps one screen at a time.
- **Parts**: rows for ingredients with their amount, a stepper for servings, a segmented control for metric or imperial, and a switch to keep the screen awake.
- **Controls**: Enter or Space ticks an ingredient, and arrow keys move to the next step.
- **Motion**: the step changes with a slide in the direction of the move. Ticked items fade once.
- **Watch out**: when servings change, scale the amounts and say so. Keep the screen awake only while a recipe is open and allow it to sleep after. Name common allergens from the recipe, and never invent a nutrition figure.
