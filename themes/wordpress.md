# WordPress

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
A block theme can take all colours, fonts, spacing and corners from `theme.json` and the Site Editor. A classic theme only offers what it offers, plus Additional CSS. The admin screens stay as they are.

## Colours
| Role | Name here |
|---|---|
| bg | palette slug `base` |
| raise | `raise` |
| well | `well` |
| line | `line` |
| text | `contrast` |
| soft | `soft` |
| accent | `accent` |
| accent-small | `accent-small` |
| bad | `bad` |

## Where it goes
Check the slugs the theme already uses and keep them. For a block theme, add `styles/stretch.json` in a child theme, with colours in `settings.color.palette` (`slug`, `color`, `name`). Then choose it in Appearance, Editor, Styles. One palette is one mode. For the other mode, add a `prefers-color-scheme` rule that overrides the `--wp--preset--color--` variables. Ask before making a child theme. Add the font in the theme, not from a plugin.

## Width, spring and pill
Add CSS for the spring on buttons and wider text on hover for one heading or link. A sliding pill needs script; leave it out unless I ask.

## Check
View home, a post, a form and search on phone and desktop. Use a preview or staging copy first.

## Undo
Choose the old style variation, or switch back to the old theme.
