# The Stretch look for Wear OS

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) and [uses/watch.md](../uses/watch.md).

## Rules
- First find the exact version. Show me a plan and ask before you change anything.
- Back up the exact files or settings, and write down how to go back.
- Change one thing at a time and check it.
- Use my own settings and files. Never use root where a user setting works.
- Keep text readable, and keyboard and accessibility working.
- Ask before downloading a theme or module, and never use unknown sources.
- Never disable security.

## Limits
We can make a watch face, tiles, complications and apps. We cannot restyle the system menus, quick settings or other apps.

## Parts

| Part | Use |
|---|---|
| Watch face | Watch Face Format, XML with no code. Older code-based faces can no longer be installed from Google Play |
| Tile | Jetpack ProtoLayout and Tiles |
| Complication | A complication data source in our app |
| App | Compose for Wear OS |
| Maker faces and colours | Settings on the watch or its phone app. Check your version |

Developer options and adb on the watch are only needed to install our own builds. Turn debugging off afterwards.

## Order
1. Note the current face and tile order.
2. Watch face, then complications, then tiles, then the app.
3. Check round and square shapes, ambient mode and large text.

## Mapping
Pure black background. `accent` on one thing. Big time in Google Sans Flex if the font can be bundled, else the system font. Tiles may use the system font. Spring in Compose: `spring(dampingRatio = 0.56f, stiffness = 574f)`. Watch faces and tiles offer limited animation, so keep it still where the spring is not possible. Nothing moves on the always-on screen.

## Undo
Pick the old face, remove our tiles and complications, uninstall, turn off debugging.
