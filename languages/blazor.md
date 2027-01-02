# Stretch in Blazor

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design. Check which render mode the app uses.

## Start
- Put `stretch.css` and `fonts/` in `wwwroot`, link the file in the root component, and add `class="st"` to the body.
- Blazor owns the elements it renders. Do not let `stretch.js` add to them. The chosen segment and row highlight work with CSS alone.

```razor
<div class="st-seg" role="radiogroup" aria-label="@Label">
  @foreach (var o in Options)
  {
    <label @key="o"><input type="radio" name="@name" checked="@(o == Value)" @onchange="() => ValueChanged.InvokeAsync(o)" />@o</label>
  }
</div>

@code {
  [Parameter] public string Label { get; set; } = "";
  [Parameter] public string[] Options { get; set; } = [];
  [Parameter] public string Value { get; set; } = "";
  [Parameter] public EventCallback<string> ValueChanged { get; set; }
  readonly string name = Guid.NewGuid().ToString();
}
```

## How to do it here
| Design | Here |
|---|---|
| Script parts | Import a JavaScript module in `OnAfterRenderAsync` on the first render |
| Enhanced navigation | Page scripts may not run again. Listen for `enhancedload` |
| Sliding pill | Optional. Render it yourself and measure in your module |
| Component styles | Keep `stretch.css` global. Isolated CSS is for layout only |
| Gliding | `st-flow` on a box that stays |
| Themes, no flash | Render `data-theme` from a cookie in the root component |
| Slow work | Show the loading state before awaiting |

## Replacing a design
Move shared components first and keep their parameters. If a component library is in use, keep its behaviour and restyle it, then remove its theme.
