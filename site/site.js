import { init, stretchy, toast, accent, contrast, light, restyle } from '../stretch.js';
import { more } from '../more.js';
import { controls } from '../controls.js';
import { scroll } from '../scroll.js';
const $ = (q) => document.querySelector(q), root = document.documentElement;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, still = () => calm() || light();
const store = (k, v) => { try { localStorage[k] = v; } catch {} };
const copy = (text, said) => navigator.clipboard.writeText(text).then(() => toast(said), () => toast('Copying is blocked here. Select the text and copy it by hand.'));
init(); stretchy($('#name')); controls(); scroll();

/* ---------- sound: a soft tick, only when switched on ---------- */
let audio; const wantSound = $('#sound');
const tick = (pitch = 1) => { if (!wantSound.checked) return; audio ??= new AudioContext(); const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain(); o.frequency.setValueAtTime(900 * pitch, t); o.frequency.exponentialRampToValueAtTime(260 * pitch, t + .04); g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.0005, t + .07); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .08); };
const detent = new WeakMap();
addEventListener('input', (e) => { if (e.target.type !== 'range') return; const r = e.target, n = Math.round((r.value - r.min) / ((r.max || 100) - r.min) * 20); if (detent.get(r) !== n) { detent.set(r, n); tick(.7 + n / 25); } });
addEventListener('change', (e) => { if (e.target.type !== 'range') tick(e.target.checked === false ? .8 : 1.1); });
addEventListener('click', (e) => e.target.closest('button,a') && tick());
const motion = () => { $('#light').checked = light(); }; motion(); new MutationObserver(motion).observe(root, { attributes: true, attributeFilter: ['data-motion'] }); // it can also switch by itself
$('#light').onchange = (e) => { root.dataset.motion = e.target.checked ? 'light' : 'full'; store('motion', root.dataset.motion); };

/* ---------- a few numbers on one spring ---------- */
function springy(start, draw) {
  const x = [...start], v = start.map(() => 0); let to = [...start], on = false, last = 0;
  const step = (t) => { let dt = Math.min(.032, (t - last) / 1000); last = t; let busy = false;
    for (let s = 0; s < 4; s++) x.forEach((_, i) => { v[i] += ((to[i] - x[i]) * 574 - v[i] * 27) * dt / 4; x[i] += v[i] * dt / 4; });
    x.forEach((n, i) => { if (Math.abs(v[i]) > .5 || Math.abs(to[i] - n) > .2) busy = true; }); if (!busy) to.forEach((n, i) => { x[i] = n; v[i] = 0; });
    draw(x); if (busy) requestAnimationFrame(step); else on = false; };
  return (...next) => { to = next; if (still()) { next.forEach((n, i) => { x[i] = n; }); return draw(x); } if (!on) { on = true; last = performance.now(); requestAnimationFrame(step); } };
}
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

