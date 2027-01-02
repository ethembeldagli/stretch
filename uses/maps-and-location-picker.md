# Maps and location pickers

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For a map where people look around, find a place, or pin one point such as an address.

- **Start with** the address field, with the map below it and the chosen place named in words.
- **Layout**: the map fills the space. On a phone, a sheet slides up with the place's details.
- **Parts**: a field for the address, a row for each result, a big action to confirm, and a slider for zoom.
- **Motion**: the map follows the person's own gesture. The details sheet uses the spring.
- **Controls**: arrow keys pan, plus and minus zoom, and Enter picks a result.
- **Watch out**: never track a person's place without a clear reason and permission. Show the map's attribution where required.
