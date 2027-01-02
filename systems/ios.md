# The Stretch look for iPhone and iPad

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md). No jailbreak.

## Rules
- First find the exact version. Show me a plan and ask before you change anything.
- Back up the exact files or settings, and write down how to go back.
- Change one thing at a time and check it.
- Use my own settings and files. Never use root where a user setting works.
- Keep text readable, and keyboard and accessibility working.
- Ask before downloading a theme or module, and never use unknown sources.
- Never disable security.

## What is impossible
System font, system animations, Settings, Messages and other apps, notification design, the keyboard in password fields, replacing the Home Screen app.

## Parts

| Part | Use |
|---|---|
| Wallpaper | Plain `bg` image, set in Settings, Wallpaper |
| Icons and widgets | Edit the Home Screen, Customize: Dark, Clear or Tinted. Tint toward `accent`. It applies to all icons |
| Own icons | Shortcuts: an "Open App" shortcut added to the Home Screen with my image. It is a shortcut, not the app, and shows no badges |
| Widgets | Our own with WidgetKit and SwiftUI, or an app I approve |
| Lock screen | Clock colour and widgets |
| Control Center | Rearrange, resize and add controls (iOS 18 and later). The design stays Apple's |
| Liquid Glass | Settings, Appearance has a slider on iOS 27. Check your version |
| Keyboard | A keyboard extension. Apps can refuse it. Full Access only if truly needed |

Files live in Photos, the Shortcuts app and our Xcode project. Building our own apps needs a Mac.

## Order
1. Screenshot every Home Screen page and the lock screen.
2. Wallpaper, icon tint, widgets, Control Center.
3. Custom shortcut icons last. Keep the real apps in the App Library.

## Mapping
Corners 26 pt on widget content. System icon and widget shapes stay. One accent. Spring only in our apps: `.spring(response: 0.26, dampingFraction: 0.56)`. Widgets allow little motion.

## Undo
Choose the old wallpaper and Default icons, delete the shortcuts and widgets, turn off the keyboard.
