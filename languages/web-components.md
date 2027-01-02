# Stretch in web components

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [web.md](web.md) for the browser details.

## Start
- Prefer no shadow DOM. Then `stretch.css`, forms and `stretch.js` work as usual.
- With a shadow root, colour and size variables still come through from the page. Class rules do not, so load the stylesheet inside.
- Keep `stretch.css` linked in the page too, so the tokens and the font are defined there.

```js
customElements.define('st-panel', class extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open', delegatesFocus: true });
    root.innerHTML = `<link rel="stylesheet" href="/stretch.css">
      <div class="st" style="background:none;overflow:visible"><div class="st-card"><slot></slot></div></div>`;
  }
});
```

The inner `st` wrapper matters: focus outlines and reduced motion are written as `.st ...`, and selectors do not cross the shadow edge.

## How to do it here
| Design | Here |
|---|---|
| `init` | Call `init(this.shadowRoot)` or `init(this)` after the markup is there |
| Forms | An input inside a shadow root is not part of the outer form. Use light DOM, or a form-associated element |
| Labels | A label and its input must be in the same tree |
| Themes | Set `data-theme` on `<html>`. The variables follow into every component |
| Light mode for weak devices | `[data-motion=light]` rules do not reach inside. Check it in the component |

## Replacing a design
Keep tag names, attributes and events. Change the template and styles inside each element.
