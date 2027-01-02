# Webflow, Framer and Squarespace

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
Webflow and Framer can take nearly all of it. Squarespace takes colours, fonts and some CSS.

## Colours
| Role | Name here |
|---|---|
| bg | page background |
| raise | card |
| well | input fill |
| line | border |
| text | heading and paragraph |
| soft | secondary text |
| accent | progress, focus |
| accent-small | button fill |
| bad | error text |

## Where it goes
- Webflow: make a variable collection named after these roles, with a dark and a light mode. Following the system setting needs a little custom code, so check with me.
- Framer: make colour styles, each with a light and a dark value. Add text styles for the type table.
- Squarespace: edit the palette and colour themes in Site styles. It has five palette colours, so pick bg, raise, text, soft and accent. Put the rest in the Custom CSS panel.

Work on a copy where the platform allows. Button text is `on-accent`. Do not publish without asking.

## Width, spring and pill
Webflow and Framer have their own animation tools: use a spring with one small overshoot, and a shared moving highlight if the tool can. In Squarespace, keep to CSS and drop the pill.

## Check
Preview on phone and desktop, in both modes, with keyboard only.

## Undo
Restore a backup or version, and remove the new CSS.
