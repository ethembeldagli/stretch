# Photo grid

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: people browse many pictures, such as a gallery, a product list or an album.
- **Don't use when**: there are three or fewer pictures. Show them larger instead.
- **Size**: load each picture at the size it is shown, and load the rest only when they come near the screen.
- **Shape**: tiles use the card corner, 26 px, with a gap of 8 px. Keep every tile the same ratio so the grid stays calm.
- **Motion**: tiles glide to new places when the width changes. New pictures fade in, not slide in one by one.
- **Keyboard and screen reader**: arrow keys move between tiles. Each picture has alt text that says what it shows.
- **Safety**: remove location data from a photo before I show it to other people. Ask me before I publish photos of other people.
- **Common mistake**: loading full-size originals for a phone screen, which makes the page slow.

Exact code: [design/code/photo-grid.html](../design/code/photo-grid.html).
