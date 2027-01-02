# Stretch in WPF

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For Windows desktop apps in C#. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Make one resource dictionary for dark and one for light. Use the brushes with `DynamicResource`, and swap the dictionary when the Windows setting changes.
- Style the built-in controls with your own templates, so keyboard use stays.
- WPF has no dependable way to change a variable font's width. Do not fake it by scaling text. Use static `.ttf` files of Google Sans Flex in the weights you need, and show emphasis with weight.

## The spring
WPF has no spring, so make an easing function. Use it with a 500 ms animation.

```csharp
public class StretchSpring : EasingFunctionBase
{
    public StretchSpring() => EasingMode = EasingMode.EaseIn; // use the curve as written

    protected override double EaseInCore(double p)
    {
        if (p >= 1) return 1;
        double t = p * 0.9;
        return 1 - Math.Exp(-7.5 * t) * (Math.Cos(11 * t) + 0.68 * Math.Sin(11 * t));
    }

    protected override Freezable CreateInstanceCore() => new StretchSpring();
}
```

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | One `Border` behind the items, animating a `TranslateTransform` and `Width` |
| Gliding when the shape changes | Note each block's old place, let layout run, then animate a `TranslateTransform` from the difference |
| Less motion | Read `SystemParameters.ClientAreaAnimation` |
| Focus | Your own `FocusVisualStyle`: 3 px in the text colour, 3 px gap |
| Controller | Not built in for desktop apps. Read it through XInput and move focus with `MoveFocus` |

## Replacing an old WPF design
Keep view models and bindings. Change the shared dictionaries first, then templates, then each window. Delete old styles and `DropShadowEffect` as you go.
