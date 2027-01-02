# City builder

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the city fills the view. The build menu sits in a Card at one edge, and the budget sits at the top.
- **Parts**: the build menu is a grid of Cards with the cost in Small text. The budget uses fixed-width digits.
- **Placing**: a preview shows in accent. When a spot is blocked, the word Can't place appears beside it.
- **Controller**: the stick moves the cursor, and the shoulder buttons change the build category.
- **Keyboard**: arrow keys move, Enter places, and Escape cancels.
- **Zoom**: a Slider sets the zoom. Labels hide when the map is far away, and appear as words when close.
- **Watch out**: show the running cost before the player places anything, so money is never spent unseen.
