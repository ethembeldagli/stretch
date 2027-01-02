# Stretch with htmx

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [web.md](web.md) for the browser details. The server sends HTML with `st-` classes. Check whether the project uses htmx 2 or 4, since event names and defaults differ.

## Start
- Load `stretch.css` once, in the full page layout, not in fragments.
- Initialise every piece htmx adds.

```js
import { init } from './stretch.js';
htmx.onLoad((el) => init(el));
```

## How to do it here
| Design | Here |
|---|---|
| Swaps | Swap a whole component, or something around it. Swapping only the insides of tabs, a segmented control or rows removes the pill or highlight |
| Stepper | It is not a form field. Copy its `change` value into a hidden input before sending |
| Back button | Reload pages instead of restoring a snapshot that holds the added pill: `htmx.config.history = "reload"` in htmx 4; `historyCacheSize = 0` and `refreshOnHistoryMiss = true` in htmx 2 |
| Errors | htmx 4 swaps error responses. htmx 2 does not by default. Make sure the message under the field appears |
| Loading | Style `.htmx-request`, and disable the button so it is not sent twice |
| Confirm | A `<dialog>` before anything that can't be undone |
| Gliding | `st-flow` on a container that stays |
| Themes | The server renders `data-theme` from a cookie, or leaves it off |

## Replacing a design
Restyle the layout and the fragments together, or a swap will bring the old look back. Keep the ids, targets and `hx-` attributes.
