# The Stretch look for car and TV systems

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md), [uses/tv.md](../uses/tv.md) and [uses/kiosk.md](../uses/kiosk.md).

## Rules
- First find the exact version. Show me a plan and ask before you change anything.
- Back up the exact files or settings, and write down how to go back.
- Change one thing at a time and check it.
- Use my own settings and files. Never use root where a user setting works.
- Keep text readable, and keyboard and accessibility working.
- Ask before downloading a theme or module, and never use unknown sources.
- Never disable security.

Never work on a car screen while driving. Do not flash car or TV firmware. Keep reverse camera, warnings and climate controls untouched.

## What can change

| System | Possible | Not possible |
|---|---|---|
| Android TV, Google TV | A third-party launcher, wallpaper, our own apps | System menus and other apps. Some devices block replacing the home screen |
| Aftermarket Android head unit | Launcher, wallpaper, icons, widgets | Factory car functions and hidden firmware parts |
| Car maker's Android Automotive | Our own apps, settings the car offers | System look. Overlays are for the car maker |
| Android Auto, CarPlay | Settings offered, such as wallpaper and dark mode | Layout, fonts, motion |

## Parts
- TV home app: our own (Compose for TV) or a known one I approve, such as Projectivy. Keep the stock launcher installed and enabled.
- Settings usually live under Apps, default apps, or inside the launcher. Updates may reset them.
- Head unit: note model and Android version. See [android-launcher.md](android-launcher.md).

## Order
1. Photograph current settings.
2. Wallpaper, then launcher rows, then widgets.
3. Test by remote or knobs only, from the sofa or driver seat while parked.

## Mapping
Everything 25% larger or more. Dark by default, with high contrast. `accent` on one thing; the focus outline in the text colour. Corners 26 and 18 dp. Spring (0.56, 574) for focus movement. Car screens: few words, little motion.

## Undo
Choose the old launcher and wallpaper, uninstall ours.
