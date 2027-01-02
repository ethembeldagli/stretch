# The Stretch look for Windows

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
Windows has no supported way to replace the system font, control shapes or animation curves. Third-party tools that patch the system can break after updates. Ask before using one. Never turn off Defender or signature checks.

## Parts

| Part | Use |
|---|---|
| Dark or light, accent | Settings, Personalization, Colors. Custom `accent` |
| Theme | Save in Personalization, Themes. Files in `%LocalAppData%\Microsoft\Windows\Themes\` |
| Wallpaper, lock screen | Personalization |
| Transparency, animation | Turn transparency off. Animation effects under Accessibility, my choice |
| Cursor, sounds | Accessibility and sound settings |
| Terminal | Colour scheme in Windows Terminal `settings.json` |
| Widgets on desktop | Rainmeter, skins in `Documents\Rainmeter\Skins\` |
| Taskbar and Start shapes | Windhawk styler mods, optional, third party |

## Order
1. Make a restore point. Save the current theme. Export any registry key before editing it.
2. Colours, wallpaper, transparency.
3. Terminal and editor themes.
4. Optional tools, one at a time, with my yes.
5. Check contrast themes, Narrator and keyboard focus still work.

## Mapping
Accent as above. Background `bg`. Corners 26 and 18 px only in our own widgets or a styler that allows it. Spring only in what we build: CSS `linear()` or a spring with damping ratio 0.56.

## Undo
Apply the saved theme, import the registry export, uninstall added tools, or use the restore point.
