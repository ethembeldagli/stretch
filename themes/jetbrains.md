# JetBrains IDEs

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
A UI theme (`*.theme.json`) colours the interface. An editor colour scheme colours code. A UI theme is a plugin, so ask me before you build or install one. Syntax needs more colours than one accent. Use quiet tints, each at least 4.5:1 on bg. Comments use soft. Keep the accent for the cursor and selection.

## Colours
| Role | Name here |
|---|---|
| bg | `Panel.background` |
| raise | `Popup.background` |
| well | `TextField.background` |
| line | `Separator.separatorColor` |
| text | `Label.foreground` |
| soft | `Label.infoForeground` |
| accent | `Component.focusColor` |
| accent-small | `Button.default.startBackground`, `Button.default.endBackground` |
| bad | `Label.errorForeground` |

## Where it goes
In `theme.json`, set `name`, `dark`, `colors` (name your Stretch colours there), `ui` and `editorScheme`. Make one file for dark and one for light. Check key names against your version. Without a plugin, copy a scheme in Settings, Editor, Color Scheme, and edit the copy. Default button text is `on-accent`. Gradient keys get the same colour at both ends.

## Width, spring and pill
The IDE has no width axis, spring or sliding pill. Leave its motion as it is and keep my code font.

## Check
Open a file, Settings, a dialog, a list and an error. Try dark and light.

## Undo
Pick the old theme and scheme in Settings, then disable the plugin.
