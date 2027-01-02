# Stretch in WinUI 3

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For native Windows apps in C# or C++. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Put the colours in one resource dictionary with a theme dictionary for each theme, and use them with `{ThemeResource}`. Replace the system accent with the Stretch accent.
- Ship a `.ttf` of Google Sans Flex in the project. Set weight with `FontWeight`. Test whether `FontStretch` changes the width in your version. If it does not, keep one width and show emphasis with weight.
- Keep the work in view models. Run anything slow off the interface thread.

```xml
<ResourceDictionary.ThemeDictionaries>
  <ResourceDictionary x:Key="Default">
    <SolidColorBrush x:Key="StBg" Color="#111214"/>
    <SolidColorBrush x:Key="StText" Color="#f5f6f7"/>
  </ResourceDictionary>
  <ResourceDictionary x:Key="Light">
    <SolidColorBrush x:Key="StBg" Color="#f3f4f6"/>
    <SolidColorBrush x:Key="StText" Color="#111214"/>
  </ResourceDictionary>
</ResourceDictionary.ThemeDictionaries>
```

## How to do it here
| Design | Here |
|---|---|
| Spring | A composition spring, such as `SpringVector3NaturalMotionAnimation`, with `DampingRatio` 0.56. Tune `Period` until it settles in about 500 ms |
| Sliding pill, row highlight | One shape behind the items whose `Offset` uses that spring |
| Gliding when the shape changes | Composition implicit animations on the `Offset` of the big blocks |
| Which layout fits | `VisualStateManager` with `AdaptiveTrigger`, or the window's size |
| Less motion | Check `UISettings.AnimationsEnabled` |
| Keyboard and controller | Keep the built-in controls and their focus. Set `XYFocusKeyboardNavigation` for arrows, and test a real controller |

## Replacing a UWP, Windows Forms or WPF design
Keep the logic and the data. Move logic out of code-behind first. Rebuild one window at a time and compare it with the old one. Turn off the old styles and default effects you replace, such as shadows and acrylic.
