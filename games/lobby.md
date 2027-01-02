# Lobby

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: players as Rows with their name, ready state and a small avatar. Room settings sit at the side on a wide screen.
- **Parts**: Ready or Start is the Big action. Leave is a quiet button beside it. Invite is a Row at the top.
- **Status**: ready players show the word Ready, not colour alone. Waiting players show a short line saying what they wait for.
- **Controller**: focus starts on Ready. Direction keys move through players, and a button opens the player's card.
- **Keyboard**: Tab moves through the room, and Enter chooses.
- **Connection**: if a player drops, show a Toast and keep the room as it is until they return.
- **Watch out**: show who can see the room before a player joins. Never share a player's real name, location or chat without their say-so.
