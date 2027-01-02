# Stretch in Flutter

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

One app for Android, iPhone, Windows, Mac, Linux and the web. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Add Google Sans Flex as a `.ttf` under `fonts:` in `pubspec.yaml`. The web font file in this project won't work here.
- Put the colours in a `ThemeExtension`, with a dark and a light version, and use `ThemeMode.system`.
- Build the parts on top of Flutter's own, such as `FocusableActionDetector`, `Slider` and `TextField`, so keyboard and screen readers keep working. Set `splashFactory: NoSplash.splashFactory`.

```dart
// the one spring
final stretch = SpringDescription(mass: 1, stiffness: 574, damping: 27);

class StretchCurve extends Curve {
  const StretchCurve(); // the same spring for widgets that only take a curve, 500 ms
  @override
  double transformInternal(double t) {
    final x = t * 0.9;
    return 1 - math.exp(-7.5 * x) * (math.cos(11 * x) + 0.68 * math.sin(11 * x));
  }
}

class RowTitle extends StatelessWidget {
  const RowTitle(this.text, {super.key, required this.active});
  final String text;
  final bool active;
  @override
  Widget build(BuildContext context) => TweenAnimationBuilder<double>(
        tween: Tween(end: active ? 116 : 100),
        duration: MediaQuery.disableAnimationsOf(context) ? Duration.zero : const Duration(milliseconds: 500),
        curve: const StretchCurve(),
        builder: (_, width, __) => Text(text, style: TextStyle(
          fontFamily: 'Google Sans Flex', fontSize: 22, letterSpacing: -0.26,
          fontVariations: [FontVariation('wdth', width), const FontVariation('wght', 620)],
        )),
      );
}
```

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | `AnimatedPositioned` in a `Stack`, behind the items |
| Gliding when the shape changes | A `Stack` or `CustomMultiChildLayout` whose children are placed from the size, with `AnimatedPositioned` and a `GlobalKey` on each, so state survives the move |
| Which layout fits | `LayoutBuilder`, from the space there is. Not the platform |
| Less motion | `MediaQuery.disableAnimationsOf(context)` |
| Bigger text | Minimum heights, never fixed ones. Try a text scale of 2 |

Wrap the parts that move in a `RepaintBoundary`. Hover only exists with a mouse, so also show the highlight on focus and press.

## Replacing a design
Change the theme first, then swap the shared widgets one by one and keep their names. Keep the state management as it is.
