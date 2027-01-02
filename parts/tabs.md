# Tabs

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a screen has two to five sections of the same kind, such as Overview, Activity and Settings, and they fit on one line.
- **Don't use when**: the sections are steps in order (use a stepper), or the choice sets a value (use a segmented control).
- **Size and colour**: fully round, 52 px tall, in a well. The chosen tab is line. Unchosen text is soft.
- **States**: hover uses raise-hi. One moving pill marks the chosen tab. Focus is a 3 px outline. Pressed scales to 0.965. Loading shows a placeholder in the panel.
- **Motion**: the pill slides to the next tab with the spring. The panel slides in the direction of the change.
- **Keyboard and screen reader**: left and right arrows move between tabs, and Tab moves into the panel. Announce the selected tab.
- **Common mistake**: tabs that run off a phone edge and hide the choice. Use a select when they don't fit.

Exact code: [design/code/tabs.html](../design/code/tabs.html).
