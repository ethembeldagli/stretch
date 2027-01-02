// Stretch: the parts CSS cannot do alone. Everything still works without it. MIT.
// import { init } from './stretch.js'; init();  Call init(element) again for anything you add later.
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const kept = {}; const css = (name) => kept[name] ??= getComputedStyle(document.documentElement).getPropertyValue(name).trim();
export const restyle = () => { for (const k in kept) delete kept[k]; }; // call it after you change --spring or --out
const done = {}; // what each kind of part has already set up
const each = (root, q, fn) => { const did = done[q] ??= new WeakSet(); for (const e of [...(root.matches?.(q) ? [root] : []), ...root.querySelectorAll(q)]) if (!did.has(e)) { did.add(e); fn(e); } };

// Weak devices get a light version: same look, without the moving letter widths and the gliding layout.
// It starts on little memory or data saving, or when real frames come too slowly. Set data-motion="full" or "light" on <html> to decide yourself.
const page = document.documentElement;
export const light = () => page.dataset.motion === 'light';
if (!page.dataset.motion && (navigator.deviceMemory <= 2 || navigator.connection?.saveData)) page.dataset.motion = 'light';
let slow = 0, watching = false;
export function watch() { // looks at half a second of frames while something moves, and stops
  if (watching || page.dataset.motion || document.hidden) return; watching = true; let last = performance.now(), n = 0, late = 0;
  const look = (t) => { if (n++ > 2 && t - last > 42) late++; last = t; if (n < 30) return requestAnimationFrame(look); watching = false; slow = late > 9 ? slow + 1 : 0; if (slow > 1) page.dataset.motion = 'light'; };
  requestAnimationFrame(look);
}

let heard = false;
export function init(root = document) {
  if (!heard) { heard = true; if (page.dataset.sound !== 'off') import('./sound.js').then((m) => m.sounds()).catch(() => {}); } // sound is on unless the page says data-sound="off"
  each(root, '.st-seg,.st-tabs', pill);
  each(root, '.st-rows', glide);
  each(root, '.st-step', stepper);
  each(root, '.st-slider', slider);
  each(root, '.st-flow,.st-rows,.st-row,.st-acts', flow);
  each(root, '.st-in', (e) => [...e.children].forEach((c, i) => c.style.setProperty('--i', i)));
}

// One pill that slides to the chosen item.
function pill(box) {
  const i = document.createElement('i'); i.className = 'st-pill'; i.ariaHidden = 'true'; box.prepend(i); box.classList.add('has-pill');
  const put = (quick) => {
    const to = box.querySelector('label:has(:checked),[aria-current],[aria-selected=true]'); if (!to) { i.style.width = 0; return; }
    if (quick) i.style.transition = 'none';
    i.style.width = to.offsetWidth + 'px'; i.style.transform = `translateX(${to.offsetLeft}px)`;
    if (quick) { i.offsetWidth; i.style.transition = ''; }
    const a = box.getBoundingClientRect(), b = to.getBoundingClientRect(); box.scrollBy({ left: b.left + b.width / 2 - a.left - a.width / 2, behavior: quick || calm() ? 'instant' : 'smooth' });
  };
  const more = () => box.classList.toggle('is-more', box.scrollWidth - box.clientWidth - Math.abs(box.scrollLeft) > 8); // fades the end while there is more to the side
  box.addEventListener('scroll', more, { passive: true }); box.addEventListener('change', () => put());
  new MutationObserver(() => put()).observe(box, { subtree: true, attributes: true, attributeFilter: ['aria-current', 'aria-selected'] });
  new ResizeObserver(() => { put(true); more(); }).observe(box); document.fonts?.ready.then(() => { put(true); more(); });
}

