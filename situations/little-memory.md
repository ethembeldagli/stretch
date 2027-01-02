# Little memory

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when the app runs on a device with little memory, such as a cheap phone, a tablet with many apps open or a small board.
- **Screens**: load one screen at a time. Don't keep every screen in memory when people see only one.
- **Images**: decode pictures at the size shown, and release them when they leave the screen.
- **Fonts**: load one weight of Google Sans Flex, and use system-ui if memory is tight.
- **Data**: store only what the screen needs. Keep large files on disk and read them when asked.
- **Motion**: don't keep animation frames or videos in memory. Use the light version of motion when memory is low.
- **Check it**: use the app for a while and watch memory. It should level off, not keep rising.
- **Watch out**: never drop saved work to free memory. If space runs out, tell me and ask what can go.
