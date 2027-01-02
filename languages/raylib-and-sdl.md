# Stretch in raylib and SDL

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For game menus and apps that draw everything themselves. Read [PROMPT.md](../PROMPT.md) first; it has the design. Read [uses/game.md](../uses/game.md) for menus.

## Start
- You get no controls, focus or screen reader support for free. For an ordinary form-filled app, say so and suggest a toolkit.
- Keep colours in one struct, dark and light. Draw rounded rectangles for surfaces.
- Load a static `.ttf` of Google Sans Flex for each weight: `LoadFontEx` in raylib, SDL_ttf with SDL. Do not count on changing width. Show emphasis with weight. Load the glyphs your languages need.
- Right-to-left and shaped scripts need extra work. Tell me what you support.

## The spring
```c
typedef struct { float x, v; } Spring;

void spring_step(Spring *s, float target, float dt)
{
    if (dt > 0.05f) dt = 0.05f;
    dt /= 4;
    for (int i = 0; i < 4; i++) {
        s->v += (-574.0f * (s->x - target) - 27.0f * s->v) * dt;
        s->x += s->v * dt;
    }
}
```

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | One rectangle on two springs, x and width |
| Gliding when the shape changes | Spring each big block from its old rectangle to the new one |
| Dark and light | SDL3 has `SDL_GetSystemTheme`. In raylib, offer a setting |
| Less motion | Your own setting |
| Keyboard | Keep a focused index; arrows, Enter, Escape |
| Controller | raylib's gamepad functions or SDL's gamepad events. Handle unplugging |
| Focus | Draw the 3 px outline with a 3 px gap |

When nothing moves, wait for events instead of redrawing, unless the game is running behind the menu.

## Replacing an old design
Keep the game logic, saves and key bindings. Put all drawing of parts in a few functions, then move one screen at a time.
