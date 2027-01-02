# Stretch in Laravel

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [web.md](web.md) for the browser details. Keep routes, controllers and validation rules.

## Start
- Put `stretch.css`, `fonts/` and `stretch.js` in `resources`, and load them through Vite with `@vite` in the layout.
- Make Blade components for row, field, button and segmented control.
- A theme cookie set by JavaScript is not encrypted, so Laravel ignores it unless you exclude it.

```php
// bootstrap/app.php, Laravel 11 and later
->withMiddleware(function (Middleware $middleware): void {
    $middleware->encryptCookies(except: ['theme']);
})
```

## How to do it here
| Design | Here |
|---|---|
| Themes, no flash | Print `data-theme` on `<html>` from the cookie, only for `dark` or `light` |
| Errors | `@error` under the field, with `aria-invalid="true"` on the input |
| Livewire updates | Do not let `stretch.js` add elements where Livewire redraws. The CSS highlight and chosen segment work without it |
| Stepper in Livewire | Put `wire:ignore` on it and send its `change` value to the component |
| `wire:navigate` | Call `init()` on `livewire:navigated`, which also fires on the first load |
| Inertia | Follow [vue.md](vue.md), [react.md](react.md) or [svelte.md](svelte.md) |
| Loading | Disable the button while the request runs |
| Deleting | A dialog first, then the form with `@csrf` and the method |

## Replacing a design
Change the layout and shared Blade components first. Remove the old CSS framework from the build when no view uses it.
