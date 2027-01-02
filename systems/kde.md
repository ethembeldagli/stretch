# The Stretch look for KDE Plasma 6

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
Colours, shapes, fonts and panels can change. Spring curves are mostly fixed in code. Flatpak and GTK apps, and apps with their own look, may follow only partly.

## Parts
`~/.local/share` is written as `S`.

| Part | Where |
|---|---|
| Global theme | `S/plasma/look-and-feel/` |
| Colour scheme | `S/color-schemes/`, apply with `plasma-apply-colorscheme` |
| Plasma style | `S/plasma/desktoptheme/` |
| Window decoration | `S/aurorae/themes/` |
| Application style | Kvantum, `~/.config/Kvantum/` |
| Fonts | `S/fonts/`, set in System Settings |
| Icons, cursors | `S/icons/` |
| Sounds | `S/sounds/` |
| Panels | Edit mode. Layout in `~/.config/plasma-org.kde.plasma.desktop-appletsrc` |
| Effects, speed | System Settings. `AnimationDurationFactor` in `~/.config/kdeglobals` |
| Login screen | Plasma Login Manager (6.6 and later) is Breeze only: set wallpaper. SDDM: see [linux-boot-login.md](linux-boot-login.md) |
| GTK apps | System Settings, Application Style, GTK |

## Order
1. Copy `~/.config/kdeglobals`, `kwinrc`, `plasmarc`, the panel file and any theme folders.
2. Colours, fonts, icons and cursors.
3. Plasma style, decoration, application style.
4. Panels, effects, sounds, login.
5. Log out and in, then check a Qt, a GTK and a Flatpak app.

## Mapping
Accent `accent`. Corners 26 px windows and popups, 18 px controls, where the theme allows. Panel 52 px. Font Google Sans Flex. No blur, shadows or gradients. Speed near 500 ms feel; the spring itself needs a custom KWin effect.

## Undo
Apply Breeze, restore the copied files, log in again.
