# Drag and drop

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people reorder a list or move an item between groups, such as tasks or files.
- **Don't use when**: a simple menu or a move button does the job.
- **Keyboard first**: every drag needs a keyboard way to do the same. Pick up with Space, move with the arrow keys, drop with Space or Enter, and cancel with Escape.
- **Pointer**: the item follows the pointer directly, even when the drag is slow.
- **Drop target**: the one place it will land gets the single highlight, in line or raise-hi. Never two highlights at once.
- **Motion**: the other items glide out of the way with the spring. The dropped item settles in its new place.
- **Screen reader**: announce the pick up, each move and the final place, such as "Moved to position 3 of 8".
- **Common mistake**: drag as the only way to reorder, or dropping an item into the trash with no way to undo.

Exact code: [design/code/drag-and-drop.html](../design/code/drag-and-drop.html).
