// Stretch: bigger parts that are ready to use: table, date picker, menu, sidebar. Goes with more.css. MIT.
// import { more } from './more.js'; more();  Call more(element) again for anything you add later.
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const did = new WeakSet(), each = (root, q, fn) => { for (const e of [...(root.matches?.(q) ? [root] : []), ...root.querySelectorAll(q)]) if (!did.has(e)) { did.add(e); fn(e); } };
const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
export function more(root = document) { each(root, '.st-table', table); each(root, '[data-menu]', menu); each(root, 'input[data-date]', date); each(root, '.st-side', side); each(root, '[data-side]', fold); }

// Headings with data-sort="text" or "number" sort the rows, which glide to their new place. A cell's data-value is used before its text.
// It sends a cancelable "st-sort" event with { index, down } first: cancel it to sort your own data instead. New rows are picked up by themselves.
function table(el) {
  if (!el.closest('.st-sheet')) { const box = document.createElement('div'); box.className = 'st-sheet'; el.before(box); box.append(el); }
  const heads = [...el.tHead.rows[0].cells], body = el.tBodies[0];
  const roles = () => { // the narrow layout would otherwise hide from screen readers that this is a table
    el.role = 'table'; for (const g of [el.tHead, body]) g.role = 'rowgroup';
    for (const r of el.rows) { r.role = 'row'; [...r.cells].forEach((c, i) => { c.role = c.closest('thead') ? 'columnheader' : c.tagName === 'TH' ? 'rowheader' : 'cell'; if (c.colSpan === 1 && !c.closest('thead')) { c.dataset.label = heads[i]?.textContent.trim() || ''; c.classList.toggle('is-number', heads[i]?.dataset.sort === 'number'); } }); }
  };
  heads.forEach((h, index) => {
    if (!h.dataset.sort) return; const b = document.createElement('button'); b.type = 'button'; b.append(...h.childNodes); b.insertAdjacentHTML('beforeend', svg('M12 5v14M6 13l6 6 6-6')); h.append(b); h.classList.toggle('is-number', h.dataset.sort === 'number'); h.ariaSort ??= 'none';
    b.onclick = () => {
      const down = h.ariaSort === 'none' ? h.dataset.sort === 'number' : h.ariaSort === 'ascending'; for (const o of heads) if (o.dataset.sort) o.ariaSort = 'none'; h.ariaSort = down ? 'descending' : 'ascending';
      if (!el.dispatchEvent(new CustomEvent('st-sort', { bubbles: true, cancelable: true, detail: { index, down } }))) return;
      const read = (r) => { const c = r.cells[index], v = c.dataset.value ?? c.textContent.trim(); return h.dataset.sort === 'number' ? Number(String(v).replace(/[^\d.-]/g, '')) : v; }, n = down ? -1 : 1;
      const rows = [...body.rows], was = new Map(rows.map((r) => [r, r.offsetTop]));
      body.append(...rows.map((r) => [read(r), r]).sort(([a], [z]) => n * (typeof a === 'number' ? a - z : a.localeCompare(z, undefined, { numeric: true }))).map(([, r]) => r));
      if (calm() || rows.length > 200) return; const ease = css('--spring'), jobs = rows.map((r) => [r, was.get(r) - r.offsetTop, r.getBoundingClientRect()]);
      for (const [r, y, at] of jobs) if (y && at.bottom + Math.max(0, y) > 0 && at.top + Math.min(0, y) < innerHeight) r.animate({ transform: [`translateY(${y}px)`, 'none'] }, { duration: 500, easing: ease });
    };
  });
  roles(); new MutationObserver(roles).observe(body, { childList: true });
}

