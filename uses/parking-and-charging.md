# Parking and charging

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For finding a parking space or a charger, starting a session and paying for it.

- **Start with** the nearest free spaces or chargers, with the distance in words and the state of each one in words, such as "In use".
- **Layout**: a map with a list beside it. **Wide**: map and list together. **Phone**: the list sits at the bottom and opens to a full map.
- **Parts**: rows for each space or charger, a segmented control for parking or charging, a slider for the amount of charge wanted, and a big action to start.
- **Numbers**: fixed-width digits for time and price. Show the price per hour or per kilowatt hour, with the unit.
- **Controls**: arrow keys move through the list, and Enter starts or stops a session.
- **Watch out**: show the total cost and the maximum time before a session starts. Keep the session running when the screen is off. Show the state of a charger as it was last seen, with the time. Never hold a card for more than the person agreed to.
