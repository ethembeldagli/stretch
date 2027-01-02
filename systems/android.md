# The Stretch look for Android

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first.

## Rules
- First find the exact version. Show me a plan and ask before you change anything.
- Back up the exact files or settings, and write down how to go back.
- Change one thing at a time and check it.
- Use my own settings and files. Never use root where a user setting works.
- Keep text readable, and keyboard and accessibility working.
- Ask before downloading a theme or module, and never use unknown sources.
- Never disable security.

## Levels
Ask before going down.

| Level | Can change | Cannot change |
|---|---|---|
| a. No root | Home screen app, icon pack, wallpaper and system colours, keyboard, widgets, lock screen options. Samsung: Good Lock modules (not in all countries) and Galaxy Themes | System fonts on most phones, quick settings shape, system animations |
| b. adb or Shizuku | Settings the shell may write, some overlays | Anything that needs system signing. Motion curves |
| c. Root, modules and overlays | Framework and SystemUI resources: colours, corners, some layouts, fonts | What is fixed in code. Updates can break it |
| d. Own ROM from AOSP or LineageOS | Everything in the source: `frameworks/base/core/res` and `frameworks/base/packages/SystemUI` | Closed vendor apps and Google apps |


## Warn me before c and d
Unlocking the bootloader wipes the phone. It can stop bank and payment apps. On Samsung it permanently trips Knox, and One UI 8 and later reportedly removed unlocking. Some can never be unlocked.

## Adb notes
- First read: `adb shell settings list global` (also `secure`, `system`) and `adb shell cmd overlay list`.
- `window_animation_scale`, `transition_animation_scale` and `animator_duration_scale` change speed only, not the curve.
- Newer versions limit shell overlays. Check your version.

## Order
1. Screenshot and note the current wallpaper, launcher, keyboard and icons.
2. Wallpaper in `bg`, then system colour from `accent`. The shade may shift.
3. [Launcher](android-launcher.md), icons, [keyboard](android-keyboard.md), widgets.

## Mapping
Accent to system colour. Corners 26 dp cards, 18 dp controls. Touch targets 52 dp. Spring: only in apps we make or a ROM (`dampingRatio` 0.56, `stiffness` 574).

## Undo
Restore old apps, wallpaper and settings. Remove modules. For a ROM, flash the stock image for the exact model (wipes again).