// When the window or a container changes shape, the children of these boxes glide to their new place instead of jumping.
// Small steps, such as dragging a window edge slowly, are followed directly. Put st-flow on any grid or flex box of your own.
const places = new WeakMap(), boxes = new Set(); let settled = false;
function flow(box) { boxes.add(box); place([box]); shapes.observe(box); }
function place(list) {
  // Read everything first, then start the animations, and only for what can be seen. That keeps long lists quick.
  const jobs = [], still = !settled || calm() || light();
  for (const box of list) {
    if (!box.isConnected) { boxes.delete(box); shapes.unobserve(box); continue; }
    const top = still ? 0 : box.getBoundingClientRect().top;
    for (const e of box.children) {
      // Offsets ignore running animations, and added up animations stay smooth when the shape changes again halfway.
      const now = { x: e.offsetLeft, y: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight }, was = places.get(e); places.set(e, now);
      if (still || !was || !was.w || !now.w || top + Math.max(was.y + was.h, now.y + now.h) < 0 || top + Math.min(was.y, now.y) > innerHeight || e.matches('.st-glide,.st-pill,.st-hide')) continue;
      const x = was.x - now.x, y = was.y - now.y, w = now.w - was.w, far = Math.hypot(x, y) > 24;
      if (far || w > 24) jobs.push({ e, x, y, w, far, round: w > 24 && getComputedStyle(e).borderRadius });
    }
  }
  if (jobs.length) watch();
  for (const { e, x, y, w, far, round } of jobs) {
    if (far) e.animate({ translate: [`${x}px ${y}px`, '0px 0px'], composite: 'add' }, { duration: 500, easing: css('--spring') });
    if (w > 24) e.animate({ clipPath: [`inset(0 ${w}px 0 0 round ${round})`, `inset(0 round ${round})`] }, { duration: 500, easing: css('--out') });
  }
}
const shapes = new ResizeObserver((list) => place(list.map((l) => l.target)));
addEventListener('resize', () => place(boxes));
(document.fonts?.ready ?? Promise.resolve()).then(() => setTimeout(() => { place(boxes); settled = true; }, 300));

const seenFocus = (e) => e.matches(':focus-visible') || page.dataset.input === 'pad';
// One highlight that follows the pointer or the focus from row to row.
function glide(box) {
  const g = document.createElement('div'); g.className = 'st-glide'; g.ariaHidden = 'true'; box.prepend(g); box.classList.add('has-glide');
  let at;
  const to = (row, again) => {
    if (row === at && !again) return; at = row; if (row) watch();
    for (const r of box.querySelectorAll('.is-on')) if (r !== row) r.classList.remove('is-on'); row?.classList.add('is-on');
    if (!row) { g.style.opacity = 0; return; }
    const fresh = g.style.opacity !== '1'; if (fresh) g.style.transition = 'opacity .2s';
    g.style.height = row.offsetHeight + 'px'; g.style.transform = `translateY(${row.offsetTop}px)`; g.style.opacity = 1;
    if (fresh) { g.offsetWidth; g.style.transition = ''; }
  };
  const row = (e) => e?.closest?.('.st-row');
  new ResizeObserver(() => { const r = box.querySelector('.st-row.is-on'); if (r) to(r, true); }).observe(box);
  box.addEventListener('pointermove', (e) => e.pointerType !== 'touch' && row(e.target) && to(row(e.target)));
  box.addEventListener('pointerleave', () => to(box.contains(document.activeElement) && seenFocus(document.activeElement) ? row(document.activeElement) : null));
  box.addEventListener('focusin', (e) => seenFocus(e.target) && to(row(e.target)));
  box.addEventListener('focusout', (e) => !box.contains(e.relatedTarget) && to(null));
}

