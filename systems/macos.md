# The Stretch look for macOS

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
No system-wide theme, system font or animation change. Never turn off System Integrity Protection or Gatekeeper.

## Parts

| Part | Use |
|---|---|
| Dark or light | System Settings, Appearance |
| Accent and highlight | Appearance. Fixed choices; Blue is closest |
| Icon, widget and folder style | Appearance, macOS 26 and later |
| Liquid Glass | Appearance slider on macOS 27. Accessibility has Reduce Transparency |
| Wallpaper | A plain image in `bg` |
| Dock | Desktop & Dock settings |
| One app or folder icon | Get Info, paste an image onto the icon. Updates may reset it |
| Widgets | Our own with WidgetKit |
| Terminal, editors | Their own theme or profile files |
| Launcher, menu bar tools | Third party. Ask first |

## Order
1. Screenshot Appearance and Dock settings. Keep original icons.
2. Appearance, wallpaper, Dock.
3. Terminal and editor themes with Google Sans Flex where it fits.
4. Widgets and icons last.
5. Check VoiceOver, keyboard navigation and contrast.

## Mapping
Exact `accent` only in our apps and editor themes. Corners 26 pt cards, 18 pt controls in what we build. Spring: `.spring(response: 0.26, dampingFraction: 0.56)`.

## Undo
Restore the noted settings. In Get Info, select the icon and press Delete. Remove added widgets and apps.
