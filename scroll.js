// Stretch: the page reacts to scrolling. Separate, so pages that don't need it don't load it. MIT.
// import { scroll } from './scroll.js'; scroll();
// data-scroll="parts"  the children spring in from below, and stretch apart while the page moves fast
// data-scroll="words"  a heading whose lines grow to their full width as it comes up
// data-scroll="lines"  big lines, one <span> each, that are widest in the middle of the screen
// It never changes the scrolling itself, runs only while something moves, and does nothing with reduced motion.
import { light, watch } from './stretch.js';
const calm = matchMedia('(prefers-reduced-motion: reduce)'), fit = (n, a, b) => Math.min(b, Math.max(a, n));
const boxes = new Set(), shown = new Set(), state = new WeakMap(), words = new WeakMap();
let on = false, typed = false, last = 0, was = 0, speed = 0;

// A number on the one spring, or a softer one.
const spring = (s, to, dt, k = 574, c = 27) => { for (let i = 0; i < 3; i++) { s.v += ((to - s.x) * k - s.v * c) * dt / 3; s.x += s.v * dt / 3; } return Math.abs(s.v) > .4 || Math.abs(to - s.x) > .2; };

// Changes a style only when it is really different: that saves most of the work.
const put = (e, name, value) => { const old = e.st ??= {}; if (old[name] !== value) { old[name] = value; e.style[name] = value; } };
const font = (w, g) => `"wdth" ${Math.round(w)},"wght" ${Math.round(g / 10) * 10}`;

// Every line of a heading is one piece that grows, so the words keep their normal spaces and nothing around them moves.
function split(el) {
  const text = words.get(el) ?? el.textContent.trim().split(/\s+/), lines = []; words.set(el, text); let top;
  const all = text.map((w) => { const b = document.createElement('span'); b.style.display = 'inline-block'; b.textContent = w; return b; });
  el.replaceChildren(...all.flatMap((b, i) => i ? [' ', b] : [b]));
  for (const b of all) { if (top === undefined || Math.abs(b.offsetTop - top) > 4) { lines.push([]); top = b.offsetTop; } lines.at(-1).push(b.textContent); }
  el.replaceChildren(...lines.flatMap((l, i) => { const b = document.createElement('span'); b.style.cssText = 'display:block;white-space:nowrap'; b.textContent = l.join(' '); return i ? [' ', b] : [b]; }));
}
// The longest line fills the box when it is widest.
function size(el) {
  const list = [...el.children]; el.style.fontSize = '100px'; for (const b of list) { b.style.display = 'inline-block'; b.style.fontVariationSettings = '"wdth" 151,"wght" 800'; }
  const most = Math.max(...list.map((b) => b.getBoundingClientRect().width)), room = el.clientWidth; for (const b of list) { b.style.display = 'block'; b.style.fontVariationSettings = ''; b.st = null; }
  el.style.fontSize = Math.min(100 * room / most, innerHeight * .2) + 'px';
}

