# Stretch in Solid

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [react.md](react.md) for the shared rules. Check which Solid version the project has before writing code.

## Start
- Import `stretch.css` once, in the entry file.
- Read props as `props.x` so they stay reactive. Do not destructure them.
- Import `stretch.js` only in the browser: in `onSettled` in Solid 2, or `onMount` in Solid 1.

```jsx
function Segmented(props) {
  return (
    <div class="st-seg" role="radiogroup" aria-label={props.label}>
      <For each={props.options}>{(o) => (
        <label><input type="radio" name={props.name} checked={props.value === o} onChange={() => props.onChange(o)} />{o}</label>
      )}</For>
    </div>
  );
}
```

Give each group on the page its own `name`.

## How to do it here
| Design | Here |
|---|---|
| Sliding pill | An `st-pill` element in the component. Move it in an effect, after layout |
| `init` | Only on elements whose children Solid never changes |
| Lists | `For` keeps each item's element when the list is reordered, so the title being pointed at does not restart |
| Gliding | `st-flow` on your grid |
| Spring | `var(--spring)` in CSS. No animation library is needed |
| Themes | `data-theme` on `<html>`, or nothing to follow the system |
| No flash with SolidStart | Render a saved choice on the server, from a cookie |

## Replacing a design
Change tokens first, then shared components with the same props. Solid updates only what changed, so keep it that way: do not rebuild a whole screen to switch a theme or a state.
