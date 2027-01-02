# Colour tool

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a large swatch at the top with the chosen colour. Below it, rows for the formats: hex, RGB and HSL.
- **Picking**: a slider for each channel with the value in fixed-width digits beside it. A field takes a typed value.
- **Copying**: a small button copies each format. A toast says "Copied" in one short line.
- **Contrast**: show the ratio with two sample texts. Body text needs 4.5:1 or better, and large text needs 3:1 or better.
- **Palette**: a row of swatches. The chosen one is marked by an outline, not only by its colour.
- **Watch out**: a colour that passes on one screen can fail on another. Show the check on both the light and dark background when I ask.
- **Small screens**: the swatch shrinks but stays big enough to judge the colour. The sliders stay at full width.
