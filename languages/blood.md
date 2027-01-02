# Stretch in Blood

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

[Blood](https://github.com/anomalyco/blood) is a young language from Anomaly, the makers of OpenCode, built for writing code with AI. Read [PROMPT.md](../PROMPT.md) first; it has the design. This page was written for Blood 0.0.30.

**Blood changes almost daily.** Before you write code, check the installed version and run `blood guide ui` and `blood guide upgrading`. If they differ from this page, they win. Run `blood check` after every step.

## Where it runs
| Target | Package | State in 0.0.30 |
|---|---|---|
| macOS on Apple chips, Linux | `ui` | Works. Linux needs Clang 19, Vulkan and `wgpu-native` 29, and has no screen reader support yet |
| Windows | `ui` | Experimental |
| Web | `ui.web` | Through WebAssembly |
| Android, iPhone | `ui.android`, `ui.ios.Surface` | There, with host code to set up |
| Terminal | `tui` | Works. Use the colours and the layout; text can't change width |

Tell me about these limits before I choose Blood for something many people will use.

## Start
- Add `ui` and `motion` to `package.blood`. `ui` needs `allow_ffi: true` and its relayout callback.
- Put the Stretch colours and sizes in one file. Use `ui.Theme` only to learn whether it is dark or light.
- Prefer `ui.kit` controls for behaviour, and restyle them where they allow it. Otherwise build the part from `v.row`, `v.on_click` and a `ui.Style`.

```blood
// the one spring, as the other languages have it
pub const STRETCH: motion.Spring = motion.Spring { duration: 0.262, bounce: 0.437 }

// inside draw: a main button that gives a little when pressed
let main = v.style(ui.Style {
    pad: ui.Insets.xy(22.0, 14.0)
    radius: 18.0
    bg: .Some(accent_small)
    hover_bg: .Some(accent_small_hover)
    scale: if s.pressed { 0.965 } else { 1.0 }
    transition: .Curve(STRETCH)
})
v.row("save", ui.Box { w: .Hug, align: .Center, style: main }) { mut v =>
    v.on_click(.Save)
    v.label("Save changes")
}
```

## How to do it here
| Design | Here |
|---|---|
| Spring | `transition: .Curve(STRETCH)` on a style, or `v.spring(name, target, token)` for a number |
| Things that appear | `fade_enter` and `fade_exit` |
| Sliding pill, row highlight | One `v.rect` in a `v.stack`, its place and width from `v.spring` |
| Gliding when the shape changes | `animate: true` with keys that stay the same, and `v.spring_size()` for width and height |
| Which layout fits | `v.vp()` for the size. `v.width()` rebuilds the whole frame on every resize |
| Font width | If fonts can't change width in your version, show emphasis with weight |
| Less motion | `w.prefer(.Reduced)` |
| Keyboard | `v.key` for shortcuts, `cmds.focus` to move, and a visible focus ring |
| Long lists | `v.list`, and `v.col_rev` for parts that rarely change |

Test without a window: `ui.Scene.open` with `ui.FakeShell` runs the same `draw` and `on`, at any size. Test 198 by 242, 390 by 844, 1280 by 720 and 3440 by 1440.

## Replacing a design
Keep the state, the messages and `on` as they are. Only `draw` changes.