/* ---------- toys: each starts when first opened ---------- */
const toys = {
  type() {
    const big = $('#big'), pad = $('#pad'), W = $('#wdth'), G = $('#wght');
    const go = springy([106, 700], ([w, g]) => { big.style.fontVariationSettings = `"wdth" ${clamp(w, 25, 151).toFixed(1)},"wght" ${clamp(g, 1, 1000).toFixed(0)}`; });
    const show = (w, g) => { go(w, g); $('#wd').textContent = Math.round(w); $('#wg').textContent = Math.round(g); };
    const set = (w, g) => { W.value = w; G.value = g; for (const r of [W, G]) r.dispatchEvent(new Event('input', { bubbles: true })); };
    const fit = () => { big.textContent = $('#word').value || ' '; const was = big.style.fontVariationSettings; big.style.fontVariationSettings = '"wdth" 151,"wght" 1000'; big.style.fontSize = '100px'; const k = Math.min((pad.clientWidth - 48) / big.offsetWidth, (pad.clientHeight - 130) / 100); big.style.fontSize = Math.max(16, 100 * k) + 'px'; big.style.fontVariationSettings = was || '"wdth" 106,"wght" 700'; };
    W.oninput = G.oninput = () => show(+W.value, +G.value); $('#word').oninput = fit;
    const at = (e) => { const r = pad.getBoundingClientRect(); return [25 + clamp((e.clientX - r.left - 24) / (r.width - 48), 0, 1) * 126, 1000 - clamp((e.clientY - r.top - 24) / (r.height - 48), 0, 1) * 900]; };
    pad.onpointerdown = (e) => { pad.setPointerCapture(e.pointerId); set(...at(e)); };
    pad.onpointermove = (e) => { if (e.buttons) set(...at(e)); else if (e.pointerType === 'mouse') show(...at(e)); };
    pad.onpointerleave = () => show(+W.value, +G.value);
    $('#typecopy').onclick = () => copy(`font-family: "Google Sans Flex", system-ui, sans-serif;\nfont-variation-settings: "wdth" ${W.value}, "wght" ${G.value};`, 'CSS copied');
    new ResizeObserver(fit).observe(pad); document.fonts.ready.then(fit); show(106, 700);
  },
  spring() {
    const puck = $('#puck'), label = puck.firstChild, R = $('#resp'), B = $('#bounce'); let x = 0, y = 0, vx = 0, vy = 0, held = false, on = false, last = 0;
    const k = () => { const w = 2 * Math.PI / (R.value / 1000); return [w, 1 - B.value / 100]; };
    const curve = (t) => { const [w, z] = k(); if (z > .999) return 1 - Math.exp(-w * t) * (1 + w * t); const d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + z * w / d * Math.sin(d * t)); };
    const ends = () => { const [w, z] = k(); return 6.2 / (w * Math.max(.12, z)); };
    const draw = () => { let p = ''; for (let i = 0; i <= 160; i++) p += `${i ? 'L' : 'M'}${(i / 1.6).toFixed(2)} ${(56 - curve(i / 160 * 1.2) * 36).toFixed(2)}`; $('#path').setAttribute('d', p); $('#sv').textContent = R.value + ' ms'; $('#bv').textContent = B.value + '%'; };
    const paint = () => { puck.style.transform = `translate(${x}px,${y}px)`; label.style.fontVariationSettings = `"wdth" ${clamp(100 + Math.hypot(x, y) / 4, 100, 151).toFixed(0)}`; };
    const run = (t) => { const dt = Math.min(.032, (t - last) / 1000) / 8; last = t; const [w, z] = k();
      if (!held) for (let i = 0; i < 8; i++) { vx += (-x * w * w - vx * 2 * z * w) * dt; vy += (-y * w * w - vy * 2 * z * w) * dt; x += vx * dt; y += vy * dt; }
      if (Math.abs(x) + Math.abs(y) < .3 && Math.abs(vx) + Math.abs(vy) < 4) x = y = vx = vy = 0; paint(); if (!held && (x || y || vx || vy)) requestAnimationFrame(run); else on = false; };
    const wake = () => { if (calm()) { x = y = vx = vy = 0; return paint(); } if (!on) { on = true; last = performance.now(); requestAnimationFrame(run); } };
    let sx, sy, px, py, pt;
    puck.onpointerdown = (e) => { puck.setPointerCapture(e.pointerId); held = true; sx = e.clientX - x; sy = e.clientY - y; px = e.clientX; py = e.clientY; pt = e.timeStamp; vx = vy = 0; };
    puck.onpointermove = (e) => { if (!held) return; const d = Math.max(1, e.timeStamp - pt) / 1000, r = $('#field'); vx = (e.clientX - px) / d; vy = (e.clientY - py) / d; px = e.clientX; py = e.clientY; pt = e.timeStamp; x = clamp(e.clientX - sx, -r.clientWidth / 2, r.clientWidth / 2); y = clamp(e.clientY - sy, -r.clientHeight / 2, r.clientHeight / 2); paint(); };
    puck.onpointerup = puck.onpointercancel = (e) => { if (!held) return; held = false; if (e.timeStamp - pt > 80) vx = vy = 0; vx = clamp(vx, -4000, 4000); vy = clamp(vy, -4000, 4000); tick(.6); wake(); };
    puck.onkeydown = (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); vx += d[0] * 2200; vy += d[1] * 2200; wake(); };
    $('#fling').onclick = () => { x = -$('#field').clientWidth * .32; y = 0; vx = vy = 0; paint(); wake(); };
    const set = (r, b) => { R.value = r; B.value = b; for (const i of [R, B]) i.dispatchEvent(new Event('input', { bubbles: true })); };
    R.oninput = B.oninput = draw; $('#reset').onclick = () => { set(262, 44); $('#fling').click(); };
    $('#springcopy').onclick = () => { const T = ends(), n = 32; copy(`transition: transform ${Math.round(T * 1000)}ms linear(${Array.from({ length: n + 1 }, (_, i) => i === n ? '1' : curve(i / n * T).toFixed(3)).join(', ')});`, 'Spring copied'); };
    draw();
  },
  shape() {
    const room = $('#room'), skin = $('#skin'), frame = $('#frame'), grip = $('#grip'), items = $('.items'); let w = 390, h = 780, scale = 1;
    items.innerHTML = ['Sleeping bag', 'Torch', 'Water bottle', 'Rain jacket', 'Map', 'Snacks'].map((n, i) => `<label>${n}<input type="checkbox" class="st-switch"${i % 2 ? '' : ' checked'}></label>`).join('');
    const count = () => { const n = items.querySelectorAll('input:not(:checked)').length; $('#left').textContent = n; $('#all').textContent = n ? 'Pack it all' : 'Unpack'; };
    items.onchange = count; $('#all').onclick = () => { const on = !!items.querySelector('input:not(:checked)'); [...items.querySelectorAll('input')].forEach((b, i) => setTimeout(() => { b.checked = on; count(); tick(.9 + i * .1); }, calm() ? 0 : i * 55)); };
    const put = (keep) => { const rw = room.clientWidth, rh = room.clientHeight; if (!rw) return; if (!keep) scale = Math.min(1, (rw - 48) / w, (rh - 88) / h);
      const x = (rw - w * scale) / 2, y = Math.max(20, (rh - 40 - h * scale) / 2);
      for (const e of [skin, frame]) { e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.transform = `translate(${x}px,${y}px) scale(${scale})`; }
      grip.style.transform = `translate(${x + w * scale - 14}px,${y + h * scale - 14}px)`; $('#dims').textContent = `${Math.round(w)} × ${Math.round(h)}`; };
    $('#sizes').onchange = (e) => { [w, h] = e.target.value.split(',').map(Number); put(); };
    const free = () => { const c = $('#sizes :checked'); if (c) { c.checked = false; c.dispatchEvent(new Event('change-pill')); $('#sizes .st-pill').style.width = 0; } };
    let from; grip.onpointerdown = (e) => { grip.setPointerCapture(e.pointerId); room.classList.add('is-drag'); from = [e.clientX, e.clientY, w, h]; free(); };
    grip.onpointermove = (e) => { if (!from) return; w = clamp(from[2] + (e.clientX - from[0]) * 2 / scale, 162, (room.clientWidth - 32) / scale); h = clamp(from[3] + (e.clientY - from[1]) * 2 / scale, 197, (room.clientHeight - 72) / scale); put(true); };
    grip.onpointerup = grip.onpointercancel = () => { from = null; room.classList.remove('is-drag'); put(); };
    grip.onkeydown = (e) => { const d = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); free(); w = clamp(w + d[0], 162, 2400); h = clamp(h + d[1], 197, 1400); put(); };
    new ResizeObserver(() => put()).observe(room); init(frame); count(); put();
  },
  parts() {
    $('#vol').oninput = (e) => { e.target.nextElementSibling.textContent = e.target.value + '%'; };
    const ask = $('#dlg'); $('#ask').onclick = () => ask.showModal(); ask.onclose = () => { if (ask.returnValue === 'ok') toast('Changes saved'); ask.returnValue = ''; }; $('#say').onclick = () => copy(location.href, 'Link copied'); $('#del').onclick = () => toast('Nothing was deleted. This is only a playground.');
    $('#form').onsubmit = (e) => { e.preventDefault(); const m = $('#mail'), ok = m.value && m.validity.valid; m.setAttribute('aria-invalid', !ok); $('#em').textContent = ok ? 'That works' : m.value ? 'It needs a name, an @ and an ending, such as sam@example.com' : 'Type an email address first'; if (!ok) m.focus(); };
    let n = 0, timer; $('#run').onclick = () => { clearInterval(timer); n = 0; timer = setInterval(() => { n = Math.min(100, n + 4 + Math.random() * 14); const v = Math.round(n); $('#prog').style.setProperty('--p', n / 100); $('#prog').ariaValueNow = v; $('#pct').textContent = v + '%'; if (v === 100) { clearInterval(timer); toast('Copied'); tick(1.5); } }, 260); };
  },
  'big-parts'() {
    const box = $('#big-parts'); more(box); init(box);
    box.querySelector('.st-side').addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); for (const o of a.parentNode.querySelectorAll('a')) o === a ? o.setAttribute('aria-current', 'page') : o.removeAttribute('aria-current'); $('#page').textContent = a.dataset.page; });
    $('#trip').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) toast(b.textContent + ': nothing was changed, this is only an example'); });
    box.querySelector('[data-date]').addEventListener('change', (e) => toast('You picked ' + new Date(e.target.value + 'T12:00').toLocaleDateString('en', { weekday: 'long', day: 'numeric', month: 'long' })));
  },
  moves() {
    const a = $('#actor'), say = (t) => { $('#what').textContent = t; };
    const M = [
      ['Rise', 'Parts appear one after another', 'Once, when a screen opens. 24 px up, 55 ms apart.', () => { a.className = 'st-in'; a.innerHTML = '<div class="st-btn hi">First</div><div class="st-btn hi">Then this</div><div class="st-btn is-main">And then this</div>'; [...a.children].forEach((c, i) => c.style.setProperty('--i', i)); }],
      ['Widen', 'The word grows, the button stays', 'The label goes from width 100 to 130. Point at it, too.', () => { a.innerHTML = '<button class="st-hero"><span>Continue</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>'; const s = a.querySelector('span'); requestAnimationFrame(() => requestAnimationFrame(() => { s.style.fontVariationSettings = '"wdth" 130'; setTimeout(() => { s.style.fontVariationSettings = ''; }, 800); })); }],
      ['Press', 'It gives a little, then springs back', 'Down to 96.5% in 120 ms, then back on the spring.', () => { a.innerHTML = '<button class="st-btn is-main" style="font-size:1.5rem;min-height:5.5rem;padding-inline:3rem">Press</button>'; a.firstChild.animate({ scale: [1, .93, .93] }, { duration: 200, easing: 'ease-out' }).finished.then(() => a.firstChild?.animate({ scale: [.93, 1] }, { duration: 500, easing: getComputedStyle(root).getPropertyValue('--spring') }), () => {}); }],
      ['Slide', 'One pill moves to the choice', 'Never two highlights. The same one travels.', () => { a.innerHTML = '<fieldset class="st-seg"><legend class="st-hide">Example</legend><label><input type="radio" name="mv" checked>Day</label><label><input type="radio" name="mv">Week</label><label><input type="radio" name="mv">Month</label></fieldset>'; init(a); const r = a.querySelectorAll('input'); [2, 0, 1].forEach((n, i) => setTimeout(() => r[n].isConnected && r[n].click(), 350 + i * 650)); }],
      ['Step', 'The value leaves the way it changes', 'The old value slides out while the new one slides in.', () => { a.innerHTML = '<div class="st-step" role="group" aria-label="Example" data-options="Small|Medium|Large|Huge" data-value="Small"></div>'; init(a); const b = a.querySelectorAll('button')[1]; [0, 1, 2].forEach((i) => setTimeout(() => b.isConnected && b.click(), 400 + i * 600)); }],
      ['Glide', 'Things travel to their new place', 'When the shape changes, nothing jumps.', () => { a.innerHTML = '<div class="st-flow" style="display:grid;width:100%;gap:.75rem;grid-template-columns:1fr">' + ['One', 'Two', 'Three', 'Four'].map((t) => `<div class="st-btn hi">${t}</div>`).join('') + '</div>'; init(a); const g = a.firstChild; ['1fr 1fr', '1fr 1fr 1fr 1fr', '1fr'].forEach((c, i) => setTimeout(() => { g.style.gridTemplateColumns = c; }, 450 + i * 900)); }],
      ['Message', 'A short line that confirms', 'One line, at the bottom, gone by itself.', () => { a.innerHTML = ''; toast('That worked'); }],
    ];
    $('#movelist').innerHTML = M.map(([n, d], i) => `<button class="st-row" data-i="${i}"><span><b class="st-title">${n}</b><p>${d}</p></span><svg viewBox="0 0 24 24" aria-hidden="true" style="font-size:1.5rem"><path d="M8 5l11 7-11 7z"/></svg></button>`).join('');
    const play = (i) => { a.className = ''; a.replaceChildren(); void a.offsetWidth; say(M[i][2]); M[i][3](); };
    $('#movelist').addEventListener('click', (e) => { const r = e.target.closest('.st-row'); if (r) play(r.dataset.i); }); play(0);
  },
  colour() {
    const names = ['bg', 'raise', 'raise-hi', 'well', 'line', 'edge', 'text', 'soft', 'accent', 'accent-hi', 'accent-small', 'accent-text', 'bad'], box = $('#sw');
    box.innerHTML = names.map((t) => `<button data-t="${t}" aria-label="Copy ${t}"><i style="background:var(--${t})"></i><span>${t}<br><span class="st-num"></span></span></button>`).join('');
    box.onclick = (e) => { const b = e.target.closest('button'); if (b) { const v = b.querySelector('.st-num').textContent; copy(v, v + ' copied'); } };
    paint = () => { const s = getComputedStyle(root), val = (n) => s.getPropertyValue('--' + n).trim(), full = (c) => c.length === 4 ? '#' + [...c.slice(1)].map((d) => d + d).join('') : c; for (const b of box.children) b.querySelector('.st-num').textContent = val(b.dataset.t); $('#ratio').textContent = `Text on the button has ${contrast(full(val('accent-small')), full(val('on-accent'))).toFixed(1)}:1 contrast. It needs 4.5.`; };
    $('#accents').onclick = (e) => { const b = e.target.closest('.dot'); if (b) use(b.style.getPropertyValue('--c')); }; $('.pick').oninput = (e) => use(e.target.value);
    $('#colcopy').onclick = () => { const s = getComputedStyle(root); copy(':root {\n' + names.concat('on-accent').map((n) => `  --${n}: ${s.getPropertyValue('--' + n).trim()};`).join('\n') + '\n}', 'Variables copied'); }; paint();
  },
  keys() {
    const box = $('#tiles'), N = 5; box.innerHTML = Array.from({ length: 20 }, (_, i) => `<button aria-pressed="false" aria-label="Tile ${i + 1}"></button>`).join(''); const all = [...box.children];
    const show = () => { const n = all.filter((t) => t.ariaPressed === 'true').length; $('#count').textContent = n === 20 ? 'All of them. Nice.' : `${n} of 20 lit`; if (n === 20) { tick(1.6); all.forEach((t, i) => setTimeout(() => hit(t), i * 30)); } };
    const hit = (t) => { t.classList.remove('hit'); void t.offsetWidth; t.classList.add('hit'); }, flip = (i) => { const t = all[i]; t.ariaPressed = t.ariaPressed !== 'true'; hit(t); };
    box.onclick = (e) => { const i = all.indexOf(e.target); if (i < 0) return; flip(i); if (i % N) flip(i - 1); if (i % N < N - 1) flip(i + 1); if (i >= N) flip(i - N); if (i + N < 20) flip(i + N); show(); };
    // start from the solved board and undo random presses, so it can always be solved
    const shuffle = () => { all.forEach((t) => { t.ariaPressed = 'true'; }); for (let n = 0; n < 5; n++) box.onclick({ target: all[Math.floor(Math.random() * 20)] }); show(); }; $('#again').onclick = shuffle; shuffle();
    const caps = (to, list) => { to.innerHTML = list.map(([id, t]) => `<kbd data-k="${id}">${t}</kbd>`).join(''); return (id) => to.querySelector(`[data-k="${id}"]`); };
    const key = caps($('#kcaps'), [['ArrowLeft', '←'], ['ArrowUp', '↑'], ['ArrowDown', '↓'], ['ArrowRight', '→'], ['Tab', 'Tab'], ['Enter', 'Enter'], ['Space', 'Space'], ['Escape', 'Esc'], ['Home', 'Home'], ['End', 'End']]);
    addEventListener('keydown', (e) => key(e.code)?.classList.add('on'), true); addEventListener('keyup', (e) => key(e.code)?.classList.remove('on'), true); addEventListener('blur', () => $('#kcaps').querySelectorAll('.on').forEach((k) => k.classList.remove('on')));
    const pad = caps($('#pcaps'), [[0, 'A'], [1, 'B'], [2, 'X'], [3, 'Y'], [4, 'LB'], [5, 'RB'], [6, 'LT'], [7, 'RT'], [12, '↑'], [13, '↓'], [14, '←'], [15, '→'], ['l', 'Left stick'], ['r', 'Right stick']]); let on = false;
    const look = () => { const p = navigator.getGamepads?.().find(Boolean); if (!p || $('#keys').hidden || document.hidden) { on = false; return; } $('#padname').textContent = 'Connected.'; p.buttons.forEach((b, i) => pad(i)?.classList.toggle('on', b.pressed)); pad('l').classList.toggle('on', Math.hypot(p.axes[0], p.axes[1]) > .4); pad('r').classList.toggle('on', Math.hypot(p.axes[2] || 0, p.axes[3] || 0) > .4); requestAnimationFrame(look); };
    wakePad = () => { if (!on) { on = true; look(); } }; addEventListener('gamepadconnected', () => wakePad()); addEventListener('gamepaddisconnected', () => { $('#padname').textContent = 'Connect one and press any button.'; }); document.addEventListener('visibilitychange', () => wakePad()); wakePad();
  },
};
let paint = () => {}, wakePad = () => {}, own = null; const begun = new Set();
function open(id) { for (const t of $('#toys').querySelectorAll('button')) { const me = t.getAttribute('aria-controls') === id; t.setAttribute('aria-selected', me); $('#' + t.getAttribute('aria-controls')).hidden = !me; } if (!begun.has(id)) { begun.add(id); toys[id](); } controls({ page: id === 'keys' }); if (id === 'keys') wakePad(); }
$('#toys').addEventListener('click', (e) => { const t = e.target.closest('button'); if (!t) return; const id = t.getAttribute('aria-controls'); open(id); history.replaceState(null, '', '#' + id); });
const start = location.hash.slice(1); open(Object.hasOwn(toys, start) ? start : 'type'); if (Object.hasOwn(toys, start)) $('#play').scrollIntoView();

