# Stretch in Django and Flask

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [web.md](web.md) for the browser details. Keep views, models and form validation. Only templates and static files change.

## Start
- Put `stretch.css`, `stretch.js` and `fonts/` together in the static folder.
- Load them once, in the base template.

```html
{% load static %}
<!doctype html>
<html lang="en"{% if theme %} data-theme="{{ theme }}"{% endif %}>
<head>
  <link rel="stylesheet" href="{% static 'stretch.css' %}">
  <script type="module">
    import { init } from "{% static 'stretch.js' %}";
    init();
  </script>
</head>
<body class="st">{% block content %}{% endblock %}</body>
</html>
```

In Flask, drop the `load` line and use `{{ url_for('static', filename='stretch.css') }}`.

## How to do it here
| Design | Here |
|---|---|
| Themes, no flash | Read a `theme` cookie in a context processor. Pass on only `dark` or `light` |
| Parts | Includes or macros for row, field and segmented control |
| Fields | Write label, input and message yourself. Set `aria-invalid="true"` on a wrong one |
| Stepper | Copy its value into a hidden input |
| Forms | Keep the CSRF token, if the app has one |
| Messages | Errors stay on the page. Use a toast only to confirm |
| Long lists | Paginate on the server |

## Replacing a design
Start a new base template and move pages to it one at a time. Admin pages are a separate job; ask me before you touch them.
