# Maps and places

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For finding a place, seeing where it is and getting directions.

- **Start with** the search field over the map, and the results as rows beside it.
- **Layout**: the map fills the space. **Wide**: the results list sits beside the map. **Phone**: the map is full screen, and results rise from the bottom as a sheet with three sizes.
- **Parts**: rows for places with the distance in words, a segmented control for walking, cycling, transit or car, and a big action to start the route.
- **Colour**: the map keeps its own colours. Keep the controls on bg and raise, and use the accent only for the route.
- **Controls**: arrow keys move the map, plus and minus zoom it, and Enter opens a place.
- **Watch out**: travel times depend on the mode, so say which mode is chosen. Do not send the location anywhere the person has not allowed. Keep the map usable when the network is slow by showing saved areas first.
