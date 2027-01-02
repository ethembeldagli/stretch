# Quest log

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: quests in a list on the left and the steps of the chosen quest on the right. On a phone, one column with the steps below.
- **Parts**: Active, Done and Failed as a Segmented control. Each quest is a Row with its title and one short line about the next step.
- **Tracking**: the tracked quest shows one accent marker in the game display. Mark it with a word too, so colour is not the only sign.
- **Controller**: the shoulder buttons switch tabs. Focus follows the list, and the steps update as it moves.
- **Keyboard**: up and down move, Enter opens a quest, and a key shows the map to the quest's place.
- **Long text**: quest text wraps at 38rem and keeps its line height. Nothing is cut off at 200% text size.
- **Watch out**: a quest with no next step should say so. Don't show spoilers in a title or a short line unless the player turns them on.
