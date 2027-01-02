# A Stretch home screen app for Android

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) and [languages/compose.md](../languages/compose.md).

## Rules
- First find the exact version. Show me a plan and ask before you change anything.
- Back up the exact files or settings, and write down how to go back.
- Change one thing at a time and check it.
- Use my own settings and files. Never use root where a user setting works.
- Keep text readable, and keyboard and accessibility working.
- Ask before downloading a theme or module, and never use unknown sources.
- Never disable security.

## Limits
A launcher controls the home screen and app list. It cannot restyle notifications, quick settings, the lock screen, recents or other apps. Gesture animations into a third-party launcher may be less smooth than with the built-in one.

## Parts

| Part | Use |
|---|---|
| Home app | An activity with an intent filter: `MAIN`, plus categories `HOME` and `DEFAULT` |
| Becoming default | `RoleManager.ROLE_HOME` on Android 10 and later. I decide |
| App list | `LauncherApps`, including work profiles |
| Widgets | `AppWidgetHost`. Android asks me to allow binding |
| Layout | Big clock as Display, app rows with Title text, search field in a `well` |
| Files | The app project. No system files |

Ask only for permissions a feature needs.

## Order
1. Keep the old launcher installed.
2. App list with search and launching.
3. Home screen, then dock, then widgets.
4. Settings, both themes, large text, TalkBack, landscape, foldables.
5. Set as default only after I try it.

## Mapping
Accent on one thing, such as the focused search field. Rows 88 dp, corners 26 dp. The row title widens on press. Pages and the highlight use `spring(dampingRatio = 0.56f, stiffness = 574f)`. Follow the system animation setting.

## Undo
Settings, apps, default apps, home app: pick the old one. Then uninstall ours.
