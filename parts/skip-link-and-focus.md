# Skip link and focus

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Skip link**: the first thing people reach with Tab is a link that says "Skip to main content". It jumps past the navigation.
- **Visible focus**: every focused control shows a 3 px outline in the text colour, with a 3 px gap. Never remove it for style.
- **Order**: focus moves in the same order as the screen reads, from top to bottom and left to right.
- **Dialogs**: when a dialog closes, focus returns to the button that opened it. Focus stays inside the dialog while it is open.
- **Changes**: when the size or layout changes, keep the focus on the same item.
- **Reduced motion**: focus moves at once. No sliding to the new place.
- **Screen reader**: use real headings and landmarks, so people can jump between sections.
- **Common mistake**: a skip link that is hidden until a mouse hovers, or a focus outline that is too pale to see on raise.

Exact code: [design/code/skip-link-and-focus.html](../design/code/skip-link-and-focus.html).
