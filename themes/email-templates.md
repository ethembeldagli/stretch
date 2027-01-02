# Email templates

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
Colours, spacing, type and corners in the body of the message. Mail apps differ a lot. Many ignore web fonts and CSS motion, and some recolour dark mode themselves.

## Colours
| Role | Name here |
|---|---|
| bg | outer table background |
| raise | content card |
| well | quoted or code block |
| line | divider |
| text | body text |
| soft | small print |
| accent | rule or highlight |
| accent-small | button background |
| bad | warning text |

## Where it goes
In the template file or my mail tool's editor. Use tables for layout and inline styles. Make the light values the default and add dark ones in a `prefers-color-scheme` block. Use a system font fallback. The button is a padded link, `on-accent` on accent-small, at least 44px tall. Links use #2453dc in light and #7c9dff in dark. One column, 320px must work.

## Width, spring and pill
Leave all three out. Emphasis comes from weight and size.

## Check
Send a test only when I say so, and only to my own address. Check with images off and in dark mode.

## Undo
Put back the saved template.
