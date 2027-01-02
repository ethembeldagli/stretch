# Gloves and wet hands

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when people use the app in the cold, in a kitchen, on a work site or with gloves on.
- **Target size**: every press target is at least 52 px, and the big action is 88 px. Gloves and wet fingers miss small targets.
- **Spacing**: leave at least 12 px between neighbouring buttons, so one press does not hit two.
- **Input**: avoid fine drag handles and tiny sliders. Use a stepper or a segmented control that a gloved finger can tap.
- **Feedback**: show the result at once, with the press scale of 0.965, so people know the tap worked.
- **Wet screens**: a wet screen can send false touches. Confirm a destructive action with a dialog, and use `bad` with words.
- **Check it**: test with gloves on and with wet hands, and count the missed taps.
- **Watch out**: never close a dialog on a short timer. Give people time to answer.
