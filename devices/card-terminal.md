# Card terminal screen

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Money**: show the amount in the largest text and ask for a clear confirm before the card is read.
- **Distance**: cashier and customer read it from two sides. Use plain words, such as "Tap your card".
- **Hands**: the customer may hold a card or a bag. Keep Cancel apart from Confirm, at least 52 px each.
- **Control**: a keypad for amounts and PINs. Show the PIN as dots, never digits.
- **Shows first**: the result in words, such as "Approved" or "Declined".
- **Always reachable**: cancel at every step.
- **Watch out**: a card removed too early can look like a failed payment. Show "Payment done" before the screen resets.
