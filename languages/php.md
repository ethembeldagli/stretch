# Stretch in plain PHP

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [web.md](web.md) for the browser details. No build step or package is needed.

## Start
- Copy `stretch.css`, `stretch.js` and `fonts/` into the public folder.
- Put the head and header in one included file, so there is one place to change.
- Print the saved theme in the first HTML.

```php
<?php
$theme = $_COOKIE['theme'] ?? '';
$attr = in_array($theme, ['dark', 'light'], true) ? " data-theme=\"$theme\"" : '';
?>
<!doctype html>
<html lang="en"<?= $attr ?>>
<head>
  <link rel="stylesheet" href="/stretch.css">
  <script type="module">import { init } from '/stretch.js'; init();</script>
</head>
<body class="st">
```

## How to do it here
| Design | Here |
|---|---|
| Choosing a theme | A form that calls `setcookie` before any output, then redirects |
| Rows and lists | A loop that prints `st-row`. Pass every value through `htmlspecialchars` |
| Fields | Keep the typed value when you show the form again, except passwords |
| Errors | Under the field, with `aria-invalid="true"` |
| Stepper | Copy its value into a hidden input, and check it on the server |
| Empty and failed states | Write them as their own branch, not a blank list or a PHP warning |
| Caching | Add the file's `filemtime` to the CSS and script links |

## Replacing a design
Keep every file name, field name and query parameter, since links and handlers rely on them. Move one page at a time to the new header. If markup is mixed with database code, move the queries above the HTML first.
