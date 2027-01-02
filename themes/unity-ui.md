# Unity UI

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

Follow [../uses/game.md](../uses/game.md) for game menus.

## What it can change
UI Toolkit takes a USS theme. uGUI takes colours, sprites and fonts on components and prefabs. IMGUI editor windows are limited.

## Colours
| Role | Name here |
|---|---|
| bg | root `background-color` |
| raise | card |
| well | field background |
| line | border colour |
| text | `color` |
| soft | secondary `color` |
| accent | progress fill |
| accent-small | button background |
| bad | error `color` |

## Where it goes
UI Toolkit: a `stretch.uss` with variables such as `--bg`, and a second file or class for light. uGUI: one ScriptableObject holding the colours, read by the components; don't paint each object by hand. Corners: USS `border-radius`, or a sliced sprite in uGUI. Ask before adding packages.

## Width, spring and pill
Variable font width may not work: check your version, or make font assets from static wide and normal cuts. USS has no custom spring curve, so use `ease-out-back` or sample the PROMPT.md formula in code. Move one highlight element for the pill.

## Check
Play at several aspect ratios, with mouse, keyboard and controller. Check text contrast on the device.

## Undo
Restore the project from your backup copy.
