# Phone dialer

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a number display at the top, and a large keypad below it. On a phone, the keypad fills the lower half of the screen.
- **Keypad**: each key is at least 52 px, and the digits use fixed-width numbers. Letters sit under the digits in soft text.
- **Calling**: the call button is the one big action on the screen, in the accent colour and full width.
- **Calls**: during a call, a row of Mute and End buttons sits at the bottom. The call time uses fixed-width digits.
- **Recents**: rows for recent calls with the name and the time. A tap calls the number after I confirm it.
- **Watch out**: the emergency number must always be reachable, even when the screen is locked. Never hide it behind a setting.
- **Keyboard**: digits can be typed, Enter calls, and Escape clears the number.
