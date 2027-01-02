# The Stretch look for Hyprland, Sway, Niri and bars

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
These set window borders, gaps, corners, motion and bars. App interiors follow GTK and Qt settings. Sway has no window animations or rounded corners.

## Parts

| Part | Files |
|---|---|
| Hyprland | `~/.config/hypr/hyprland.lua` (0.55 and later), older `hyprland.conf` |
| Sway | `~/.config/sway/config` |
| Niri | `~/.config/niri/config.kdl` |
| Waybar | `~/.config/waybar/` config and `style.css` |
| Launcher, notifications, lock | Their own folders in `~/.config/`. Ask which I use |

Match syntax to the installed version's wiki. Never copy old config blindly.

## Spring
Hyprland: if the wiki for my version has spring curves, use mass 1, stiffness 574 and damping 27. If not, use a bezier curve with a small overshoot.

Niri, inside an animation such as `window-movement`. Check the values against the wiki for my version:
```kdl
spring damping-ratio=0.56 stiffness=574 epsilon=0.0001
```

## Order
1. Copy the config folders.
2. Colours and borders. `accent` only on the focused window.
3. Gaps 8 or 12 px, corners 26 px where supported, no shadow or blur.
4. Motion. Keep it off if I turned it off.
5. Bar: height 52 px, pill highlight, Google Sans Flex.
6. Reload and test every keybind I use. Keep a terminal open and know how to reach a TTY.

## Mapping
Panel `bg`, modules `raise`, `text`. Waybar uses GTK CSS, so use `cubic-bezier(.22,1,.36,1)`.

## Undo
Restore the copied folders and reload.
