# Checkbox

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people pick any number of items from a list, or confirm something that is saved later with a Save button.
- **Don't use when**: the change takes effect at once (use a switch), or only one option can be chosen (use a segmented control).
- **Size and colour**: the label row is at least 44 px, and the label is part of the target. Box corner 13 px. Checked is accent-small with an on-accent tick. Unchecked is well with an edge outline.
- **States**: hover uses raise-hi. Pressed scales to 0.965. Focus is a 3 px outline. A partly chosen group shows a dash. Errors appear below in bad text.
- **Motion**: the tick fades in over 200 ms. Reduced motion changes at once.
- **Keyboard and screen reader**: Space toggles it. Announce the label, the checked state, and mixed for the dash.
- **Common mistake**: a box ticked for the person, especially for consent, marketing or a charge. Let people tick those themselves.

Exact code: [design/code/checkbox.html](../design/code/checkbox.html).
