// What the app does, with no design in it. Both versions load this same file. MIT.
const KEY = 'example-bills', start = [['Rent', 900, 'Ana', true], ['Electricity', 64.5, 'Ben', false], ['Internet', 30, 'Kim', false], ['Groceries', 82.2, 'Ana', false]];
let bills, told = () => {};
const read = () => { let kept; try { kept = JSON.parse(localStorage[KEY]); } catch {} bills = Array.isArray(kept) ? kept : start.map(([name, amount, who, paid], i) => ({ id: 'b' + i, name, amount, who, paid })); };
const save = () => { try { localStorage[KEY] = JSON.stringify(bills); } catch {} told(); };
read();
addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) { read(); told(); } }); // the other version changed something
export const PEOPLE = ['Ana', 'Ben', 'Kim'];
export const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const list = (show = 'all') => bills.filter((b) => show === 'all' || b.paid === (show === 'paid'));
export const left = () => bills.filter((b) => !b.paid).reduce((sum, b) => sum + b.amount, 0);
export const pay = (id, paid) => { const b = bills.find((x) => x.id === id); if (b) { b.paid = paid; save(); } };
export const remove = (id) => { bills = bills.filter((b) => b.id !== id); save(); };
// Returns what is wrong, or nothing when the bill was added.
export const add = (name, amount, who) => { name = name.trim(); const n = Number(amount); if (!name) return { name: 'Type a name' }; if (!(n > 0)) return { amount: 'Type an amount above 0' }; bills.push({ id: 'b' + Date.now().toString(36), name, amount: Math.round(n * 100) / 100, who, paid: false }); save(); };
export const changed = (fn) => { told = fn; fn(); };