function frame(t) {
  watch();
  const dt = Math.min(.032, (t - last) / 1000) || .016, y = scrollY, by = y - was; last = t; was = y;
  speed += (fit(by / dt, -4000, 4000) - speed) * .25; if (Math.abs(speed) < 6) speed = 0;
  const h = innerHeight, line = y + h >= document.documentElement.scrollHeight - 4 ? Infinity : h - 24, type = !light(); if (typed && !type) clear(true); typed = type; let busy = speed !== 0;
  // read everything first
  const jobs = [];
  for (const box of shown) {
    if (!box.isConnected) { shown.delete(box); boxes.delete(box); continue; }
    const kind = box.dataset.scroll;
    if (kind === 'parts') { let n = 0; const dense = box.matches('.st-rows'); for (const e of box.children) { if (e.matches('.st-glide,.st-pill,.st-hide')) continue; const s = state.get(e), top = e.getBoundingClientRect().top - (s?.x || 0); jobs.push({ kind, e, s, top, n: n++, dense }); } }
    else if (kind === 'words') { if (type) { const r = box.getBoundingClientRect(); if (r.bottom > 0 && r.top < h + 40) jobs.push({ kind, e: box, top: r.top }); } }
    else if (type) for (const e of box.children) { const r = e.getBoundingClientRect(); if (r.bottom > 0 && r.top < h) jobs.push({ kind, e, s: state.get(e), mid: (r.top + r.bottom) / 2 }); }
  }
  // then change it
  for (const { kind, e, s: had, top, mid, n, dense } of jobs) {
    if (kind === 'parts') {
      const out = top > line, s = had || { x: out ? 72 : 0, v: 0, far: out }; state.set(e, s); s.far = out;
      if (top < -h * .5 || top > h * 1.5) { s.x = out ? 72 : 0; s.v = 0; }
      else { const pull = dense ? fit(speed * .008, -18, 18) * (.4 + Math.min(n, 6) * .1) : fit(speed * .02, -46, 46) * (.35 + Math.min(n, 4) * .16); busy = spring(s, out ? 72 : pull, dt, 260, 21) || busy; }
      put(e, 'translate', Math.abs(s.x) < .3 ? '' : `0 ${s.x.toFixed(1)}px`); put(e, 'opacity', s.x > 30 && (out || s.x > 48) ? fit(1.35 - s.x / 60, 0, 1).toFixed(2) : ''); if (dense && e.classList.contains('is-on')) { const g = e.parentNode.querySelector(':scope>.st-glide'); if (g) put(g, 'translate', e.st.translate); }
    } else if (kind === 'words') {
      [...e.children].forEach((b, i) => { const s = state.get(b) || { x: 30, v: 0 }; state.set(b, s); const p = fit((h * .98 - top) / (h * .34) - i * .2, 0, 1); busy = spring(s, (30 + 70 * p) * (1 - fit(Math.abs(speed) * .00022, 0, .42)), dt, 300, 20) || busy; put(b, 'fontVariationSettings', font(fit(s.x, 25, 98), fit(330 + 350 * s.x / 98, 300, 680))); });
    } else {
      const s = had || { x: 25, v: 0 }; state.set(e, s); const d = fit(Math.abs(mid - h / 2) / (h * .48), 0, 1), p = 1 - d * d;
      busy = spring(s, 25 + 126 * p, dt, 420, 30) || busy; put(e, 'fontVariationSettings', font(fit(s.x, 25, 151), fit(250 + 550 * (s.x - 25) / 126, 200, 800))); put(e, 'opacity', fit(.3 + p * 1.1, 0, 1).toFixed(2));
    }
  }
  if (busy) requestAnimationFrame(frame); else on = false;
}
const wake = () => { if (on || calm.matches || !shown.size) return; on = true; last = performance.now(); requestAnimationFrame(frame); };
const clear = (only) => { for (const box of boxes) if (!only || box.dataset.scroll !== 'parts') for (const e of [...box.children]) { put(e, 'translate', ''); put(e, 'opacity', ''); if (box.dataset.scroll !== 'parts') put(e, 'fontVariationSettings', ''); } };
let eye, ready = false;
export function scroll(root = document) {
  eye ??= new IntersectionObserver((l) => { for (const e of l) e.isIntersecting ? shown.add(e.target) : shown.delete(e.target); wake(); }, { rootMargin: '30% 0px' });
  const fresh = [...root.querySelectorAll('[data-scroll]')].filter((e) => !boxes.has(e));
  (document.fonts?.ready ?? Promise.resolve()).then(() => { for (const e of fresh) { boxes.add(e); if (e.dataset.scroll === 'words') split(e); if (e.dataset.scroll === 'lines') size(e); eye.observe(e); } });
  if (ready) return; ready = true; was = scrollY; let wide = innerWidth;
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; for (const e of boxes) { if (e.dataset.scroll === 'lines') size(e); if (e.dataset.scroll === 'words') split(e); } } wake(); });
  new ResizeObserver(wake).observe(document.body); // the page got longer or shorter without scrolling
  calm.addEventListener('change', () => calm.matches ? clear() : wake());
}
