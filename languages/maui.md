# Stretch in .NET MAUI

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For Android, iPhone, Mac and Windows apps in C#. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Put the colours in one resource dictionary and use `AppThemeBinding` for the dark and light value of each, so the app follows the system.
- Register a `.ttf` of Google Sans Flex with `AddFont`. Built-in labels cannot set the width of a variable font. Use static files for the weights you need and show emphasis with weight. Community plugins add variable axes; ask me before adding one.
- Native controls keep platform looks. Remove underlines, shadows and default colours on each platform you ship.

## The spring
```csharp
public static readonly Easing StretchSpring = new Easing(p =>
{
    if (p >= 1) return 1;
    double t = p * 0.9;
    return 1 - Math.Exp(-7.5 * t) * (Math.Cos(11 * t) + 0.68 * Math.Sin(11 * t));
});

// await pill.TranslateTo(x, 0, 500, StretchSpring);
```
Newer versions call this method `TranslateToAsync`.

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | One `Border` behind the items, moved with the spring |
| Gliding when the shape changes | Note the old bounds, change the layout, then animate `TranslationX` and `TranslationY` back to 0 |
| Pressed | Scale to 0.965, then back with the spring |
| Less motion | MAUI has no single check. Read each platform's setting, and offer your own |
| Keyboard and controller | Support differs by platform. Test Tab, Enter and Escape on each desktop target, and see [controls.md](../controls.md) |

## Replacing a Xamarin.Forms or older MAUI design
Keep view models and services. Replace shared styles first. Delete the old renderers and styles you no longer use. Move one page at a time.
