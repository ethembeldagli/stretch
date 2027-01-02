# Stretch in Tkinter

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For small Python desktop tools. Read [PROMPT.md](../PROMPT.md) first; it has the design. For a new, larger app, suggest [qt.md](qt.md).

## Start
- Keep colours in one dictionary for dark and one for light. Tkinter does not follow the system theme by itself, so offer a setting.
- Rounded corners are not built in. Draw cards, buttons and the pill on a `Canvas`, or keep corners square and say so.
- Tkinter cannot load a font file or change a font's width on its own. Use Google Sans Flex if it is installed, else the system font, and show emphasis with bold.
- Never block the main loop. Run slow work in a thread, and update widgets from the main thread with `after`.

## The spring
```python
import math, time

def spring(widget, start, end, apply):
    began = time.monotonic()
    def step():
        p = min((time.monotonic() - began) / 0.5, 1)
        t = p * 0.9
        s = 1 if p == 1 else 1 - math.exp(-7.5 * t) * (math.cos(11 * t) + 0.68 * math.sin(11 * t))
        apply(start + (end - start) * s)
        if p < 1:
            widget.after(16, step)
    step()
```
Cancel the old run before you start a new one on the same part.

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | One canvas shape behind the items, moved with `coords` |
| Gliding when the shape changes | Place big blocks with `place`, and animate on `<Configure>` only after resizing pauses |
| Less motion | Your own setting that jumps to the end |
| Keyboard | Canvas parts need `takefocus`, key bindings and a drawn focus outline |
| Controller | Not built in. Poll a gamepad library only while one is connected |

## Replacing an old design
Keep the functions behind the buttons. Move them out of the window code first. Restyle with one `ttk.Style`, then replace widgets one window at a time.
