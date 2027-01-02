# Stretch in Textual

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For Python apps in a terminal. Read [PROMPT.md](../PROMPT.md) first; it has the design. A terminal draws in cells, so keep the colours, parts and behaviour, and drop the pixel sizes.

## Start
- Register a dark and a light theme, and use theme variables in your CSS, never raw colours.
- The terminal owns the font. Google Sans Flex, font width and type sizes do not apply. Show emphasis with bold, and headings with space.
- Offer a theme setting; a terminal may not tell you if it is dark or light.
- Run slow work in workers.

```python
from textual.theme import Theme

stretch_dark = Theme(
    name="stretch-dark", dark=True,
    background="#111214", surface="#1b1d20",
    foreground="#f5f6f7", primary="#3566f6",
    accent="#3d6fff", error="#ff6b5e",
)
# in on_mount: self.register_theme(stretch_dark); self.theme = "stretch-dark"
```

## How to do it here
| Design | Here |
|---|---|
| Spring | `animate` with an easing that goes past the end a little, such as `out_back`, 0.5 s |
| Sliding pill, row highlight | The built-in `Tabs` underline and list highlight |
| Gliding when the shape changes | Usually skip it. Cells jump; keep focus and scroll place |
| Which layout fits | Handle resize and add a class such as `-wide` |
| Less motion | `TEXTUAL_ANIMATIONS=none`, or the app's `animation_level` |
| Keyboard | `BINDINGS`, shown in a `Footer` |
| Mouse | Works as well, but nothing may need it |
| Controller | Not something a terminal offers. Say so |

## Replacing an old design
Keep the commands, keys people know and saved files. Change the theme first, then the `.tcss`, then widgets. From plain print and input scripts, split the logic out before you build screens. Keep the old command line options working.
