# Any website you visit

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
With your own CSS you can restyle sites for yourself only. Class names change often, so style variables and tags before classes. Canvas content and some embedded frames can't be reached.

## Colours
| Role | Name here |
|---|---|
| bg | page `background-color` |
| raise | cards and menus |
| well | `input`, `textarea` background |
| line | `border-color` |
| text | `color` |
| soft | secondary text |
| accent | `accent-color`, `caret-color` |
| accent-small | `button` background, `::selection` |
| bad | error text |

## Where it goes
Two ways. Ask me which.
- Stylus: a user style with `@-moz-document domain("example.com") { }`. Stylus is an extension, so ask before installing it.
- Your own extension: a folder with `manifest.json` (manifest version 3) and a `content_scripts` entry with `matches` and `css`. Load it unpacked in developer mode.

Limit each style to the sites I name. Use `@media (prefers-color-scheme: light)` for light. Run no remote code and read no page data.

## Width, spring and pill
CSS can widen a hovered heading if the font has the axis, and add the spring to buttons. Keep the site's own highlight instead of a sliding pill. Honour reduced motion.

## Check
Visit each site, sign-in page included, type in a field and tab through with the keyboard.

## Undo
Switch the style off in Stylus, or remove the extension.
