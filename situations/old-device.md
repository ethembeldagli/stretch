# Old device

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when people run the app on an old phone, an old laptop or a low-end tablet.
- **Motion**: use the light version. Keep the pill, the highlight and the fades, and drop the moving font widths and the gliding layout.
- **Frames**: each frame's work must stay under 8 ms. If frames arrive late, switch to the light version by itself.
- **Pictures**: use small images at the size shown, and load them only when needed.
- **Lists**: draw only the rows on screen. A long list must not build every row at once.
- **Fonts**: load the one font file the screen uses. Fall back to system-ui if the font loads slowly.
- **Measure**: test on the oldest device you can get, and record the first screen and the scroll speed.
- **Watch out**: never cut accessibility or safety to save speed. Focus, contrast and reduced motion must still work.
