// Stretch: sounds you can feel, with vibration on phones and rumble on controllers. Made on the spot, no audio files. MIT.
// On by default: init() from stretch.js starts it. Without stretch.js: import { sounds } from './sound.js'; sounds();
// sounds(false) from a switch turns it off, and that is remembered. <html data-sound="off"> keeps a whole page silent.
// play('done') when something worked. Names: press, pop, on, off, tick, big, open, close, note, done, wrong. Put data-quiet on a part that should stay silent.
let ctx, out, hiss, on = false, ready = false, finger = false, streak = 0, last = 0, lastTick = 0;
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24], up = (n) => 2 ** (SCALE[Math.max(0, Math.min(SCALE.length - 1, n))] / 12); // any two of these sound good together
const keep = (v) => { try { if (v === undefined) return localStorage.stretchSound !== 'off'; localStorage.stretchSound = v ? 'on' : 'off'; } catch { return true; } };

function wake() {
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: 'interactive' }); const soft = ctx.createBiquadFilter(), even = ctx.createDynamicsCompressor(); soft.type = 'lowpass'; soft.frequency.value = 7000;
    out = ctx.createGain(); out.gain.value = .5; out.connect(soft).connect(even).connect(ctx.destination);
    hiss = ctx.createBuffer(1, ctx.sampleRate * .3, ctx.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state !== 'running') ctx.resume();
}
const shape = (t, len, loud) => { const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + len); g.connect(out); return g; };
// a tone from one pitch to another
const tone = (from, to, len, loud, late = 0, type = 'sine') => { const t = ctx.currentTime + late, o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len * .6); o.connect(shape(t, len, loud)); o.start(t); o.stop(t + len + .02); };
// a short touch of noise, which makes it feel like a real thing
const click = (pitch, len, loud, late = 0) => { const t = ctx.currentTime + late, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); s.buffer = hiss; f.type = 'bandpass'; f.frequency.value = pitch; f.Q.value = 1.4; s.connect(f).connect(shape(t, len, loud)); s.start(t, Math.random() * .1, len + .02); };

const SOUNDS = {
  press: () => { click(1500, .03, .32); tone(210, 130, .07, .3); },
  pop: (k) => { tone(430 * k, 680 * k, .09, .24); click(3200, .015, .1); },
  on: () => { click(2400, .02, .2); tone(440, 470, .09, .2); tone(660, 700, .16, .22, .055); },
  off: () => { click(1500, .02, .2); tone(560, 530, .09, .18); tone(390, 350, .15, .2, .055); },
  tick: (k) => { click(2600 * k ** .4, .016, .24); tone(520 * k, 480 * k, .035, .14); },
  big: (k) => { tone(150, 62, .24, .5); click(1100, .04, .3); tone(523 * k, 530 * k, .3, .13, .04); tone(784 * k, 790 * k, .36, .1, .09); },
  open: () => { click(900, .12, .1); tone(260, 520, .16, .17); },
  close: () => { click(700, .09, .08); tone(460, 230, .14, .15); },
  note: () => { tone(784, 784, .22, .13); tone(1175, 1175, .34, .12, .085); },
  done: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .3 + i * .06, .14, i * .065)),
  wrong: () => { tone(190, 165, .13, .26, 0, 'triangle'); tone(165, 140, .2, .26, .12, 'triangle'); },
};
// milliseconds of vibration, and how strong a controller rumbles
const BUZZ = { press: [9, .25], pop: [5, .15], on: [14, .4], off: [9, .25], big: [24, .8], tick: [5, .15], open: [8, .2], close: [6, .15], note: [[10, 60, 10], .3], done: [[10, 50, 10, 50, 20], .6], wrong: [[24, 50, 24], .8] };
function touch(name) {
  const [ms, force] = BUZZ[name];
  if (document.documentElement.dataset.input === 'pad') { for (const p of navigator.getGamepads?.() ?? []) p?.vibrationActuator?.playEffect?.('dual-rumble', { duration: Math.max(24, [].concat(ms).reduce((a, b) => a + b)), weakMagnitude: force, strongMagnitude: force * .5 }).catch(() => {}); }
  else if (finger) navigator.vibrate?.(ms);
}
export function play(name, pitch = 1) { if (!on || document.hidden || !SOUNDS[name] || navigator.userActivation?.hasBeenActive === false) return; /* browsers stay silent until the first press */ wake(); SOUNDS[name](pitch); touch(name); }

// presses that follow each other quickly climb the scale, and start again after a pause
const climb = () => { const t = performance.now(); streak = t - last < 650 ? streak + 1 : 0; last = t; return up(streak > 10 ? 5 + streak % 6 : streak); };
const loud = (e) => e.target instanceof Element && !e.target.closest('[data-quiet]');
const button = (e) => loud(e) && e.target.closest('button,summary,a.st-btn,a.st-hero,[role=menuitem]');
function listen() {
  if (ready) return; ready = true; const hear = (type, fn) => addEventListener(type, fn, { capture: true, passive: true });
  hear('pointerdown', (e) => { finger = e.pointerType !== 'mouse'; if (on) wake(); const b = button(e); if (b && !b.disabled) play('press'); });
  hear('click', (e) => { const b = button(e); if (b) play(b.matches('.st-hero') ? 'big' : 'pop', climb()); });
  hear('change', (e) => { const i = e.target; if (!loud(e)) return; if (i.type === 'checkbox') play(i.checked ? 'on' : 'off'); else if (i.type === 'radio') play('tick', up([...(i.closest('.st-seg,fieldset') ?? document).querySelectorAll('input[type=radio]')].indexOf(i))); });
  hear('input', (e) => { const i = e.target; if (i.type !== 'range' || !loud(e)) return; const min = +i.min || 0, at = (i.value - min) / ((+(i.max || 100) - min) || 1), t = performance.now(), notch = Math.round(at * 24); if (i.notch === notch || t - lastTick < 28) return; i.notch = notch; lastTick = t; play('tick', .8 + at); });
  hear('invalid', () => { const t = performance.now(); if (t - lastTick > 200) { lastTick = t; play('wrong'); } });
  hear('toggle', (e) => { if (e.target.matches?.('dialog,[popover]') && loud(e)) play(e.newState === 'open' ? 'open' : 'close'); });
  if (self === top) { // changing the window size: a click for every 32 px, higher when wider, and a soft thud when it stops
    let w = innerWidth, h = innerHeight, rest; const still = matchMedia('(pointer: coarse)'); // on touch, height also changes when the keyboard or address bar moves, so only width counts
    hear('resize', () => {
      const dw = Math.abs(innerWidth - w), dh = still.matches ? 0 : Math.abs(innerHeight - h), t = performance.now(); if (dw < 32 && dh < 32 || t - lastTick < 28) return;
      w = innerWidth; h = innerHeight; lastTick = t; play('tick', up(Math.round((w - 320) / 160))); clearTimeout(rest); rest = setTimeout(() => play('press'), 180);
    });
  }
  new MutationObserver((list) => { for (const m of list) for (const n of m.addedNodes) if (n.matches?.('.st-toast,.toast')) play('note'); }).observe(document.body, { childList: true });
}
addEventListener('storage', (e) => { if (e.key === 'stretchSound' && ready) on = keep(); }); // a switch in another tab or frame counts here too
// sounds(true) or sounds(false) switches them, sounds() uses what was chosen before, or on. Returns whether they are on.
export function sounds(want) { const first = want === undefined; on = (first ? keep() : !!want) && document.documentElement.dataset.sound !== 'off'; if (!first) keep(on); listen(); if (on && !first) play('done'); return on; }
