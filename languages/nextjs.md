# Stretch in Next.js

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Read [PROMPT.md](../PROMPT.md) first; it has the design, and [react.md](react.md) for the components. This page covers what Next.js adds, with the App Router.

## Start
- Import `stretch.css` once, in the root layout, and put `className="st"` on the body.
- `stretch.js` reads `document` as soon as it is imported. Import it inside `useEffect` in a `'use client'` file, never at the top of a server-rendered one.

```jsx
// app/layout.js: the theme is in the first HTML, so nothing flashes.
import { cookies } from 'next/headers';
import './stretch.css';

export default async function RootLayout({ children }) {
  const theme = (await cookies()).get('theme')?.value;
  return (
    <html lang="en" data-theme={theme === 'light' || theme === 'dark' ? theme : undefined}>
      <body className="st">{children}</body>
    </html>
  );
}
```

## How to do it here
| Design | Here |
|---|---|
| Follow the system | Leave `data-theme` off. CSS does the rest |
| Static pages | Reading cookies makes the layout render per request. To stay static, set the theme with a small script in the head, and add `suppressHydrationWarning` to `<html>` |
| Parts with state | Client components that render the pill and highlight themselves |
| `init` | Only on elements React never redraws, and again after a route change |
| Gliding | `st-flow` on a grid whose element stays mounted |
| Loading and error states | `loading.js` and `error.js`, drawn with the same parts |

## Replacing a design
Change the tokens and shared components first. Then remove the old global styles from the layout, one set at a time.
