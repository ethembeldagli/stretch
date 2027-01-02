# Laboratory

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Who uses it**: lab technicians, scientists and quality staff, at benches, desks and on equipment screens.
- **Main screens**: sample tracking, results entry and the equipment dashboard.
- **Sample labels**: scan the barcode to pick the sample, then show its ID in large, fixed-width digits.
- **Results entry**: use a table, with units in words. A changed result must be shown as changed.
- **Equipment**: show an alarm in words until someone acknowledges it. Never let it disappear on its own.
- **Gloves**: controls at least 52 px, and clear labels for every button.
- **Never go wrong**: a sample swapped, a result entered wrongly, or an equipment alarm ignored. Ask me to confirm the sample ID before each result is saved, and to warn before a result is overwritten.
