# Stretch in AppKit

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For existing Mac apps in Swift or Objective-C. Read [PROMPT.md](../PROMPT.md) first; it has the design. For a new app, suggest [swiftui.md](swiftui.md).

## Start
- Make each colour a dynamic `NSColor`, or an asset with a light and dark value. Layer colours do not update by themselves, so set them again when the appearance changes.
- Add a `.ttf` of Google Sans Flex to the app. Set width and weight through the font descriptor's variation attribute. If it does not respond, show emphasis with weight.
- Keep the menu bar, its shortcuts, and standard window behaviour.

## The spring
```swift
let spring = CASpringAnimation(keyPath: "position.x")
spring.mass = 1
spring.stiffness = 574
spring.damping = 27
spring.fromValue = pill.position.x
spring.toValue = targetX
spring.duration = spring.settlingDuration
pill.position.x = targetX
if !NSWorkspace.shared.accessibilityDisplayShouldReduceMotion {
    pill.add(spring, forKey: "move")
}
```
Here `pill` is a `CALayer`. Wrap the position change in a `CATransaction` with actions turned off.

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | One layer behind the items |
| Gliding when the shape changes | Animate frames after a size jump; follow a live window drag directly |
| Which layout fits | The view's width |
| Keyboard | A correct key view loop, and arrows inside groups |
| Focus | Draw the 3 px outline for your own views, around their real shape |
| Controller | The GameController framework, if the app needs it |
| Screen readers | Set accessibility role and label on custom views |

## Replacing an old design
Keep documents, undo, defaults keys and shortcuts. Change shared colours and fonts first, then custom views, then windows. Remove old vibrancy and shadows.
