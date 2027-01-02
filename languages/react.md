# Stretch in React, Vue, Svelte and other web frameworks

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Also for Next.js, Nuxt, SvelteKit, Astro and Angular. Read [PROMPT.md](../PROMPT.md) first; it has the design, and [web.md](web.md) for the browser details.

## Start
- Import `stretch.css` once, at the root. Use its classes inside your own small components: `Button`, `Row`, `Segmented`, `Stepper`, `Slider`, `Switch`, `Field`, `Card`, `Dialog`.
- Let the framework own the state. `stretch.js` adds elements of its own to tabs, segmented controls, rows and steppers, so call `init` on an element only if the framework never redraws that element's children. Otherwise build the pill, the highlight and the stepper as components.

```jsx
// The pill is part of the component, so React stays in charge of every element.
function Segmented({ label, options, value, onChange }) {
  const box = useRef(null), name = useId(), [pill, setPill] = useState({ left: 0, width: 0 });
  useLayoutEffect(() => {
    const place = () => { const el = box.current.querySelector('label:has(:checked)'); if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth }); };
    place(); const watch = new ResizeObserver(place); watch.observe(box.current); return () => watch.disconnect();
  }, [value, options]);
  return (
    <div className="st-seg has-pill" role="radiogroup" aria-label={label} ref={box}>
      <i className="st-pill" aria-hidden="true" style={{ width: pill.width, transform: `translateX(${pill.left}px)` }} />
      {options.map((o) => <label key={o}><input type="radio" name={name} checked={o === value} onChange={() => onChange(o)} />{o}</label>)}
    </div>
  );
}
```

## How to do it here
| Design | Here |
|---|---|
| Spring | `var(--spring)` in CSS. With Motion: `{ type: 'spring', stiffness: 574, damping: 27 }` |
| Gliding when the shape changes | Motion's `layout="position"`, Vue's `TransitionGroup`, Svelte's `animate:flip` |
| Tailwind | Put the colour and size tokens in the theme, pointing at the CSS variables |
| A component library | Keep its behaviour and keyboard support, and restyle it with the tokens |
| Server rendering | Set `data-theme` on the server if the person picked one, so the page doesn't flash |

Don't add an animation library only for this. Use one if the project already has it.

## Replacing a design
Change the theme tokens first, then the shared components, keeping their names and props. Screens then change by themselves, and you only fix what is left.
