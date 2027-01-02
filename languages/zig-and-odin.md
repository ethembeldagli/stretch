# Stretch in Zig and Odin

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For native apps and game menus in these two languages. Read [PROMPT.md](../PROMPT.md) first; it has the design. Neither brings its own interface toolkit here, so ask me what draws the screen: raylib, SDL, Dear ImGui through bindings, or something else. Then also read [raylib-and-sdl.md](raylib-and-sdl.md) or [dear-imgui.md](dear-imgui.md).

## Start
- Check the language and library versions in the project before writing code. Both change.
- Odin ships raylib and SDL bindings in `vendor`. In Zig, use the bindings the project already has; ask before adding one.
- Keep colours in one struct with a dark and a light value.
- Load a static `.ttf` of Google Sans Flex per weight. Width will not move with most drawing libraries, so show emphasis with weight.

## The spring
```odin
Spring :: struct { x, v: f32 }

spring_step :: proc(s: ^Spring, target, dt: f32) {
    h := min(dt, 0.05) / 4
    for _ in 0..<4 {
        s.v += (-574 * (s.x - target) - 27 * s.v) * h
        s.x += s.v * h
    }
}
```
In Zig, use the same four small steps.

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | One rectangle on two springs, x and width |
| Gliding when the shape changes | Spring each big block to its new rectangle |
| Dark and light | From the window library if it reports it, else a setting |
| Less motion | A flag that jumps to the target |
| Keyboard and controller | Keep one focused item, and draw its outline |
| Screen readers | Usually missing when you draw yourself. Tell me |

## Replacing an old design
Keep logic and file formats. Gather raw colours and sizes in one file, then change the drawing functions one screen at a time.
