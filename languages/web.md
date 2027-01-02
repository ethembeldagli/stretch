# Stretch on the web: HTML, CSS and JavaScript

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For websites and web apps, whatever makes the pages: Node, Python, PHP, Ruby, Go, Java or plain files. Read [PROMPT.md](../PROMPT.md) first; it has the design. This page only says how to build it here.

## Start
- Use the ready-made files: `stretch.css`, `stretch.js` and `fonts/`. Add `class="st"` to the body and call `init()` once the page is there. The README lists every class.
- If you can't add files, build the parts from the values in PROMPT.md as CSS variables.
- Plain HTML first. Where the server makes the page, every form and link works before the script loads.

## How to do it here
| Design | Here |
|---|---|
| Font width | `font-variation-settings: "wdth" 116`, with a transition |
| Spring | `linear()` easing, with the cubic-bezier as fallback. `stretch.css` has it as `--spring` |
| Sliding pill, row highlight | `init()` from `stretch.js` |
| Gliding when the shape changes | `st-flow` on your grid or flex box |
| Dark and light | `prefers-color-scheme`, or `data-theme` on `<html>` |
| Less motion | `prefers-reduced-motion` |
| Dialog | `<dialog>` with `showModal()` |
| Slider, switch, choices | Real `<input>` elements |

## Keep it fast
- Move things with `transform`, `translate` and `opacity`. Animate font width only on the one thing being pointed at, never on a whole list.
- Load one font file, and preload it if the title is at the top.
- Lists with more than a few hundred rows: draw only the visible ones, or use `content-visibility: auto`.

## Replacing a design
Load `stretch.css` after the old styles and move one page at a time. When no page uses an old stylesheet or framework any more, remove it.