// <div class="st-step" role="group" aria-label="Quality" data-options="Low|Medium|High" data-value="Medium"></div>
// Sends a "change" event with the new value in event.detail; the value is also in data-value.
function stepper(box) {
  const list = box.dataset.options.split('|'); let n = Math.max(0, list.indexOf(box.dataset.value));
  const arrow = (d) => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d < 0 ? 'M10 3L5 8l5 5' : 'M6 3l5 5-5 5'}"/></svg>`;
  box.innerHTML = `<button type="button" aria-label="Previous">${arrow(-1)}</button><output aria-live="polite"><span></span></output><button type="button" aria-label="Next">${arrow(1)}</button>`;
  const [less, out, more] = box.children;
  const show = (dir) => {
    less.disabled = n === 0; more.disabled = n === list.length - 1; box.dataset.value = list[n];
    const old = out.lastElementChild, now = document.createElement('span'); now.textContent = list[n]; out.replaceChildren(old, now);
    if (!dir || calm()) return old.remove();
    old.ariaHidden = 'true'; if (getComputedStyle(box).direction === 'rtl') dir = -dir;
    old.animate({ transform: ['none', `translateX(${-dir * 60}%)`], opacity: [1, 0] }, { duration: 220, easing: css('--out'), fill: 'forwards' }).finished.then(() => old.remove(), () => {});
    now.animate({ transform: [`translateX(${dir * 60}%)`, 'none'], opacity: [0, 1] }, { duration: 420, easing: css('--spring') });
  };
  const go = (by) => { const to = n + by; if (to < 0 || to >= list.length) return; n = to; show(by); box.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: list[n] })); };
  less.onclick = () => { go(-1); if (less.disabled) more.focus(); }; more.onclick = () => { go(1); if (more.disabled) less.focus(); };
  show(0);
}

function slider(input) {
  const fill = () => { const min = +input.min || 0, max = +(input.max || 100); input.style.setProperty('--p', (input.value - min) / (max - min) * 100 + '%'); };
  input.addEventListener('input', fill); input.form?.addEventListener('reset', () => setTimeout(fill)); fill();
}

// Letters near the pointer get wider and bolder while the rest make room, so the line never changes length.
// Without a mouse a wave runs through the word when it appears, letters follow the finger, and a tap sends a wave out from it.
// Needs the variable font. Give it one single-line heading per screen.
export function stretchy(el) {
  if (calm()) return;
  const word = el.textContent; const box = document.createElement('span'); box.ariaHidden = 'true'; box.style.whiteSpace = 'nowrap';
  const read = document.createElement('span'); read.className = 'st-hide'; read.textContent = word;
  const all = [...word].map((c) => { const b = document.createElement('span'); b.style.cssText = 'display:inline-block;white-space:pre'; b.textContent = c; box.append(b); return { b, pull: 0, v: 0 }; });
  el.replaceChildren(read, box);
  let x = -1e4, y = -1e4, last = 0, on = false, seen = false, size = 16, wave = null, left = 0, timer, at0 = scrollY, fast = 0;
  const touch = matchMedia('(hover: none)');
  const send = (from) => { wave = { from, t: performance.now() }; wake(); };
  // a few waves with pauses, then it rests until it is touched or seen again
  const again = (wait) => { clearTimeout(timer); if (touch.matches && seen && left > 0) timer = setTimeout(() => { left--; send(el.getBoundingClientRect().left - size); again(3800); }, wait); };
  new IntersectionObserver(([e]) => { if (e.isIntersecting === seen) return; seen = e.isIntersecting; left = 4; again(settled ? 250 : 900); }, { threshold: .4 }).observe(el);
  const tick = (t) => {
    const dt = Math.min(.032, (t - last) / 1000); last = t; let busy = false;
    const at = all.map((l) => l.b.getBoundingClientRect()), far = wave && (t - wave.t) / 1000 * size * 5.5, soft = touch.matches;
    if (wave && far > innerWidth + size * 2) wave = null;
    const gone = scrollY - at0; at0 = scrollY; fast += (Math.min(1, Math.abs(gone) / 14) - fast) * .22; if (fast > .01) busy = true;
    all.forEach((l, i) => {
      const dx = (at[i].left + at[i].width / 2 - x) / (size * 1.25), dy = (at[i].top + at[i].height / 2 - y) / (size * (soft ? 2 : 1)), d = wave ? (Math.abs(at[i].left + at[i].width / 2 - wave.from) - far) / (size * .6) : 9, want = Math.max(Math.exp(-dx * dx - dy * dy), Math.exp(-d * d), fast * (.5 + .5 * Math.cos(i * 1.15 - scrollY / 42)));
      l.v += ((want - l.pull) * 190 - l.v * 19) * dt; l.pull += l.v * dt; if (Math.abs(l.v) > .002 || Math.abs(want - l.pull) > .002) busy = true;
    });
    const mean = all.reduce((s, l) => s + l.pull, 0) / all.length, W = soft ? 92 : 62, B = soft ? 420 : 300, fit = (n, a, b) => Math.min(b, Math.max(a, n));
    for (const l of all) l.b.style.fontVariationSettings = `"wdth" ${fit(106 + (l.pull - mean) * W, 40, 151).toFixed(1)},"wght" ${fit(690 + (l.pull - mean) * B, 300, 1000).toFixed(0)}`;
    if ((busy || wave) && el.isConnected && !light()) requestAnimationFrame(tick); else on = false;
  };
  const wake = () => { if (!on && seen && !light()) { watch(); on = true; last = performance.now(); size = parseFloat(getComputedStyle(el).fontSize); requestAnimationFrame(tick); } };
  const move = (e) => { if (!el.isConnected) return removeEventListener('pointermove', move); x = e.clientX; y = e.clientY; wake(); };
  addEventListener('pointermove', move); document.documentElement.addEventListener('pointerleave', () => { x = y = -1e4; wake(); });
  addEventListener('scroll', () => wake(), { passive: true }); // while the page moves, the letters roll with it
  // a finger: sideways follows it, up and down still scrolls the page
  let down = 0; el.style.touchAction = 'pan-y';
  el.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') return; down = e.timeStamp; clearTimeout(timer); move(e); });
  const up = (e) => { if (e.pointerType === 'mouse') return; x = y = -1e4; if (down && e.type === 'pointerup' && e.timeStamp - down < 250) send(e.clientX); else wake(); if (down) { down = 0; left = 2; again(3800); } };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
}

