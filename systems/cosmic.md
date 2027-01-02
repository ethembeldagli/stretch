# The Stretch look for COSMIC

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
COSMIC themes set colours, roundness and spacing. Animation curves and most layouts are fixed. GTK and other non-COSMIC apps may follow only partly.

## Parts

| Part | Use |
|---|---|
| Theme | Settings, Desktop, Appearance. Dark and light are separate |
| Import and export | Same page. Export the current theme first |
| Settings files | `~/.config/cosmic/`. Change through Settings when possible |
| Accent and background colours | The appearance page |
| Fonts | `~/.local/share/fonts/`, then pick in Settings |
| Icons, cursor | `~/.local/share/icons/`, pick in Settings. Check your version |
| Panel and dock | Settings, Desktop, Panel and Dock |
| Wallpaper | Settings, Desktop, Wallpaper |
| Login screen | Check your version |

Do not write theme files by guessing the format. Export one and edit the copy.

## Order
1. Export both themes and copy `~/.config/cosmic/`.
2. Dark theme colours, then light.
3. Roundness, spacing, fonts, icons.
4. Panel, dock, wallpaper.
5. Check a COSMIC app, a GTK app and keyboard focus.

## Mapping
Background `bg`, containers `raise`, accent `accent`. Roundest corner choice. Comfortable spacing, panel large enough for 44 px targets. No frosted effects if your version has them. The spring cannot be set.

## Undo
Import the exported themes, or restore the copied folder and log in again.
