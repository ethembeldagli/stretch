# Stretch in Rust with Slint

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For native Windows, Mac and Linux apps and small devices. Slint also works from C++, JavaScript and Python. Read [PROMPT.md](../PROMPT.md) first; it has the design. Want a web page in a window with Rust behind it? Use [desktop-web.md](desktop-web.md).

## Start
- Put the colours and sizes in one `global`, and the parts in their own `.slint` file.
- Import a `.ttf` of Google Sans Flex. Slint sets weight. If your version can't set the width of a font, show emphasis with weight.
- Keep the work in Rust. The screen gets properties to show and callbacks to call, nothing else.

```slint
export global Stretch {
    in property <bool> dark: true;
    out property <color> bg: dark ? #111214 : #f3f4f6;
    out property <color> raise: dark ? #1b1d20 : #ffffff;
    out property <color> text: dark ? #f5f6f7 : #111214;
    out property <color> accent-small: dark ? #3566f6 : #2f62f5;
}

export component StretchButton inherits Rectangle {
    in property <string> text;
    callback clicked <=> touch.clicked;
    min-height: 52px;
    horizontal-stretch: 0;
    forward-focus: focus;
    accessible-role: button;
    accessible-label: root.text;
    accessible-action-default => { touch.clicked(); }

    focus := FocusScope {
        key-pressed(event) => {
            if (event.text == Key.Return || event.text == " ") { touch.clicked(); return accept; }
            return reject;
        }
    }
    // 3 px outline with a 3 px gap
    Rectangle { x: -6px; y: -6px; width: root.width + 12px; height: root.height + 12px; border-radius: 24px; border-width: focus.has-focus ? 3px : 0px; border-color: Stretch.text; }
    Rectangle {
        property <length> inset: touch.pressed ? 2px : 0px;
        x: inset; y: inset; width: root.width - inset * 2; height: root.height - inset * 2;
        border-radius: 18px;
        background: Stretch.accent-small;
        animate inset { duration: 300ms; easing: cubic-bezier(0.22, 1, 0.36, 1); }
    }
    HorizontalLayout { padding-left: 22px; padding-right: 22px; Text { text: root.text; color: white; font-size: 16px; font-weight: 600; vertical-alignment: center; horizontal-alignment: center; } }
    touch := TouchArea { }
}
```

## How to do it here
| Design | Here |
|---|---|
| Spring | `animate` on the property, 500 ms, `easing: ease-out-back` |
| Sliding pill, row highlight | One `Rectangle` behind the items with `animate x, width` |
| Gliding when the shape changes | Place the big blocks with `x`, `y` and `width` worked out from the window's size, and animate those |
| Which layout fits | A property such as `wide: root.width > 760px` |
| Dark and light | Slint's `Palette.color-scheme` |
| Less motion | Add a setting of your own that makes every duration 0 |

## Replacing a design from another Rust toolkit
Keep the logic crate. If the old screens and the logic are mixed, first move the logic into functions with no interface in them, and test those.
