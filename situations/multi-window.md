# Multi-window

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when the app runs in several windows at once, such as on a desktop or a tablet in split screen.
- **Each window**: every window has its own layout and must work alone at any size.
- **Resizing**: when a window gets narrower, parts glide to one column with the spring. Nothing is lost.
- **Focus**: one window has focus at a time, and its focus outline must be clear.
- **Shared data**: windows that show the same data update together, without a refresh.
- **Dialogs**: a dialog belongs to its own window, and must not block the others unless a decision is needed now.
- **Keyboard**: shortcuts work in the focused window only, and never close the wrong one.
- **Check it**: open two windows side by side, resize each, and change data in one. Check the other updates.
- **Watch out**: closing one window must never lose unsaved work in another. Ask me before closing anything with changes.
