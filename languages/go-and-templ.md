# Stretch in Go and templ

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [web.md](web.md) for the browser details.

## Start
- Put `stretch.css`, `stretch.js` and `fonts/` in `static/`, and embed them so one binary holds everything.

```go
//go:embed static
var assets embed.FS

// Go 1.22 or later. /static/stretch.css is found at static/stretch.css.
mux.Handle("GET /static/", http.FileServerFS(assets))
```

- With templ, each part is a component.

```templ
templ Row(title, note string) {
	<div class="st-row">
		<div>
			<div class="st-title">{ title }</div>
			<p>{ note }</p>
		</div>
		{ children... }
	</div>
}
```

## How to do it here
| Design | Here |
|---|---|
| Templates | `templ` or `html/template`, both of which escape values. Do not mark user text as safe |
| Script | A `type="module"` script in the layout that calls `init()` |
| Themes, no flash | Read a `theme` cookie in the handler and render `data-theme` for `dark` or `light` only |
| Partial updates | With htmx, follow [htmx.md](htmx.md) |
| Errors | Render the form again with the typed values and the message under the field |
| Cache | Add a version to the asset links, so a new build is fetched |
| Gliding | `st-flow` on a box that stays |

## Replacing a design
Change the layout first, then the shared parts. Keep handler paths and form names. Run `templ generate` after editing `.templ` files.
