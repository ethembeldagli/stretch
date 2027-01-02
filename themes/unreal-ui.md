# Unreal Engine UI

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
UMG widgets take colours, brushes and fonts. CommonUI adds shared button and text style assets. The editor's own look is separate; ask before touching it.

## Colours
| Role | Name here |
|---|---|
| bg | background brush |
| raise | card brush |
| well | input brush |
| line | outline colour |
| text | text colour |
| soft | secondary text colour |
| accent | progress fill |
| accent-small | button brush |
| bad | error text colour |

## Where it goes
With CommonUI, make `CommonButtonStyle` and `CommonTextStyle` classes and point widgets at them. Without it, keep colours in one data asset. Enter the hex values in the colour picker's sRGB hex field. Use rounded box brushes for corners, if your version has them. Don't turn on CommonUI without asking.

## Width, spring and pill
Variable width may not work: check your version, or import static wide and normal cuts. Drive the spring from the PROMPT.md formula or a spring interpolation node. Move one highlight widget for the pill.

## Check
Play at several resolutions and on a controller. Check colours in game, not only in the designer.

## Undo
Restore from your backup copy or source control.