/* ---------- before and after: the line follows the finger, the buttons send it there on the spring ---------- */
{ const box = $('#wipe'), old = $('.pane.old'), now = $('.pane.new'), cut = $('#cut'), sides = $('#sides'); let at = 50, from = null;
  const put = ([n]) => { box.style.setProperty('--at', clamp(n, 0, 100) + '%'); old.style.visibility = n < .2 ? 'hidden' : ''; now.style.visibility = n > 99.8 ? 'hidden' : ''; }; let go = springy([50], put);
  const to = (n) => { at = clamp(n, 0, 100); box.classList.toggle('is-start', at === 0); box.classList.toggle('is-end', at === 100); cut.setAttribute('aria-valuenow', Math.round(at)); cut.setAttribute('aria-valuetext', `${Math.round(at)}% before`); const r = sides.querySelector(`[value="${Math.round(at)}"]`), was = sides.querySelector(':checked'); if (r !== was) { if (r) r.checked = true; else if (was) was.checked = false; sides.dispatchEvent(new Event('change')); } go(at); };
  sides.addEventListener('change', (e) => { if (e.target.value) to(+e.target.value); });
  cut.onpointerdown = (e) => { cut.setPointerCapture(e.pointerId); from = e.clientX - at / 100 * box.clientWidth; box.classList.add('is-drag'); };
  cut.onpointermove = (e) => { if (from !== null) to((e.clientX - from) / box.clientWidth * 100); };
  cut.onpointerup = cut.onpointercancel = cut.onlostpointercapture = () => { from = null; box.classList.remove('is-drag'); if (at < 6) to(0); if (at > 94) to(100); };
  cut.onkeydown = (e) => { const d = { ArrowLeft: at - 10, ArrowRight: at + 10, Home: 0, End: 100 }[e.key]; if (d === undefined) return; e.preventDefault(); e.stopPropagation(); to(d); };
  // which app is shown; each keeps its own data
  const apps = $('#apps'), MADE = { '': 'Redesigned by Claude, which also helped make Stretch.', other: 'Redesigned by a fresh AI that got the plain app and the Stretch prompt, with the guides it links to.' };
  const pick = (b) => { const p = 'example/' + b.dataset.app; for (const o of apps.querySelectorAll('button')) o === b ? o.setAttribute('aria-current', 'true') : o.removeAttribute('aria-current'); for (const [pane, file] of [[old, 'before.html'], [now, 'after.html']]) { pane.firstChild.contentWindow.location.replace(p + file); $('#alone-' + file.slice(0, -5)).href = p + file; } $('#by').textContent = MADE[b.dataset.app] ?? MADE.other; };
  apps.onclick = (e) => { const b = e.target.closest('button'); if (b && !b.hasAttribute('aria-current')) pick(b); }; $('#by').textContent = MADE[''];
  // the fresh AI's apps only know the system's dark or light, so the page's own choice is passed in from here
  const sun = matchMedia('(prefers-color-scheme:light)'), frame = now.firstChild, rules = new WeakMap();
  const skin = () => {
    const light = (document.documentElement.dataset.theme || (sun.matches ? 'light' : 'dark')) === 'light', doc = frame.contentDocument; if (!doc || !/example\/\w+\//.test(doc.URL)) return;
    for (const sheet of doc.styleSheets) { let list; try { list = sheet.cssRules; } catch { continue; } for (const r of list) { if (!r.media) continue; const was = rules.get(r) ?? r.media.mediaText; if (!/prefers-color-scheme/.test(was)) continue; rules.set(r, was); r.media.mediaText = was.replace(/\(prefers-color-scheme:\s*(\w+)\)/g, (_, k) => (k === 'light') === light ? '(min-width:0)' : '(max-width:0)'); } }
    for (const m of doc.querySelectorAll('meta[name=color-scheme]')) m.content = light ? 'light' : 'dark'; doc.documentElement.style.colorScheme = light ? 'light' : 'dark';
  };
  frame.addEventListener('load', skin); sun.addEventListener('change', skin); new MutationObserver(skin).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  new IntersectionObserver(([e], me) => { if (!e.isIntersecting) return; me.disconnect(); if (!still()) { go = springy([100], put); go(at); } }, { threshold: .45 }).observe(box); // it opens by itself, once
}

/* ---------- theme and accent ---------- */
const theme = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
const use = (c) => { own = c; accent(c, theme()); paint(); made(); };
$('#theme').onclick = () => { root.dataset.theme = theme() === 'dark' ? 'light' : 'dark'; store('theme', root.dataset.theme); own ? use(own) : paint(); };
matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => own ? use(own) : paint());

