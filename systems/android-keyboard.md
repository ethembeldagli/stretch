# A Stretch keyboard for Android

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) and [languages/compose.md](../languages/compose.md).

## Rules
- First find the exact version. Show me a plan and ask before you change anything.
- Back up the exact files or settings, and write down how to go back.
- Change one thing at a time and check it.
- Use my own settings and files. Never use root where a user setting works.
- Keep text readable, and keyboard and accessibility working.
- Ask before downloading a theme or module, and never use unknown sources.
- Never disable security.

## Limits
A keyboard draws only its own panel. It cannot restyle apps or system dialogs. Android warns me when I enable it, because a keyboard can see what I type. Building on an existing open source keyboard may be far less work than starting new. Check its licence.

## Parts

| Part | Use |
|---|---|
| Service | `InputMethodService`, declared with `BIND_INPUT_METHOD` and an `android.view.InputMethod` filter |
| Subtypes and settings | The input method XML resource |
| Keys | Letters on `raise`, modifiers on `well`, one action key on `accent-small` |
| Field types | Follow `EditorInfo`: email, number, action label |
| Passwords | No suggestions, no learning, no logging |

No internet permission. Typed text stays on the phone.

## Order
1. Keep the old keyboard enabled.
2. Typing, delete, shift, enter, language switch.
3. Number and symbol pages, long press letters.
4. TalkBack, large text, landscape, right-to-left.
5. Suggestions last.

## Mapping
Keys at least 44 dp tall, corners 13 dp, panel `bg`. Press feedback must be instant: scale to 0.965, then spring back (0.56, 574). Never animate layout while typing. Only the pressed key label may widen.

## Undo
Switch keyboard from the keyboard picker, turn ours off in Settings, uninstall.
