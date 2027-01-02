# From Bootstrap

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when the app is built with Bootstrap classes, such as `btn`, `card` and `navbar`.
- **Swap**: map each Bootstrap component to its Stretch part, such as `btn` to a button and `card` to a card.
- **Keep the code**: keep the markup that the app's logic uses. Change classes and styles, not the structure the code relies on.
- **Grid**: replace Bootstrap's grid with Stretch spacing and its one, two or three column layouts.
- **Colours**: remove Bootstrap's colour variables and use the Stretch roles.
- **Forms**: Bootstrap form classes become Stretch fields, with the label above and help below.
- **Remove**: delete the Bootstrap styles you replaced, so two designs never mix.
- **Check it**: check each page at 320 px and on a wide screen, and test every form.
- **Watch out**: Bootstrap's modals and dropdowns need keyboard and focus support. Test them after the change.
