# Stretch in iced

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For Rust desktop apps built on state, messages and views. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Make a dark and a light palette from the Stretch colours, and style each widget from them with your own style functions.
- iced 0.14 can report the system theme and its changes. Older versions cannot, so offer a setting.
- Load a `.ttf` of Google Sans Flex through the application's font setting. Set weight on `Font`. I could not confirm that iced can set a variable font's width, so plan to show emphasis with weight.
- Keep slow work in tasks.

## The spring
iced's animation helper uses easing curves. For a true spring, keep position and speed in your state and step them on each frame with mass 1, stiffness 574 and damping 27. Take frames only while something moves, and cap the time step.

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | A canvas or custom widget that draws one pill behind the items |
| Gliding when the shape changes | A custom widget; add it last |
| Which layout fits | The `responsive` widget |
| Pressed | Change colour; scaling needs a custom widget |
| Less motion | Your own setting that jumps to the target |
| Keyboard | Test with no mouse; add key handling where missing |
| Controller | Read it with `gilrs` in a subscription |

## Replacing an old design
Keep the state, messages and logic. Change `view` and the styles only. Remove old style functions as each screen moves. Move mixed logic out first.
