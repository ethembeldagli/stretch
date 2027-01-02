# The Stretch look for Steam Deck

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md).

## Rules
- First find the exact version. Show me a plan and ask before you change anything.
- Back up the exact files or settings, and write down how to go back.
- Change one thing at a time and check it.
- Use my own settings and files. Never use root where a user setting works.
- Keep text readable, and keyboard and accessibility working.
- Ask before downloading a theme or module, and never use unknown sources.
- Never disable security.

## Limits
Gaming Mode has no built-in full theming. Games keep their own look. SteamOS updates can break mods. Do not make the system partition writable.

## Parts

| Part | Use |
|---|---|
| Gaming Mode, built in | Keyboard skins, startup movie, library artwork. Check your version |
| Gaming Mode, full look | Decky Loader plus the CSS Loader plugin. Third party, runs with high rights, ask me first |
| Our theme | A folder in `~/homebrew/themes/` with `theme.json` and CSS |
| Desktop Mode | KDE Plasma. Follow [kde.md](kde.md), using files in my home folder. The Plasma version may be older |

## Order
1. Note the SteamOS version and current themes. Copy `~/homebrew/themes/` if present.
2. Desktop Mode first, since it needs no mods.
3. If I agree, get Decky from its official project page.
4. Small CSS: colours, then corners, then motion. Refresh and check after each.
5. Test with controller only, on the handheld screen and docked.

## Mapping
`bg`, cards `raise`, `accent`. Focus must be very clear: 3 px text-colour outline. Text and targets large, as on TV. Corners 26 and 18 px. Spring with CSS `linear()` from PROMPT.md, if it works in your version.

Steam's class names change, so a theme may need fixes after updates.

## Undo
Turn off the theme in CSS Loader, delete our folder, or uninstall Decky. Restore KDE settings in Desktop Mode.
