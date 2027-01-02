# The design, in one place

These files are the source. Change something here, and every guide follows, because the guides link here instead of repeating it.

| File | Holds |
|---|---|
| [idea.md](idea.md) | What Stretch is about |
| [colours.md](colours.md) | Every colour, dark and light |
| [type.md](type.md) | Font, sizes, weights and widths |
| [shape.md](shape.md) | Spacing, corners and heights |
| [motion.md](motion.md) | The spring and every animation |
| [sound.md](sound.md) | Sounds and vibration |
| [parts.md](parts.md) | Which part to use when |
| [sizes.md](sizes.md) | Any window shape and size |
| [speed.md](speed.md) | How light and fast it must be |
| [platforms.md](platforms.md) | Phone, desktop, TV and native apps |
| [always.md](always.md), [never.md](never.md) | The rules |

The working code is in [stretch.css](../stretch.css), [stretch.js](../stretch.js), [controls.js](../controls.js) and [scroll.js](../scroll.js).

[code/](code/) holds exact working code for every part and all values in `values.json`, made from the CSS by `tools/code.py`.

## To change or add something
1. Edit the file here, for example add an animation to `motion.md`. A new file is picked up by itself.
2. If it is a colour or an animation for the web, change `stretch.css` or `stretch.js` too.
3. Run `python3 tools/build.py`. It writes [PROMPT.md](../PROMPT.md) and [GUIDES.md](../GUIDES.md) again, and says if the colours in the code and here don't match.
