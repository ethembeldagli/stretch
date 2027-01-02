# Stretch in Astro

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [web.md](web.md) for the browser details. Astro sends mostly plain HTML, so Stretch's own files fit well.

## Start
- Import `stretch.css` in the frontmatter of the shared layout, and put `class="st"` on the body.
- Build rows and cards as `.astro` components. They need no script.
- Load `stretch.js` from a script in the layout.

```astro
<script>
  import { init } from '../stretch.js';
  // With <ClientRouter />: runs on the first load and after each navigation.
  document.addEventListener('astro:page-load', () => init());
</script>
```

Without `<ClientRouter />`, call `init()` directly.

## How to do it here
| Design | Here |
|---|---|
| Framework islands | `init` changes elements, so do not let it reach inside an island. Call it on your static parts only, and follow [react.md](react.md) inside islands |
| Themes | Set a saved choice with an `is:inline` script in the head, before the page paints |
| Themes with the router | Apply it again to `event.newDocument` on `astro:before-swap` |
| Follow the system | No `data-theme`, no script |
| Gliding | `st-flow` on your grid |
| Styles | Keep `stretch.css` global. Scoped styles do not reach into child components |
| Speed | Ship no framework script for a page that only reads |

## Replacing a design
Change the layout first, so every page gets the new type and colours. Then move components one by one and delete their old `<style>` blocks. Keep routes, content and metadata as they are.