export function toast(text, ms = 5000) {
  document.querySelector('.st-toast')?.remove(); const t = document.createElement('div'); t.className = 'st-toast'; t.role = 'status'; document.body.append(t); t.textContent = text; setTimeout(() => t.remove(), ms);
}

// Your own accent from one colour, kept readable in both themes. Returns the variables and sets them on `on`.
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), hex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const bright = (h) => rgb(h).map((v) => v / 255).map((v) => (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
export const contrast = (a, b) => { const [p, q] = [bright(a), bright(b)].sort((m, n) => n - m); return (p + .05) / (q + .05); };
const mix = (a, b, k) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * k));
const until = (from, to, ok) => { for (let k = 0; k <= 1; k += .02) { const c = mix(from, to, k); if (ok(c)) return c; } return to; };
export function accent(color, theme = 'dark', on = document.documentElement) {
  const dark = theme === 'dark', onIt = contrast(color, '#ffffff') >= 3 ? '#ffffff' : '#111214', away = onIt === '#ffffff' ? '#000000' : '#ffffff';
  const vars = { '--accent': color, '--accent-hi': until(color, dark ? '#ffffff' : '#000000', (c) => contrast(c, color) >= 1.18), '--on-accent': onIt,
    '--accent-small': until(color, away, (c) => contrast(c, onIt) >= 4.6), '--accent-text': until(color, dark ? '#ffffff' : '#000000', (c) => contrast(c, dark ? '#25282c' : '#e2e5ea') >= 4.6) };
  if (contrast(vars['--accent-hi'], onIt) < 3) vars['--accent-hi'] = until(color, away, (c) => contrast(c, color) >= 1.18);
  for (const [k, v] of Object.entries(vars)) on?.style.setProperty(k, v);
  return vars;
}
