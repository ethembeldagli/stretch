# Stretch in Dioxus

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For Rust apps on web, desktop and phones. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- On web and with the web view renderer, the screen is HTML and CSS. Follow [web.md](web.md) for the parts, and use `stretch.css` if it is in the project.
- The native renderer is a different engine. Test each CSS feature there before you rely on it. This guide could not confirm which ones it has.
- Bundle a `.ttf` of Google Sans Flex with the app so it works offline. If width can't change in your renderer, show emphasis with weight.
- Keep state in signals and slow work in async tasks. Put colours in CSS variables, never in components.

```css
:root { color-scheme: dark; --bg: #111214; --raise: #1b1d20; --text: #f5f6f7; --accent-small: #3566f6; }
@media (prefers-color-scheme: light) {
  :root { color-scheme: light; --bg: #f3f4f6; --raise: #ffffff; --text: #111214; --accent-small: #2f62f5; }
}
```

## How to do it here
| Design | Here |
|---|---|
| Spring | CSS `linear()` from the curve in PROMPT.md, with the cubic-bezier fallback |
| Sliding pill, row highlight | One element behind the items, moved with `transform` and `width` |
| Gliding when the shape changes | Measure before and after, then animate the difference away |
| Less motion | `@media (prefers-reduced-motion: reduce)` |
| Keyboard | Real `button` and `input` elements, `:focus-visible` outline |
| Controller | On web, the Gamepad API. In a desktop web view it may be missing; read it in Rust with `gilrs` |

## Replacing an old design
Keep components' logic, routes and server functions. Change the shared stylesheet first, then shared components, then pages. Remove old classes and any style framework only after nothing uses them, and ask me before dropping it.