/* ---------- make it yours: three choices on top of the design, and a prompt that carries them ---------- */
const R = $('#round'), K = $('#spring-by'), SIZES = { '--r-card': 26, '--r-control': 18, '--r-inner': 13 }, W0 = 13.313;
const bend = () => { const o = Math.max(.004, K.value / 100), l = Math.log(o), z = -l / Math.hypot(Math.PI, l); return [z * W0, W0 * Math.sqrt(1 - z * z)]; }; // fall and swing of a spring that overshoots that much
const custom = () => !!own || R.value !== '100' || K.value !== '12';
const px = (n) => Math.round(n * R.value / 100);
function made() {
  $('#mc').textContent = own || 'Blue'; $('#mr').textContent = px(26) + ' px'; $('#mb').textContent = K.value === '0' ? 'None' : K.value + '%';
  for (const [k, n] of Object.entries(SIZES)) R.value === '100' ? root.style.removeProperty(k) : root.style.setProperty(k, px(n) / 16 + 'rem');
  if (K.value === '12') root.style.removeProperty('--spring'); else { const [a, b] = bend(); root.style.setProperty('--spring', `linear(${Array.from({ length: 33 }, (_, i) => { const t = i / 32 * .9; return i === 32 ? 1 : (1 - Math.exp(-a * t) * (Math.cos(b * t) + a / b * Math.sin(b * t))).toFixed(4); }).join(',')})`); } restyle();
  store('made', JSON.stringify(custom() ? { own, round: R.value, bounce: K.value } : null));
}
const mine = (t) => {
  if (!custom()) return t; const out = ['## My own version', 'These values win over the ones further down.', ''];
  if (own) { const d = accent(own, 'dark', null), l = accent(own, 'light', null); out.push('| Role | Dark | Light |', '|---|---|---|', ...Object.keys(d).map((k) => `| ${k.slice(2)} | ${d[k]} | ${l[k]} |`), ''); }
  if (R.value !== '100') out.push(`- Corners: ${px(26)} px for cards, rows and the big action, ${px(18)} px for controls, ${px(13)} px for a part inside a control.${px(26) ? '' : ' Tabs and switches are square too.'}`);
  if (K.value !== '12') { const [a, b] = bend(); out.push(`- Spring: 500 ms, overshoots by ${K.value === '0' ? 'nothing' : K.value + '% once'}. In CSS use \`linear()\` sampled from \`1 - e^(-${a.toFixed(2)}t) * (cos ${b.toFixed(2)}t + ${(a / b).toFixed(2)} sin ${b.toFixed(2)}t)\` for t from 0 to 0.9.`); }
  const at = t.indexOf('\n## '); return t.slice(0, at + 1) + out.join('\n').trim() + '\n' + t.slice(at);
};
$('.maker .dots').onclick = (e) => { const b = e.target.closest('.dot'); if (b) use(b.style.getPropertyValue('--c')); }; $('.maker .pick').oninput = (e) => use(e.target.value);
R.oninput = made; K.oninput = made; $('#makecopy').onclick = () => prompt.then((t) => copy(mine(t), custom() ? 'Your own prompt copied. Paste it into your AI chat.' : 'Prompt copied. You changed nothing, so it is the normal one.'), open2); $('#book').onclick = () => toast('Booked. Not really, this is only an example.');
$('#unmake').onclick = () => { own = null; for (const k of Object.keys(accent('#3d6fff', 'dark', null))) root.style.removeProperty(k); R.value = 100; K.value = 12; for (const i of [R, K]) i.dispatchEvent(new Event('input')); paint(); };
try { const m = JSON.parse(localStorage.made || 'null'); if (m) { R.value = m.round; K.value = m.bounce; if (m.own) { own = m.own; accent(own, theme()); paint(); } for (const i of [R, K]) i.dispatchEvent(new Event('input')); } } catch {} made();

