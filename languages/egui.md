# Stretch in egui

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For Rust tools and apps drawn every frame, on desktop and web. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Build one dark and one light `Visuals` from the Stretch colours. egui can follow the system theme, so set both.
- Load a `.ttf` of Google Sans Flex with `FontData`. Newer versions can set variation axes through `FontTweak`. If yours can't, ship one static file per weight as its own font family. A moving width may cost a lot; if it does, use weight only.
- Corners, spacing and the 52 px control height belong in `Style`, not in each screen.

## The spring
egui's built-in value animation is not a spring. Step your own each frame.

```rust
fn spring(x: &mut f32, v: &mut f32, target: f32, dt: f32) -> bool {
    let dt = dt.min(0.05) / 4.0;
    for _ in 0..4 {
        *v += (-574.0 * (*x - target) - 27.0 * *v) * dt;
        *x += *v * dt;
    }
    let moving = (*x - target).abs() > 0.1 || v.abs() > 1.0;
    if !moving { *x = target; *v = 0.0; }
    moving
}
```
Call `request_repaint` only while it returns true, so nothing runs at rest.

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | Paint one rounded rectangle behind the items, its x and width on the spring |
| Gliding when the shape changes | Keep each big block's rectangle and spring it to the new one |
| Less motion | Your own setting that jumps to the target |
| Keyboard | Test Tab order, and add arrow handling to your own widgets. Draw the focus outline yourself |
| Controller | Read it with `gilrs` |

## Replacing an old design
Keep your state and logic. Change `Style` first, then shared widgets, then panels. Delete per-widget colour overrides, or they will beat the theme.
