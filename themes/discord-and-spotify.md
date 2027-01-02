# Discord and Spotify

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

**Stop and tell me first:** client mods can break Discord's and Spotify's terms of service, and my account could be suspended. Updates can also break the app. Do not install or run a mod unless I say yes after reading this. Never give a mod my password or token.

## What it can change
The official apps only offer their own themes. Custom looks need a client mod: Vencord or BetterDiscord for Discord, Spicetify for Spotify.

## Colours
| Role | Name here |
|---|---|
| bg | main background |
| raise | sidebar and cards |
| well | message box and search |
| line | dividers |
| text | main text |
| soft | muted text, Spicetify `subtext` |
| accent | progress and focus |
| accent-small | buttons and selection |
| bad | error text |

## Where it goes
Official first: pick dark, light or a built-in colour option.

If I still want a mod: Spicetify themes go in `~/.config/spicetify/Themes` (`%appdata%\spicetify\Themes` on Windows), with colours in `color.ini`. Read its current key list first. Discord mods load a CSS theme file; read variable names from your version.

## Width, spring and pill
A mod's CSS can add the spring to buttons. Skip the pill.

## Check
Read messages, play a song, try both modes.

## Undo
Use the mod's own restore or uninstall, then reinstall the official app if anything looks wrong.
