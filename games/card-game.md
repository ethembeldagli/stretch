# Card game

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the table in the centre. Your hand sits at the bottom, and opponents sit at the top.
- **Cards**: each card is a Card with its name as a Title and its cost in fixed-width digits. Focus lifts the card a little.
- **Hand**: keep the hand in view at every width. On a small screen, the hand scrolls sideways.
- **Controller**: direction keys move along the hand, and a button plays. Focus returns to the hand after each play.
- **Keyboard**: arrow keys move, Enter plays, and Escape cancels a choice.
- **Turn**: End turn is the Big action, and it shows only on your turn.
- **Watch out**: a hidden card must stay hidden from other players. Never show an opponent's cards in the interface.
