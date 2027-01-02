# Steps and wizard

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a task has several parts that depend on each other, such as signing up, booking or setup.
- **Don't use when**: the whole task fits on one screen. Use a short form.
- **Progress**: show where people are in words, such as "Step 2 of 4", not only dots.
- **One question per step**: each step has one heading and one main action. Keep the big action at the bottom.
- **Back**: a Back button keeps everything typed. Going back never clears a value.
- **Review**: the last step shows a summary of what will happen, including any price or fee, before the final button.
- **Keyboard and screen reader**: move focus to the new step's heading when the step changes.
- **Common mistake**: a final button that says "Submit" and charges money without a summary first.

Exact code: [design/code/steps-and-wizard.html](../design/code/steps-and-wizard.html).
