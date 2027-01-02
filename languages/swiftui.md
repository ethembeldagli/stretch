# Stretch in SwiftUI

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For iPhone, iPad, Mac, Apple Watch, Apple TV and Vision Pro. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Add Google Sans Flex as a `.ttf` from Google Fonts, or use the system font, which also has widths: `.fontWidth(.expanded)`. The web font file in this project won't work here.
- Put the colours in the asset catalogue with a dark and a light version, or in one `Stretch` enum. Never write a raw colour in a view.
- Use real `Button`, `Toggle`, `Slider`, `TextField` and `Picker`, and change how they look with styles such as `ButtonStyle` and `ToggleStyle`. That keeps VoiceOver, keyboard and Dynamic Type working.

```swift
extension Animation {
    static let stretch = Animation.spring(response: 0.26, dampingFraction: 0.56)   // the one spring
    static let appear = Animation.timingCurve(0.22, 1, 0.36, 1, duration: 0.6)
}

struct StretchButton: ButtonStyle {
    @Environment(\.accessibilityReduceMotion) private var calm
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .fontWeight(.semibold)
            .padding(.horizontal, 22).frame(minHeight: 52)
            .foregroundStyle(.white)
            .background(Color("accentSmall"), in: .rect(cornerRadius: 18))
            .scaleEffect(configuration.isPressed && !calm ? 0.965 : 1)
            .animation(calm ? nil : .stretch, value: configuration.isPressed)
    }
}
```

## How to do it here
| Design | Here |
|---|---|
| Font width that moves | A view modifier with `animatableData` that builds the font from its `wdth` and `wght` axes. With the system font, switch width without the animation |
| Sliding pill, row highlight | One shape with `matchedGeometryEffect`, moved inside `withAnimation(.stretch)` |
| Gliding when the shape changes | `AnyLayout` to swap `HStackLayout` and `VStackLayout`, with `.animation(.stretch, value:)` on the thing that decides |
| Which layout fits | `ViewThatFits`, size classes, or the container's own size. Not the device name |
| Less motion | `accessibilityReduceMotion` |
| Sizes | `@ScaledMetric` and text styles, so Dynamic Type works |

## Each device
- **iPhone**: main button above the bottom safe area. **iPad and Mac**: `NavigationSplitView` when there is a list and its details, with pointer hover and menu commands.
- **Apple TV**: use the focus system, and widen the label of the focused item. **Watch**: one column, no display type.

## Replacing a UIKit design
Keep the view controllers and models. Move one screen at a time with `UIHostingController`.