// <button data-menu="file">More</button> <div class="st-menu" id="file" popover><button>Rename</button><button class="is-bad">Delete</button></div>
function menu(b) {
  const m = document.getElementById(b.dataset.menu); m.role = 'menu'; b.ariaHasPopup = 'menu'; b.ariaExpanded = 'false'; if (!m.ariaLabel) m.ariaLabel = b.ariaLabel || b.textContent.trim();
  const all = () => [...m.querySelectorAll('button:not(:disabled),a[href]')]; for (const i of m.querySelectorAll('button,a')) { i.role = 'menuitem'; i.tabIndex = -1; }
  const put = () => { const a = b.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight, up = a.bottom + 8 + h > innerHeight && a.top > innerHeight - a.bottom; const left = getComputedStyle(b).direction === 'rtl' ? a.right - w : a.left + w > innerWidth - 8 ? a.right - w : a.left; m.style.left = Math.max(8, Math.min(left, innerWidth - w - 8)) + 'px'; m.style.top = Math.max(8, up ? a.top - 8 - h : Math.min(a.bottom + 8, innerHeight - h - 8)) + 'px'; m.style.transformOrigin = `${a.left + a.width / 2 - m.offsetLeft}px ${up ? '100%' : '0'}`; };
  const open = (at = 0) => { m.showPopover(); put(); all().at(at)?.focus({ preventScroll: true }); }, close = () => { m.hidePopover(); b.focus({ preventScroll: true }); };
  // pressing the button while it is open first closes it by itself, so remember that it was open
  let was = false; b.addEventListener('pointerdown', () => { was = m.matches(':popover-open'); }); b.addEventListener('click', () => { if (!was) open(); was = false; });
  b.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(e.key === 'ArrowUp' ? -1 : 0); } });
  m.addEventListener('toggle', (e) => { b.ariaExpanded = e.newState === 'open'; });
  m.addEventListener('click', (e) => { if (e.target.closest('button,a')) close(); }); m.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') e.target.closest('button:not(:disabled),a')?.focus({ preventScroll: true }); });
  m.addEventListener('keydown', (e) => {
    const list = all(), i = list.indexOf(document.activeElement), n = list.length; if (e.key === 'Tab') { close(); return; } if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    let to = { ArrowDown: (i + 1) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key]; if (to === undefined && e.key.length === 1 && /\S/.test(e.key)) to = [...list.keys()].map((k) => (i + 1 + k) % n).find((k) => list[k].textContent.trim().toLowerCase().startsWith(e.key.toLowerCase()));
    if (to !== undefined) { e.preventDefault(); list[to].focus(); }
  });
  for (const t of ['resize', 'scroll']) addEventListener(t, (e) => { if (m.matches(':popover-open') && !m.contains(e.target)) put(); }, { passive: true, capture: true });
}

