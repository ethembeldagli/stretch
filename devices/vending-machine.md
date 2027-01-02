# Vending machine screen

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Money**: a payment is a real charge. Show product, price and total before a second tap to pay.
- **Distance**: people stand in front. Keep names and prices large enough to read.
- **Hands**: people hold coins or bags. Each product tile is at least 88 px tall.
- **Control**: a grid of products, a keypad for codes, a segmented control for payment.
- **Shows first**: the chosen product, its price and "Sold out" in words.
- **Always reachable**: cancel at every step. Cancelling returns any money inserted.
- **Watch out**: money taken with no item must show a refund and a help number.
