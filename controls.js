// Stretch: keyboard and controller. Separate, so pages that don't need it don't load it. MIT.
// import { controls, shortcut } from './controls.js';
// controls();                 arrow keys inside tabs, lists and steppers, and a controller everywhere
// controls({ page: true });   arrow keys also move across the whole screen: for apps, TVs and games, not for pages people read
// controls({ swap: true });   the right button accepts and the bottom one goes back
// Back sends a cancelable "st-back" event on the focused element, after closing an open dialog.
const root = document.documentElement;
const CAN = 'a[href],button,input,select,textarea,summary,audio[controls],video[controls],[tabindex],[contenteditable=true]';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const rtl = (e) => getComputedStyle(e).direction === 'rtl';
const writes = (e) => e.matches('textarea,[contenteditable=true],input:not([type=checkbox],[type=radio],[type=range],[type=button],[type=submit],[type=reset],[type=color],[type=file])');
const input = (kind) => { if (root.dataset.input !== kind) root.dataset.input = kind; };
const area = () => [...document.querySelectorAll('dialog[open]')].filter((d) => d.matches(':modal')).pop() || document.body;

// Everything that can be focused now. A stepper and a group of choices count as one stop.
function stops(within = area()) {
  const seen = new Set(), now = document.activeElement;
  return [...within.querySelectorAll(CAN)].filter((e) => {
    if (e.disabled || e.tabIndex < 0 || e.closest('[inert],[aria-disabled=true]') || !e.getClientRects().length || getComputedStyle(e).visibility === 'hidden') return false;
    const group = e.closest('.st-step') || (e.type === 'radio' && e.name && (e.closest('fieldset,[role=radiogroup],.st-seg') || e.form));
    if (!group) return true;
    if (group.contains(now) && (e.type !== 'radio' || now.name === e.name)) return e === now;
    if (e.type === 'radio') { const on = group.querySelector(`input[name="${CSS.escape(e.name)}"]:checked`); if (on && on !== e) return false; }
    if (seen.has(group)) return false; seen.add(group); return true;
  });
}
const shape = (e) => (e.closest('.st-step') || (e.type === 'radio' && e.closest('.st-seg,fieldset,[role=radiogroup]')) || e).getBoundingClientRect();
function focus(e) {
  if (!e) return false;
  e.focus({ preventScroll: true, focusVisible: true });
  e.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: calm() ? 'instant' : 'smooth' });
  return true;
}
// The nearest stop in a direction: what is straight ahead wins over what is off to the side.
function ahead(x, y, within) {
  const all = stops(within), now = document.activeElement;
  if (!now || now === document.body || !area().contains(now)) return area().querySelector('[autofocus],.st-hero') || all.find((e) => e.closest('main')) || all[0];
  const a = shape(now); let best = null, least = Infinity;
  for (const e of all) {
    if (e === now) continue; const b = shape(e);
    const gap = x ? (x > 0 ? b.left - a.right : a.left - b.right) : (y > 0 ? b.top - a.bottom : a.top - b.bottom);
    const past = x ? (b.left + b.right - a.left - a.right) * x : (b.top + b.bottom - a.top - a.bottom) * y;
    if (past <= 0 || gap < -Math.min(x ? a.width : a.height, x ? b.width : b.height) / 2) continue;
    const side = x ? Math.max(0, b.top - a.bottom, a.top - b.bottom) : Math.max(0, b.left - a.right, a.left - b.right);
    const off = x ? Math.abs(b.top + b.bottom - a.top - a.bottom) / 2 : Math.abs(b.left + b.right - a.left - a.right) / 2;
    const cost = Math.max(0, gap) + side * 3 + off * .2; if (cost < least) { least = cost; best = e; }
  }
  return best;
}
// Left and right change the value of what is focused. Returns true if they did.
function change(x) {
  const e = document.activeElement, by = rtl(e) ? -x : x, step = e.closest?.('.st-step');
  if (step) { step.querySelectorAll('button')[by < 0 ? 0 : 1].click(); return true; }
  if (e.type === 'range') { by > 0 ? e.stepUp() : e.stepDown(); for (const n of ['input', 'change']) e.dispatchEvent(new Event(n, { bubbles: true })); return true; }
  if (e.type === 'radio' && e.name) {
    const all = [...(e.closest('fieldset,[role=radiogroup],.st-seg') || e.form || document).querySelectorAll(`input[name="${CSS.escape(e.name)}"]:not(:disabled)`)], to = all[all.indexOf(e) + by];
    if (to) { to.click(); focus(to); } return true;
  }
  return false;
}
function go(x, y) {
  if (x && change(x)) return;
  const e = ahead(x, y); if (focus(e)) { if (e.matches('[role=tab]')) e.click(); return; }
  scrollBy({ left: x * innerWidth * .5, top: y * innerHeight * .5, behavior: calm() ? 'instant' : 'smooth' });
}
function accept() {
  const e = document.activeElement; if (!e || e === document.body) return focus(ahead(0, 1));
  if (e.matches('select,input[type=color],input[type=date],input[type=time]')) { try { e.showPicker(); } catch { e.click(); } } else if (!e.matches('input[type=range]') && !writes(e)) e.click();
}
function back() {
  const d = area();
  if (d !== document.body) { if (d.dispatchEvent(new Event('cancel', { cancelable: true }))) d.close(); return; }
  (document.activeElement || document.body).dispatchEvent(new CustomEvent('st-back', { bubbles: true, cancelable: true }));
}
function tab(by) {
  const all = [...area().querySelectorAll('.st-tabs')].filter((t) => t.getClientRects().length), box = document.activeElement?.closest?.('.st-tabs') || all[0]; if (!box) return;
  const list = [...box.querySelectorAll('a,button')], to = list[list.findIndex((t) => t.matches('[aria-current],[aria-selected=true]')) + by]; if (to) { focus(to); to.click(); }
}

