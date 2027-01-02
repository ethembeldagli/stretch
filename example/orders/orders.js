// What the app does, with no design in it. Both versions load this same file. Made-up orders. MIT.
import { keep } from '../keep.js';
const row = (id, who, what, total, day, state) => ({ id, who, what, total, day, state });
const kept = keep('example-orders', { orders: [
  row(1041, 'Mia Hart', 'Walnut desk', 420, '2026-12-21', 'Sent'), row(1042, 'Omar Aziz', 'Desk lamp', 58, '2026-12-22', 'Waiting'), row(1043, 'Lena Fox', 'Office chair', 235, '2026-12-22', 'Sent'),
  row(1044, 'Jon Park', 'Bookshelf', 180, '2026-12-23', 'Waiting'), row(1045, 'Sara Lind', 'Desk lamp, 2', 116, '2026-12-24', 'Returned'), row(1046, 'Theo Brandt', 'Walnut desk', 420, '2026-12-26', 'Waiting'),
  row(1047, 'Ines Costa', 'Coat rack', 64, '2026-12-27', 'Sent'), row(1048, 'Ravi Nair', 'Office chair, 2', 470, '2026-12-27', 'Waiting'), row(1049, 'Nora Bell', 'Side table', 95, '2026-12-27', 'Sent'),
] });
export const STATES = ['Waiting', 'Sent', 'Returned'];
export const COLUMNS = [['id', 'Order'], ['who', 'Customer'], ['what', 'Item'], ['day', 'Date'], ['total', 'Total'], ['state', 'State']];
export const money = (n) => '$' + n.toLocaleString('en-US');
export const date = (day) => new Date(day + 'T12:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
// find: words in the customer, item or number. state: one of STATES or ''. by: a column key. down: biggest or latest first.
export const list = ({ find = '', state = '', by = 'day', down = true } = {}) => kept.get().orders.filter((o) => (!state || o.state === state) && `${o.id} ${o.who} ${o.what}`.toLowerCase().includes(find.trim().toLowerCase()))
  .sort((a, b) => (typeof a[by] === 'number' ? a[by] - b[by] : a[by].localeCompare(b[by])) * (down ? -1 : 1));
export const numbers = () => { const all = kept.get().orders, sold = all.filter((o) => o.state !== 'Returned'); return { orders: all.length, waiting: all.filter((o) => o.state === 'Waiting').length, sales: sold.reduce((n, o) => n + o.total, 0) }; };
// Sales for each of the seven days from December 21, without returned orders: [{ day, total }]
export const week = () => Array.from({ length: 7 }, (_, i) => { const day = '2026-12-' + (21 + i); return { day, total: kept.get().orders.filter((o) => o.day === day && o.state !== 'Returned').reduce((n, o) => n + o.total, 0) }; });
export const setState = (id, state) => kept.set({ orders: kept.get().orders.map((o) => o.id === id ? { ...o, state } : o) });
export const changed = kept.changed; // changed(draw) calls draw now and after every change
