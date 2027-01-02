# Stretch in UIKit

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For existing iPhone and iPad apps in Swift or Objective-C. Read [PROMPT.md](../PROMPT.md) first; it has the design. For a new app, suggest [swiftui.md](swiftui.md).

## Start
- Make each colour a dynamic `UIColor`, so dark and light follow the system.
- Add a `.ttf` of Google Sans Flex to the app. Set width and weight through the font descriptor's variation attribute (`kCTFontVariationAttribute`). If the bundled font does not respond, show emphasis with weight.
- Support Dynamic Type with `UIFontMetrics`, and keep safe areas.

## The spring
```swift
let spring = UISpringTimingParameters(mass: 1, stiffness: 574, damping: 27,
                                      initialVelocity: .zero)
// With these parameters the spring decides the duration
let animator = UIViewPropertyAnimator(duration: 0.5, timingParameters: spring)
animator.addAnimations { pill.frame = target }
if UIAccessibility.isReduceMotionEnabled {
    pill.frame = target
} else {
    animator.startAnimation()
}
```

## How to do it here
| Design | Here |
|---|---|
| Sliding pill | One view behind the items, animated as above |
| Segmented control, switch | Keep the system controls where they can take the colours; build the pill yourself only if needed |
| Gliding when the shape changes | Change constraints, then call `layoutIfNeeded` inside the animator |
| Which layout fits | The view's size and size classes, not the device name |
| Keyboard | `keyCommands`, and test with Full Keyboard Access |
| Controller | The GameController framework |
| Screen readers | Accessibility labels and traits on your own parts |

## Replacing an old design
Keep view controllers' logic, navigation, storage and deep links. Put colours and fonts in one place, then shared views, then screens. Move storyboards screen by screen. Delete old appearance settings and shadows.
