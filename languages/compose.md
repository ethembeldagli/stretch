# Stretch in Jetpack Compose

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For Android, and for Compose Multiplatform on desktop and iPhone. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Add Google Sans Flex as a `.ttf` in `res/font`. The web font file in this project won't work here. Font axes need Android 8 or later.
- Put the colours in a `StretchColors` class and hand them down with a `CompositionLocal`. If the app uses Material 3, map them onto its `ColorScheme` too: `bg` to `background`, `raise` to `surfaceContainer`, `accentSmall` to `primary`, `soft` to `onSurfaceVariant`, `bad` to `error`.
- Turn off dynamic colour. Stretch has one accent.

```kotlin
// the one spring
fun <T> stretch(): SpringSpec<T> = spring(dampingRatio = 0.56f, stiffness = 574f)
val Appear = CubicBezierEasing(0.22f, 1f, 0.36f, 1f) // 600 ms

@Composable
fun StretchButton(text: String, onClick: () -> Unit, modifier: Modifier = Modifier) {
    val source = remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    val scale by animateFloatAsState(if (pressed) 0.965f else 1f, stretch(), label = "press")
    Box(
        modifier
            .graphicsLayer { scaleX = scale; scaleY = scale }
            .clip(RoundedCornerShape(18.dp))
            .background(Stretch.colors.accentSmall)
            .clickable(source, indication = null, role = Role.Button, onClick = onClick)
            .heightIn(min = 52.dp).padding(horizontal = 22.dp),
        contentAlignment = Alignment.Center,
    ) { Text(text, color = Color.White, fontWeight = FontWeight.SemiBold) }
}
```

Add the 3 dp focus outline wherever you remove the ripple.

## How to do it here
| Design | Here |
|---|---|
| Font width | `Font(R.font.google_sans_flex, variationSettings = FontVariation.Settings(FontVariation.width(116f), FontVariation.weight(620)))` |
| Font width that moves | Make about eight steps once, keep them, and switch between them. A new font on every frame is slow |
| Sliding pill, row highlight | One box behind the items, its offset and width animated with `stretch()` |
| Gliding when the shape changes | `LookaheadScope` with `Modifier.animateBounds` |
| Which layout fits | `BoxWithConstraints` or window size classes. Not the device name |
| Less motion | Compose follows the system's animation setting. Also skip the movement when it is off |
| Bigger text | `sp` for text, and `heightIn(min = …)` instead of fixed heights |

Read animated values inside `graphicsLayer { }` or `offset { }`, so only drawing repeats and not the whole screen.

## Replacing an XML or Material design
Keep the view models and navigation. Use `ComposeView` to move one screen at a time.
