# Stretch in Vue

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [react.md](react.md) for the shared rules. Also for Nuxt.

## Start
- Import `stretch.css` once, in the entry file. In Nuxt, list it under `css` in the config.
- Wrap each part in a small component. Vue owns the state and the elements.
- `stretch.js` needs the browser. In Nuxt, import it inside `onMounted`.

```vue
<script setup>
import { useId } from 'vue'
defineProps({ label: String, options: Array })
const value = defineModel(), name = useId()
</script>

<template>
  <div class="st-seg" role="radiogroup" :aria-label="label">
    <label v-for="o in options" :key="o"><input v-model="value" type="radio" :name="name" :value="o">{{ o }}</label>
  </div>
</template>
```

This already works and marks the choice. For the sliding pill, render an `st-pill` element in the component, add `has-pill`, and measure after the DOM updates, as react.md does.

## How to do it here
| Design | Here |
|---|---|
| `init` | Only on elements whose children Vue never redraws |
| Moving list items | `TransitionGroup`, with `.list-move { transition: transform .5s var(--spring) }` |
| Appearing and leaving | `Transition` with opacity and transform |
| Gliding | `st-flow` on your grid |
| Themes | Set `data-theme` on `<html>`, or leave it off to follow the system |
| No flash with server rendering | Read the choice from a cookie (`useCookie` in Nuxt) and render the attribute |
| Scoped styles | Keep `stretch.css` global. Use scoped blocks only for layout |

## Replacing a design
Keep each component's name, props and events. Swap its template and classes, then delete its old style block.
