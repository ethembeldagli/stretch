# Stretch in Android XML views

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For existing Android apps built with Views, in Kotlin or Java. Read [PROMPT.md](../PROMPT.md) first; it has the design. For a new app, suggest [compose.md](compose.md).

## Start
- Put colours in `values/colors.xml` for light and `values-night/colors.xml` for dark, and use them through one theme.
- Bundle a `.ttf` of Google Sans Flex in `res/font`. From Android 8.0 (API 26), set `fontVariationSettings`, such as `'wght' 600, 'wdth' 100`. On older versions, show emphasis with weight.
- Use `dp` for sizes and `sp` for text. Presses are at least 48 dp.

## The spring
This uses the AndroidX `dynamicanimation` library. Mass is 1, so damping 27 is a damping ratio of about 0.56.

```kotlin
val move = SpringAnimation(pill, DynamicAnimation.TRANSLATION_X).apply {
    spring = SpringForce().apply {
        stiffness = 574f
        dampingRatio = 0.56f
    }
}
if (ValueAnimator.areAnimatorsEnabled()) move.animateToFinalPosition(targetX)
else pill.translationX = targetX
```
`areAnimatorsEnabled` also needs API 26.

## How to do it here
| Design | Here |
|---|---|
| Sliding pill | One view behind the items, moved as above, its width animated with it |
| Gliding when the shape changes | `TransitionManager.beginDelayedTransition` |
| Which layout fits | Resource folders by available width, such as `layout-w600dp` |
| Keyboard, D-pad, controller | `focusable`, a visible focused state, and test with arrows only |
| Screen readers | `contentDescription` on icon buttons |

## Replacing an old design
Keep activities' logic, IDs that code relies on, and saved data. Change the theme first, then shared styles, then layouts. Remove elevation and ripples that fight the new pressed state, but keep visible press feedback. Keep the back button working as before.
