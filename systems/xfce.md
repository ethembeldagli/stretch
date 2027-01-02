# The Stretch look for Xfce, Cinnamon and MATE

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
Colours, corners, panels and fonts can change. The Stretch spring cannot be set. Apps with their own toolkit may not follow.

## Parts

| Part | Xfce | Cinnamon | MATE |
|---|---|---|---|
| Widgets (GTK) | `xfconf-query -c xsettings -p /Net/ThemeName` | `org.cinnamon.desktop.interface gtk-theme` | `org.mate.interface gtk-theme` |
| Window borders | `xfconf-query -c xfwm4 -p /general/theme` | `org.cinnamon.desktop.wm.preferences theme` | `org.mate.Marco.general theme` |
| Panel | Panel settings and GTK CSS | `cinnamon.css` in the theme | GTK CSS |

- Confirm each key exists by reading it before writing.
- Themes: `~/.themes/NAME/` with folders such as `gtk-3.0`, `xfwm4`, `cinnamon`, `metacity-1`.
- Small CSS changes: `~/.config/gtk-3.0/gtk.css`.
- Icons and cursors: `~/.local/share/icons/`. Fonts: `~/.local/share/fonts/`.
- Wallpaper and font choice: the desktop's settings.
- Login screen: see [linux-boot-login.md](linux-boot-login.md).

## Order
1. Record current values and copy theme and CSS folders.
2. Copy an existing theme under a new name. Edit the copy.
3. Colours, fonts, icons, borders, panel.
4. Check dialogs, menus, focus outline and large text.

## Mapping
`accent-small` behind text, panel `bg`, menus `raise`, fields `well`. Corners 26 px windows, 18 px controls where the window manager allows. Panel 52 px. No gradients or shadows. Use `cubic-bezier(.22,1,.36,1)` in CSS.

## Undo
Set the recorded values and restore the copied files.
