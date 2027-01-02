# Stretch in GTK 4

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For Linux desktop apps, from C, Python, Rust and other languages. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Use libadwaita if the app can depend on it. Put the Stretch colours in your own CSS and load a dark or light set when `Adw.StyleManager` reports a change.
- Ship a `.ttf` of Google Sans Flex and make it known to the app's font map. GTK CSS has `font-weight` and `font-variation-settings`, such as `"wght" 600, "wdth" 100`. If width does not change on your system, keep weight only.
- Keep slow work off the main loop.

## The spring
libadwaita has a real spring with the same numbers: damping, mass, stiffness.

```python
target = Adw.CallbackAnimationTarget.new(
    lambda x: pill_area.move(pill, x, 0))
anim = Adw.SpringAnimation.new(
    pill_area, old_x, new_x,
    Adw.SpringParams.new_full(27, 1, 574), target)
anim.play()
```
Here `pill_area` is a `Gtk.Fixed` that holds the pill.

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | One widget behind the items, moved as above |
| Gliding when the shape changes | Animate the big blocks in your own layout widget |
| Which layout fits | `Adw.Breakpoint` |
| Pressed | CSS `:active` with `transform: scale(0.965)` |
| Less motion | libadwaita animations follow the system's animation setting. For your own, read `gtk-enable-animations` |
| Focus | CSS `:focus-visible` with a 3 px outline |
| Controller | Not built into GTK. Read it with `libmanette` or SDL and move focus yourself |

## Replacing a GTK 3 design
Port to GTK 4 first, and check that it works. Then change the CSS, then the widgets. Keep the logic and saved settings. Remove old style files so the two never mix.
