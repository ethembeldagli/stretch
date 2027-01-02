# Ride and transport

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For booking a ride, checking a bus or train, and following a trip in progress.

- **Start with** where the person is going: a field for the destination, and the next option below it with its time and price.
- **Layout**: the map fills the screen with the options as a sheet. **Wide**: the map beside the trip details. **Phone**: a sheet with three sizes over the map.
- **Parts**: rows for each option with its price and arrival time, a segmented control for the kind of ride, a big action to "Confirm ride", and a dialog only when a trip is cancelled.
- **Motion**: the driver's position glides with the spring. The sheet opens and closes the same way.
- **Controls**: arrow keys move through options, and Enter chooses one.
- **Watch out**: show the price before the ride, with any fee in words. Keep the trip status visible with the driver's name and the car's plate. Do not share location with anyone the person has not chosen, and show the emergency option plainly.
