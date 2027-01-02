# Stretch in Svelte

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [react.md](react.md) for the shared rules. Also for SvelteKit. The examples use Svelte 5.

## Start
- Import `stretch.css` once, in the root layout.
- Import `stretch.js` inside `onMount`. It needs the browser.

```svelte
<script>
  let { label, options, value = $bindable() } = $props();
  const name = $props.id();
</script>

<div class="st-seg" role="radiogroup" aria-label={label}>
  {#each options as o (o)}
    <label><input type="radio" {name} value={o} bind:group={value} />{o}</label>
  {/each}
</div>
```

## How to do it here
| Design | Here |
|---|---|
| Sliding pill | An `st-pill` element in the component, placed after the DOM updates |
| `init` | Only on elements whose children Svelte never redraws |
| Reordered lists | `animate:flip={{ duration: 500, easing: spring }}` on the direct child of a keyed each block |
| The spring in JavaScript | `const spring = t => t === 1 ? 1 : 1 - Math.exp(-6.75 * t) * (Math.cos(9.9 * t) + .68 * Math.sin(9.9 * t))` |
| Gliding | `st-flow` on your grid |
| Less motion | CSS cannot always stop script animations. Set the duration to 0 |
| Themes | `data-theme` on `<html>`, or nothing to follow the system |
| No flash in SvelteKit | Put a placeholder on `<html>` in `app.html`, and fill it from a cookie with `transformPageChunk` in `hooks.server.js` |

## Replacing a design
Change the global styles and shared components first, keeping their props. Then remove the old scoped styles page by page.
