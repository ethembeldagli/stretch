# Stretch in Java Swing

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For existing Java desktop apps. Read [PROMPT.md](../PROMPT.md) first; it has the design. For a new app, suggest [javafx.md](javafx.md).

## Start
- Put the colours in one class, dark and light, and set them in `UIManager` before windows are made. After a switch, update open windows with `SwingUtilities.updateComponentTreeUI`.
- A look and feel library such as FlatLaf can carry much of this. Ask me before adding it.
- Load a `.ttf` of Google Sans Flex with `Font.createFont`. Swing has no dependable control of variable font width or weight, so use static files and show emphasis with weight.
- Do all interface work on the event thread, and slow work in a `SwingWorker`.

## The spring
```java
static double spring(double p) {   // p goes from 0 to 1 over 500 ms
    if (p >= 1) return 1;
    double t = p * 0.9;
    return 1 - Math.exp(-7.5 * t) * (Math.cos(11 * t) + 0.68 * Math.sin(11 * t));
}
```
Drive it from a `javax.swing.Timer` that you stop when it arrives. Use `System.nanoTime` for the time.

## How to do it here
| Design | Here |
|---|---|
| Rounded parts | Paint them in `paintComponent` with antialiasing on |
| Sliding pill, row highlight | One shape painted behind the items |
| Gliding when the shape changes | Animate `setBounds` only in your own layout, after resizing pauses |
| Dark and light | No portable system check. Offer a setting |
| Less motion | Your own setting |
| Keyboard | Input and action maps, and a painted 3 px focus outline |
| Controller | Not built in. Use a controller library only if I want it |

## Replacing an old design
Keep listeners, models and saved files. Move logic out of the window classes first. Set shared defaults, then custom parts, then each window. Remove old hard-coded colours, fonts and fixed sizes.
