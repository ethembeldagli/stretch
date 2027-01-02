# Godot UI

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
A Theme resource covers colours, boxes, fonts and sizes for all Control nodes.

## Colours
| Role | Name here |
|---|---|
| bg | root `Panel` StyleBoxFlat `bg_color` |
| raise | `PanelContainer` `bg_color` |
| well | `LineEdit` `bg_color` |
| line | `border_color` |
| text | `font_color` |
| soft | type variation `font_color` |
| accent | `ProgressBar` fill |
| accent-small | `Button` `bg_color` |
| bad | error `font_color` |

## Where it goes
Make `stretch_dark.tres` and `stretch_light.tres`, and set one in Project Settings, GUI, Theme, Custom. Use `StyleBoxFlat` with corner radius 26 for cards and 18 for controls. Style `normal`, `hover`, `pressed`, `disabled` and `focus`. Focus is a 3 px border in the text colour. Switch themes in code to follow the system, if your version reports it.

## Width, spring and pill
A `FontVariation` resource can set `wdth` and `wght` on Google Sans Flex. Tween it for one label at a time. For the spring, try `Tween.TRANS_SPRING` with `EASE_OUT` and compare the overshoot with PROMPT.md. Tween one panel behind the buttons for the pill. Container nodes may fight position tweens, so animate a free child.

## Check
Run at several window sizes with keyboard and controller.

## Undo
Clear the Custom theme setting and restore your backup.
