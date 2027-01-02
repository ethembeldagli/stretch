# Stretch in Kotlin Multiplatform

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For apps that share Kotlin between Android, iPhone, desktop and web. Read [PROMPT.md](../PROMPT.md) first; it has the design. With a shared interface in Compose Multiplatform, also read [compose.md](compose.md). With native interfaces, use [compose.md](compose.md) for Android and [swiftui.md](swiftui.md) for Apple.

## Start
- Ask me which parts are shared: only logic, or the interface too.
- Put the colours, sizes and spring in `commonMain`.
- Bundle a `.ttf` of Google Sans Flex with Compose resources. Variation settings for weight and width may behave differently per target. Test each; where width can't change, show emphasis with weight.
- Follow the system theme with `isSystemInDarkTheme()`.

```kotlin
fun <T> stretchSpring() = spring<T>(dampingRatio = 0.56f, stiffness = 574f)

val x by animateDpAsState(targetX, stretchSpring())
```

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | One `Box` behind the items with animated offset and width |
| Gliding when the shape changes | `animateBounds` if your version has it, else animate offsets |
| Which layout fits | `BoxWithConstraints` |
| Less motion | There is no one shared check. Use `expect` and `actual` to read each platform's setting, and snap |
| Keyboard and controller | Test focus on desktop and web, D-pad on Android |
| Platform feel | Keep back gestures, safe areas and text selection as each system does them |

Web and iPhone can differ from Android in scrolling, text input and screen readers. Test on each target you ship, and tell me which you could not test.

## Replacing an old design
Keep shared logic and storage. Change the theme first, then shared parts, then screens. Move native screens one at a time.