const names = new Map();
// shortcut('mod+k', 'Search', open): mod is Cmd on a Mac and Ctrl elsewhere. Single letters stay quiet while someone types.
export function shortcut(keys, label, run) { names.set(keys.toLowerCase(), { label, run }); return () => names.delete(keys.toLowerCase()); }
export const shortcuts = () => [...names].map(([keys, { label }]) => ({ keys, label }));
const mac = /Mac|iP(hone|ad)/.test(navigator.platform);
function pressed(e) {
  const key = e.key === ' ' ? 'space' : e.key.toLowerCase(), mod = mac ? e.metaKey : e.ctrlKey;
  const name = (mod ? 'mod+' : '') + (e.altKey ? 'alt+' : '') + (e.shiftKey && key.length > 1 ? 'shift+' : '') + key;
  const hit = names.get(name); if (!hit || (!mod && !e.altKey && key.length === 1 && writes(e.target))) return false;
  e.preventDefault(); hit.run(e); return true;
}

const DIRS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
let on = false, page = false, swap = false;
export function controls(options = {}) { // call it again to change the options, for example when a game opens its menu
  ({ page = false, swap = false } = options); if (on) return; on = true;
  addEventListener('pointerdown', () => input('pointer'), true);
  addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.isComposing) return;
    if (!['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) input('keys');
    if (!e.repeat && pressed(e)) return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const at = e.target, dir = DIRS[e.key], box = at.closest?.('.st-tabs,.st-rows');
    if (e.key === 'Escape') { if (area() === document.body) back(); return; }
    if ((e.key === 'Home' || e.key === 'End') && box && !writes(at) && at.type !== 'range') { const all = stops(box); e.preventDefault(); focus(e.key === 'Home' ? all[0] : all.at(-1)); return; }
    if (!dir) return; const [x, y] = dir;
    if (writes(at) && (x || at.matches('textarea,[contenteditable=true],[type=number],[type=date],[type=time],[list],[role=combobox]'))) return;
    if (at.matches?.('select,audio,video,[role=menu] *,[role=listbox] *,[role=grid] *')) return;
    if (x && (at.type === 'range' || at.type === 'radio')) return; // the browser already does this
    if (x && at.closest?.('.st-step')) { e.preventDefault(); change(x); return; }
    if (!page) {
      const along = box && (box.matches('.st-tabs') ? x : y); if (!along) return;
      const to = ahead(x, y, box); if (to) { e.preventDefault(); focus(to); if (to.matches('[role=tab]')) to.click(); } return;
    }
    e.preventDefault(); go(x, y);
  });

  // The controller is only read while one is connected and the page is in front.
  const held = {}; let reading = false, last = 0;
  const active = () => [...navigator.getGamepads()].filter((p) => p?.connected);
  const hold = (name, down, run, t, repeat) => {
    if (!down) { delete held[name]; return; }
    if (held[name] === undefined) { held[name] = t + 380; input('pad'); run(); } else if (repeat && t >= held[name]) { held[name] = t + 105; run(); }
  };
  function read(t) {
    const pads = document.hidden || !document.hasFocus() ? [] : active(); if (!pads.length) { reading = false; for (const k in held) delete held[k]; return; }
    const b = (i) => pads.some((p) => p.buttons[i]?.pressed), a = (i) => pads.reduce((m, p) => (Math.abs(p.axes[i] || 0) > Math.abs(m) ? p.axes[i] : m), 0), lx = a(0), ly = a(1), flat = Math.abs(lx) > Math.abs(ly);
    hold('left', b(14) || (flat && lx < -.55), () => go(-1, 0), t, true); hold('right', b(15) || (flat && lx > .55), () => go(1, 0), t, true);
    hold('up', b(12) || (!flat && ly < -.55), () => go(0, -1), t, true); hold('down', b(13) || (!flat && ly > .55), () => go(0, 1), t, true);
    hold('accept', b(swap ? 1 : 0), accept, t); hold('back', b(swap ? 0 : 1), back, t); hold('prev', b(4), () => tab(-1), t); hold('next', b(5), () => tab(1), t);
    const ry = a(3); if (Math.abs(ry) > .2) scrollBy({ top: (ry - Math.sign(ry) * .2) * Math.min(50, t - last) * 1.8, behavior: 'instant' }); last = t;
    requestAnimationFrame(read);
  }
  const start = () => { if (!reading && !document.hidden && active().length) { reading = true; last = performance.now(); requestAnimationFrame(read); } };
  addEventListener('gamepadconnected', start); addEventListener('focus', start); document.addEventListener('visibilitychange', start); start();
}
