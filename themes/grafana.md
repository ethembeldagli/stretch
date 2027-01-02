# Grafana

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
Grafana has built-in themes and no supported way to add your own. You can pick dark or light and set panel colours. Surfaces stay Grafana's.

## Colours
| Role | Name here |
|---|---|
| bg | built-in only |
| raise | built-in only |
| well | built-in only |
| line | built-in only |
| text | built-in only |
| soft | built-in only |
| accent | series and threshold colour |
| accent-small | chosen series |
| bad | critical threshold colour |

## Where it goes
Set the theme in my profile preferences, or `default_theme` under `[users]` in the server config (`system` follows the computer). On each dashboard, set panel colours in field options, overrides and thresholds: one accent, tints of it, soft and line. Bad always comes with words or a value. If I want full surfaces, offer a browser user style ([any-website.md](any-website.md)) for my eyes only. Do not patch Grafana's files.

## Width, spring and pill
Not available. Leave them out.

## Check
View each dashboard in dark and light, and look at an alert state.

## Undo
Restore the saved dashboard JSON or an earlier dashboard version, and the old config line.
