# Stretch in Avalonia

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For Windows, Mac and Linux apps in C#. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Put the colours in `ThemeDictionaries` with a `Dark` and a `Light` set, and use them with `DynamicResource`. Leave the requested theme on the default so it follows the system.
- Include a `.ttf` of Google Sans Flex as an asset and set `FontFamily` to it. Set weight with `FontWeight`. I could not confirm that your version can set a variable font's width. Check it; if it can't, show emphasis with weight and never scale text sideways.
- Keep the work in view models.

## The spring
Avalonia has a spring easing with the same three numbers.

```xml
<Border.Transitions>
  <Transitions>
    <DoubleTransition Property="Width" Duration="0:0:0.5">
      <DoubleTransition.Easing>
        <SpringEasing Mass="1" Stiffness="574" Damping="27"/>
      </DoubleTransition.Easing>
    </DoubleTransition>
  </Transitions>
</Border.Transitions>
```

Watch it move once. If the timing looks wrong in your version, write your own easing class from the curve in PROMPT.md.

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | One `Border` behind the items, moved with a `TransformOperationsTransition` on `RenderTransform` |
| Gliding when the shape changes | Animate the difference between old and new place with `RenderTransform` |
| Which layout fits | The window's size, or container queries if your version has them |
| Pressed | A `:pressed` style with `scale(0.965)` |
| Less motion | Your own setting that removes the transitions |
| Focus | A `:focus-visible` style with the 3 px outline |
| Controller | Not built in. Read it with an SDL binding and move focus yourself |

## Replacing an old design
Keep view models. Remove the old theme package or its overrides before you add yours, so two themes never mix. Then restyle controls, then screens. From WPF, move the logic first and rewrite the XAML.
