# Stretch in Rails

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [web.md](web.md) for the browser details. Keep routes, controllers and models.

## Start
- Put `stretch.css` in `app/assets/stylesheets`, with `fonts/` beside it. Propshaft rewrites the font links.
- With importmap, put `stretch.js` in `app/javascript` and add `pin "stretch"`.
- A Stimulus controller starts each part, including ones Turbo adds later.

```js
import { Controller } from "@hotwired/stimulus"
import { init } from "stretch"

export default class extends Controller {
  connect() { init(this.element) }
}
```

Turbo caches pages with the added pill and highlight, which would double on Back. Remove them first:

```js
document.addEventListener("turbo:before-cache", () => {
  document.querySelectorAll(".st-pill, .st-glide").forEach((e) => e.remove())
  document.querySelectorAll(".has-pill, .has-glide").forEach((e) => e.classList.remove("has-pill", "has-glide"))
})
```

## How to do it here
| Design | Here |
|---|---|
| Turbo Streams | Replace a whole component, not only its insides |
| Themes, no flash | Render `data-theme` from `cookies[:theme]` in the layout, only for `dark` or `light` |
| Parts | Partials or view components for row, field and segmented control |
| Errors | Message under the field, with `aria-invalid="true"` |
| Gliding | `st-flow` on a box that stays |

## Replacing a design
Move the layout and shared partials first. Form builder output keeps its names; only wrappers and classes change.
