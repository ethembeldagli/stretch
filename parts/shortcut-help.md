# Shortcut help

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: an app has keyboard shortcuts that people cannot find by guessing, such as an editor or a mail app.
- **Show the list**: a plain page or a panel with a row per shortcut. Key names are text in soft, such as "Ctrl" and "K".
- **Opening it**: one key, such as the question mark, opens the list. Say in the list how to close it.
- **Don't use a dialog** for this list unless it must be answered now. A reference list is not a decision.
- **Keyboard and screen reader**: the list reads as a table of key and action. Escape closes it and returns focus to where it was.
- **Conflicts**: never take over the keys a screen reader or the system uses. Check before you assign a key.
- **Common mistake**: a shortcut that works only with a mouse hover, or a list that is not shown to people who use a screen reader.

Exact code: [design/code/shortcut-help.html](../design/code/shortcut-help.html).
