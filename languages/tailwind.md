# Stretch with Tailwind CSS

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design. This page is for Tailwind 4; check the version first.

## Start
- Import `stretch.css` into the `components` layer, so utilities can still override it.
- Point Tailwind's theme at Stretch's variables. One source, both themes.

```css
@import "tailwindcss";
@import "./stretch.css" layer(components);

@theme inline {
  --color-bg: var(--bg);
  --color-raise: var(--raise);
  --color-text: var(--text);
  --color-soft: var(--soft);
  --color-accent: var(--accent);
  --radius-card: var(--r-card);
  --radius-control: var(--r-control);
  --font-sans: var(--font);
  --ease-spring: var(--spring);
}
```

Add the other colour roles the same way.

## How to do it here
| Design | Here |
|---|---|
| Parts | Use the `st-` classes for controls and rows. Use utilities for layout |
| Themes | The variables change by themselves, so you need no `dark:` classes |
| `dark:` already in use | Point the variant at `data-theme` with `@custom-variant`, and handle the system setting too |
| Spring | `ease-spring duration-500` |
| Colours | Remove raw palette classes such as `bg-blue-600` from components |
| Shadows and gradients | Remove `shadow-*` and gradient classes |
| Gliding | `st-flow` on grid and flex boxes |
| No flash | Render `data-theme` on the server, or set it in the head before paint |

## Replacing a design
Search for the old colour, radius and shadow classes, and replace them in shared components first. Do not build class names from pieces of strings, or Tailwind may not generate them.
