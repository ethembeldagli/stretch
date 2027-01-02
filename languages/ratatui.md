# Stretch in Ratatui

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For Rust apps in a terminal. Read [PROMPT.md](../PROMPT.md) first; it has the design. A terminal draws in cells, so keep the colours, parts and behaviour, and drop the pixel sizes.

## Start
- Keep colours in one struct with a dark and a light value. Offer a setting, as the terminal may not say which it is.
- The terminal owns the font. Font width does not apply. Show emphasis with bold.
- Some terminals lack true colour. Offer a fallback to the terminal's own colours.
- Honour `NO_COLOR`, and never let colour be the only sign.

```rust
use ratatui::style::Color;

struct Palette { bg: Color, raise: Color, text: Color, accent: Color }

const DARK: Palette = Palette {
    bg: Color::Rgb(0x11, 0x12, 0x14),
    raise: Color::Rgb(0x1b, 0x1d, 0x20),
    text: Color::Rgb(0xf5, 0xf6, 0xf7),
    accent: Color::Rgb(0x35, 0x66, 0xf6),
};
```

## How to do it here
| Design | Here |
|---|---|
| Spring | Only for a few things: step position with mass 1, stiffness 574, damping 27, and round to cells |
| Sliding pill | A filled background behind the chosen tab |
| Row highlight | `List` or `Table` with a highlight style, plus a marker such as `>` |
| Gliding when the shape changes | Skip it. Recompute `Layout` from the frame's area each draw |
| Less motion | A flag that jumps to the end |
| Keyboard | Everything. Show the keys in a bottom line, and handle key press events only once |
| Controller | Only if the app already reads one with `gilrs` |

Draw only when input arrives or something is still moving. Restore the terminal on exit and on panic.

## Replacing an old design
Keep the state, logic and key bindings people know. Change the draw functions only. Move raw colours into the palette as you go. Test at 80 by 24 and much smaller.
