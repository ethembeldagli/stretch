# Stock and warehouse

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For counting goods, moving stock between shelves and receiving deliveries.

- **Start with** what is out or nearly out, in words: "12 items are out of stock". The full list comes after.
- **Layout**: a list of items with a search field on top. Wide screens show the item beside its locations and history. Phones show one at a time.
- **Parts**: rows for items, a table when people compare quantities across sites, a stepper for counts, a field for a code typed in, and a toast to confirm a move.
- **Controls**: a barcode scanner or a keyboard can type a code, and Enter adds it. Arrows move through the lines of a delivery.
- **Watch out**: every count change keeps a reason in its history, so errors can be traced. Targets must be large enough for gloved hands. Store counts on the device first when the network fails, then send them.
