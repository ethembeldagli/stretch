# Figma variables and components

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
All colours, spacing, corners and type as variables and styles. Prototypes can show motion.

## Colours
| Role | Name here |
|---|---|
| bg | `color/bg` |
| raise | `color/raise` |
| well | `color/well` |
| line | `color/line` |
| text | `color/text` |
| soft | `color/soft` |
| accent | `color/accent` |
| accent-small | `color/accent-small` |
| bad | `color/bad` |

## Where it goes
Make a variable collection with a dark and a light mode. How many modes you get depends on my plan; if only one, make two collections. Add number variables for spacing and corners. Add `on-accent`. Make text styles from the type table. Build components with variants for each state: button, segmented control, row, field, switch. Use auto layout. Work on a new page or a copy, and don't detach my components.

## Width, spring and pill
Set Google Sans Flex width in text styles if your version shows the axis. In prototypes use a custom spring with one small overshoot and smart animate for the pill.

## Check
Switch modes on a whole frame. Nothing should keep a raw colour.

## Undo
Use version history to restore.
