# The Stretch look for GNOME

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
GNOME apps (libadwaita) are not meant to be themed. CSS overrides can break after updates. Shell animation curves cannot be set with a theme.

## Parts

| Part | Use |
|---|---|
| Dark or light | `org.gnome.desktop.interface color-scheme` |
| Accent | Same schema, `accent-color` (GNOME 47 and later). Fixed choices: `blue` is closest |
| Exact accent | `--accent-bg-color` in `~/.config/gtk-4.0/gtk.css`. This overrides the accent setting |
| GTK 3 apps | `~/.config/gtk-3.0/gtk.css` |
| Fonts | Font in `~/.local/share/fonts/`, then `font-name` |
| Icons, cursor | `~/.local/share/icons/`, keys `icon-theme`, `cursor-theme` |
| Top bar and overview | User Themes extension and `~/.local/share/themes/NAME/gnome-shell/gnome-shell.css` |
| Dock and panels | Extensions. Check they support your version |
| Wallpaper | Settings, Appearance |
| Login screen | See [linux-boot-login.md](linux-boot-login.md) |

Read current values with `gsettings get` and save them first.

## Order
1. Save settings and CSS files.
2. Colour scheme, accent, wallpaper.
3. Font and icons.
4. App CSS, then the shell theme. Keep each file small.
5. Check high contrast, large text and keyboard focus.

## Mapping
`accent-small` behind text. Colours from PROMPT.md into libadwaita variables. Corners 26 px cards, 18 px controls. Where GTK CSS rejects `linear()`, use `cubic-bezier(.22,1,.36,1)`. No shadows or gradients.

## Undo
`gsettings reset` the changed keys or set the saved values. Restore the CSS files, turn off User Themes, log in again.
