# Stretch with WebAssembly

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design. First find out what draws the screen, because that decides everything.

## Start
- **The page draws it** (HTML made by Rust, Go, C# or another language): use `stretch.css` and the `st-` classes. Follow [react.md](react.md) if a framework redraws the elements, and [blazor.md](blazor.md) for Blazor.
- **A canvas draws it** (an immediate mode toolkit or a game engine): CSS and `stretch.js` cannot reach inside. Build the colours, type, corners and spring from PROMPT.md in that toolkit.
- Prefer real HTML for menus, forms and settings, and keep WebAssembly for the heavy work.

## How to do it here
| Design | Here |
|---|---|
| Before it loads | Plain HTML with `stretch.css` shows the title and a loading state at once |
| Loading progress | `st-progress`, only if you know the real size. Otherwise say what is loading |
| Failed load | A short message and a retry button, in HTML |
| Server | Send `.wasm` files as `application/wasm`, or streaming load fails |
| Motion | Leave it to CSS. Do not drive each frame from WebAssembly for the pill or highlight |
| Heavy work | Run it in a worker, so the controls keep moving |
| Keyboard and screen readers | A canvas gives none by itself. Use what the toolkit offers, and tell me what is missing |
| Themes | `data-theme` on `<html>`. In a canvas, read the setting and redraw when it changes |

## Replacing a design
Keep the compiled logic and the names the page and module call each other by. Replace the shell first, then each screen.