/* ---------- the prompt and the guides, always the newest files ---------- */
const prompt = fetch('PROMPT.md').then((r) => r.ok ? r.text() : Promise.reject()); prompt.catch(() => {});
document.addEventListener('click', (e) => { if (e.target.closest('[data-prompt]')) prompt.then((t) => copy(mine(t), custom() ? 'Your own prompt copied. Paste it into your AI chat.' : 'Prompt copied. Paste it into your AI chat.'), open2); const s = e.target.closest('[data-say]'); if (s) copy(s.dataset.say, 'Copied. Paste it after the prompt.'); const r = e.target.closest('[data-run]'); if (r) copy(r.dataset.run, 'Copied. Paste it into a terminal.'); });
const open2 = () => { location.href = 'PROMPT.md'; };
fetch('GUIDES.md').then((r) => r.ok ? r.text() : Promise.reject()).then((md) => {
  const ALSO = { 'systems/android.md': 'one ui samsung pixel hyperos rom lineageos phone', 'systems/hyprland.md': 'linux', 'systems/kde.md': 'linux desktop', 'systems/gnome.md': 'linux desktop ubuntu', 'systems/ios.md': 'iphone ipad', 'systems/macos.md': 'apple mac', 'uses/browser.md': 'chrome zen', 'uses/watch.md': 'smartwatch apple wear', 'languages/qt.md': 'python c++', 'languages/compose.md': 'kotlin android', 'languages/slint.md': 'rust' };
  let group = ''; const all = []; for (const l of md.split('\n')) { const m = l.match(/^- \[(.+)\]\((.+)\)$/); if (l.startsWith('## ')) group = l.slice(3); else if (m) { const name = m[1].replace(/^The Stretch look for |^Stretch in /, ''); all.push({ name: /^.[A-Z]/.test(name) ? name : name[0].toUpperCase() + name.slice(1), path: m[2], group, find: ` ${name} ${m[2]} ${group} ${ALSO[m[2]] || ''}`.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ') }); } }
  $('#total').textContent = all.length; let many = 12;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt()};`);
  const first = ['systems/android.md', 'systems/kde.md', 'uses/browser.md', 'uses/watch.md', 'themes/vscode.md', 'games/inventory.md', 'devices/coffee-machine.md', 'places/bakery.md', 'uses/shop.md', 'languages/swiftui.md', 'parts/stepper.md', 'situations/one-hand.md'];
  const rank = (g, words) => words.reduce((n, w) => n + (g.find.includes(` ${w} `) ? 2 : 0) + (g.find.includes(' ' + w) ? 1 : 0), 0);
  const list = () => { const words = $('#q').value.toLowerCase().split(/\s+/).filter(Boolean), hits = words.length ? all.filter((g) => words.every((w) => g.find.includes(w))).sort((a, b) => rank(b, words) - rank(a, words)) : [...first.map((p) => all.find((g) => g.path === p)).filter(Boolean), ...all.filter((g) => !first.includes(g.path))];
    $('#list').innerHTML = hits.slice(0, many).map((g) => `<a class="st-row" href="https://github.com/ethembeldagli/stretch/blob/main/${esc(g.path)}"><span><b class="st-title">${esc(g.name)}</b><p>${esc(g.group)}</p></span></a>`).join('');
    $('#more').hidden = hits.length <= many; $('#none').innerHTML = hits.length ? '' : 'No guide with that name. The prompt still works: it has <a href="https://github.com/ethembeldagli/stretch/blob/main/anything.md">a guide for anything else</a>.'; };
  $('#q').oninput = () => { many = 12; list(); }; $('#more').onclick = () => { const at = many; many += 24; list(); $('#list').children[at]?.focus(); }; list();
}).catch(() => { $('#none').innerHTML = 'The list didn\'t load. <a href="https://github.com/ethembeldagli/stretch/blob/main/GUIDES.md">Open it on GitHub</a>.'; });

/* the bar at the top, and the buttons beside the tabs leave while reading on */
let before = scrollY, due = false; const bar = $('.reading'), head = $('.top');
const read = () => { due = false; const y = clamp(scrollY, 0, root.scrollHeight - innerHeight); bar.style.setProperty('--p', y / Math.max(1, root.scrollHeight - innerHeight)); if (Math.abs(y - before) > 6) { head.classList.toggle('is-down', y > before && y > 160); before = y; } };
addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(read); } }, { passive: true });

/* the section on screen is the chosen one at the top; none at the start of the page */
const nav = $('.top .st-tabs'), here = new Set(), seen = new IntersectionObserver((l) => { for (const e of l) e.isIntersecting ? here.add(e.target.id) : here.delete(e.target.id); for (const a of nav.querySelectorAll('a')) here.has(a.hash.slice(1)) ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }, { rootMargin: '-45% 0px -50%' });
for (const s of document.querySelectorAll('section')) seen.observe(s);
