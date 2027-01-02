# Home Assistant

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
Colours, card corners and fonts through theme variables. Custom cards may ignore them, and some variable names change between releases.

## Colours
| Role | Name here |
|---|---|
| bg | `primary-background-color` |
| raise | `card-background-color`, `ha-card-background` |
| well | `input-fill-color` |
| line | `divider-color` |
| text | `primary-text-color` |
| soft | `secondary-text-color` |
| accent | `accent-color` |
| accent-small | `primary-color` |
| bad | `error-color` |

## Where it goes
Add a theme under `frontend:`, `themes:` in `configuration.yaml`, or a file pulled in with `!include`. Use `modes:` with `dark:` and `light:`. Put every hex in quotes. Also set `text-primary-color` to `on-accent`. `ha-card-border-radius` takes 26px; check it on your version. Then run the `frontend.reload_themes` action and pick the theme on my profile page.

## Width, spring and pill
Themes can't set width, spring or a sliding pill. Leave them out. Don't add custom cards without asking.

## Check
Open a dashboard, settings and an entity dialog, on desktop and phone, in both modes.

## Undo
Pick the old theme on the profile page, remove the theme from the YAML and reload.