// A real date input keeps the value, min, max and its place in the form; this gives it the calendar. It follows the page's language.
function date(input) {
  const say = document.documentElement.lang || undefined, iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, day = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const f = (o) => new Intl.DateTimeFormat(say, o), long = f({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), short = f({ weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }), month = f({ month: 'long', year: 'numeric' }), week = f({ weekday: 'short' });
  let first = 1; try { const l = new Intl.Locale(say || navigator.language); first = (l.getWeekInfo?.() ?? l.weekInfo)?.firstDay ?? 1; } catch {} first %= 7;
  const name = input.ariaLabel || [...(input.labels?.[0]?.childNodes || [])].filter((n) => n.nodeType === 3).map((n) => n.data.trim()).join(' ') || 'Date';
  const b = document.createElement('button'); b.type = 'button'; b.className = 'st-date'; b.ariaHasPopup = 'dialog'; input.before(b); input.classList.add('st-hide'); input.tabIndex = -1; input.ariaHidden = 'true'; input.addEventListener('focus', () => b.focus());
  const show = () => { const t = input.value ? short.format(day(input.value)) : 'Choose a day'; b.innerHTML = `<span></span>${svg('M5 6h14v14H5zM5 10h14M9 3v4M15 3v4')}`; b.firstChild.textContent = t; b.ariaLabel = `${name}: ${input.value ? long.format(day(input.value)) : t}`; b.disabled = input.disabled; };
  const d = document.createElement('dialog'); d.className = 'st-dialog st-cal'; d.ariaLabel = name; document.body.append(d);
  d.innerHTML = `<header><button type="button" class="st-btn is-icon" aria-label="Month before">${svg('M15 5l-7 7 7 7')}</button><b aria-live="polite"></b><button type="button" class="st-btn is-icon" aria-label="Month after">${svg('M9 5l7 7-7 7')}</button></header><div class="st-cal-days"></div><div class="st-acts"><button type="button" class="st-btn is-quiet">Cancel</button><button type="button" class="st-btn">Today</button></div>`;
  const [back, title, next] = d.querySelector('header').children, grid = d.querySelector('.st-cal-days'), [no, today] = d.querySelector('.st-acts').children; let at;
  const ok = (x) => (!input.min || iso(x) >= input.min) && (!input.max || iso(x) <= input.max), fit = (x) => input.min && iso(x) < input.min ? day(input.min) : input.max && iso(x) > input.max ? day(input.max) : x;
  const draw = (dir = 0, focus = true) => {
    title.textContent = month.format(at); const y = at.getFullYear(), m = at.getMonth(), gap = (new Date(y, m, 1).getDay() - first + 7) % 7, n = new Date(y, m + 1, 0).getDate(), now = iso(new Date());
    grid.innerHTML = Array.from({ length: 7 }, (_, i) => `<span aria-hidden="true">${week.format(new Date(2023, 0, 1 + first + i))}</span>`).join('') + Array.from({ length: n }, (_, i) => { const x = new Date(y, m, i + 1), s = iso(x); return `<button type="button" data-day="${s}" aria-label="${long.format(x)}" aria-pressed="${s === input.value}" tabindex="${i + 1 === at.getDate() ? 0 : -1}"${s === now ? ' aria-current="date"' : ''}${ok(x) ? '' : ' aria-disabled="true"'}${i ? '' : ` style="grid-column-start:${gap + 1}"`}>${i + 1}</button>`; }).join('');
    d.style.setProperty('--weeks', Math.ceil((gap + n) / 7)); back.disabled = !!input.min && iso(new Date(y, m, 0)) < input.min; next.disabled = !!input.max && iso(new Date(y, m + 1, 1)) > input.max;
    if (focus) grid.querySelector('[tabindex="0"]').focus({ preventScroll: true }); if (dir && !calm()) grid.animate({ transform: [`translateX(${dir * 2.5}rem)`, 'none'], opacity: [0, 1] }, { duration: 420, easing: css('--spring') });
  };
  const go = (x, focus) => { x = fit(x); const dir = Math.sign((x.getFullYear() - at.getFullYear()) * 12 + x.getMonth() - at.getMonth()); at = x; draw(dir, focus); }, months = (n, focus) => { const x = new Date(at.getFullYear(), at.getMonth() + n, 1); x.setDate(Math.min(at.getDate(), new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); go(x, focus); };
  const choose = (s) => { input.value = s; d.close(); for (const t of ['input', 'change']) input.dispatchEvent(new Event(t, { bubbles: true })); };
  b.onclick = (e) => { e.preventDefault(); at = fit(input.value ? day(input.value) : new Date()); today.disabled = !ok(new Date()); d.showModal(); draw(); }; back.onclick = () => months(-1, false); next.onclick = () => months(1, false); no.onclick = () => d.close(); today.onclick = () => choose(iso(new Date()));
  grid.onclick = (e) => { const t = e.target.closest('button'); if (t && t.ariaDisabled !== 'true') choose(t.dataset.day); }; d.addEventListener('click', (e) => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) d.close(); } });
  grid.onkeydown = (e) => { const x = getComputedStyle(grid).direction === 'rtl' ? -1 : 1, by = { ArrowLeft: -x, ArrowRight: x, ArrowUp: -7, ArrowDown: 7 }[e.key], col = (at.getDay() - first + 7) % 7, n = by ?? { Home: -col, End: 6 - col }[e.key]; if (n !== undefined) { e.preventDefault(); go(new Date(at.getFullYear(), at.getMonth(), at.getDate() + n)); } else if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); months(e.key === 'PageUp' ? -1 : 1); } };
  d.addEventListener('close', () => b.focus({ preventScroll: true })); input.addEventListener('change', show); input.form?.addEventListener('reset', () => setTimeout(show)); show();
}

// <div class="st-shell"><div><nav class="st-side" aria-label="Main"><a href aria-current="page"><svg/><span>Home</span></a></nav><main></main></div></div>
function side(nav) {
  const i = document.createElement('i'); i.className = 'st-pill'; i.ariaHidden = 'true'; nav.prepend(i); nav.classList.add('has-pill');
  const put = (quick) => { const to = nav.querySelector('[aria-current]'); if (quick) i.style.transition = 'none'; i.style.width = (to?.offsetWidth || 0) + 'px'; i.style.height = (to?.offsetHeight || 0) + 'px'; if (to) i.style.transform = `translate(${to.offsetLeft}px,${to.offsetTop}px)`; if (quick) { i.offsetWidth; i.style.transition = ''; } };
  new MutationObserver(() => put()).observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current'] }); new ResizeObserver(() => put(true)).observe(nav); document.fonts?.ready.then(() => put(true));
}
// <button data-side>Hide menu</button> anywhere inside the shell; give it data-show and data-hide for other words.
function fold(b) {
  const shell = b.closest('.st-shell'), say = () => { const shut = shell.classList.contains('is-folded'); b.textContent = shut ? b.dataset.show || 'Show menu' : b.dataset.hide || 'Hide menu'; b.ariaExpanded = !shut; }; say();
  b.addEventListener('click', () => { const main = shell.firstElementChild.lastElementChild, was = main.getBoundingClientRect().left; shell.classList.toggle('is-folded'); say(); const by = was - main.getBoundingClientRect().left; if (by && !calm()) main.animate({ transform: [`translateX(${by}px)`, 'none'] }, { duration: 500, easing: css('--spring') }); });
}
