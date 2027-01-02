# Stretch in Angular

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [react.md](react.md) for the shared rules.

## Start
- Add `stretch.css` to the global styles in `angular.json`, and `class="st"` to the body.
- Import `stretch.js` inside `afterNextRender`. Render callbacks do not run on the server.

```ts
let next = 0;
@Component({
  selector: 'app-segmented',
  template: `<div class="st-seg" role="radiogroup" [attr.aria-label]="label()">
    @for (o of options(); track o) {
      <label><input type="radio" [name]="name" [checked]="o === value()" (change)="value.set(o)" />{{ o }}</label>
    }
  </div>`,
})
export class Segmented {
  label = input.required<string>();
  options = input.required<string[]>();
  value = model.required<string>();
  name = 'seg' + next++;
}
```

## How to do it here
| Design | Here |
|---|---|
| Host elements | A component tag is inline by default. Give it `:host { display: block }` where it holds a row or card |
| `init` | Only on elements whose children Angular never redraws |
| Sliding pill | Render it in the template and measure in a render callback |
| Gliding | `st-flow` on your grid |
| Forms | Keep your form validation. Set `aria-invalid` and write the message under the field |
| Component library | Keep its keyboard behaviour and restyle it with the tokens |
| Themes | `data-theme` on `<html>`, or nothing to follow the system |
| No flash | Set a saved choice with a small script in the head of `index.html`, or on the server when it renders |

## Replacing a design
Remove the old theme from the global styles last. Until then, move one shared component at a time and keep its inputs and outputs.
