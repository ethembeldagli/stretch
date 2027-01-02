// What the app does, with no design in it. Both versions load this same file. Made-up plants. MIT.
import { keep } from '../keep.js';
export const PLANTS = [
  { id: 'fern', name: 'Boston fern', price: 18, light: 'Shade', note: 'Likes damp air, such as a bathroom', stock: 6 }, { id: 'snake', name: 'Snake plant', price: 24, light: 'Any', note: 'Water it once a month', stock: 12 },
  { id: 'monstera', name: 'Monstera', price: 42, light: 'Bright', note: 'Grows big, needs space', stock: 3 }, { id: 'basil', name: 'Basil', price: 6, light: 'Bright', note: 'For the kitchen window', stock: 20 },
  { id: 'ivy', name: 'English ivy', price: 14, light: 'Shade', note: 'Hangs down from a shelf', stock: 0 }, { id: 'aloe', name: 'Aloe', price: 16, light: 'Bright', note: 'Hardly needs water', stock: 8 },
];
const kept = keep('example-plants', { cart: {} });
export const LIGHT = ['Any', 'Bright', 'Shade'];
export const money = (n) => '$' + n;
export const list = (light = '') => PLANTS.filter((p) => !light || p.light === light);
export const count = (id) => kept.get().cart[id] || 0;
export const setCount = (id, n) => { const p = PLANTS.find((x) => x.id === id), cart = { ...kept.get().cart }; n = Math.max(0, Math.min(p.stock, n)); if (n) cart[id] = n; else delete cart[id]; kept.set({ cart }); };
export const cart = () => PLANTS.filter((p) => count(p.id)).map((p) => ({ ...p, count: count(p.id) }));
export const total = () => cart().reduce((n, p) => n + p.price * p.count, 0);
export const order = () => kept.set({ cart: {} }); // nothing is really ordered
export const changed = kept.changed; // changed(draw) calls draw now and after every change
