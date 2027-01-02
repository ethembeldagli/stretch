// Keeps an example's data on this device, and tells the other version when something changed. MIT.
export function keep(key, start) {
  let data, told = () => {}; const fresh = () => structuredClone(start);
  const read = () => { try { data = { ...fresh(), ...JSON.parse(localStorage[key] || '{}') }; } catch { data = fresh(); } }; read();
  addEventListener('storage', (e) => { if (e.key === key || e.key === null) { read(); told(); } });
  return { get: () => data, set(change) { Object.assign(data, change); try { localStorage[key] = JSON.stringify(data); } catch {} told(); }, changed(fn) { told = fn; fn(); } };
}
