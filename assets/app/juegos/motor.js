// El motor de ajedrez Lozza 12 (assets/app/lib/lozza.js; licencia en lozza-LICENCE.txt; github.com/op12no2/lozza) en su propio hilo. Las consultas van de una en una.
let w, fin = null, cola = Promise.resolve();
function abre() { if (w) return; w = new Worker('/assets/app/lib/lozza.js'); const l = {}; w.onerror = e => { const f = fin; fin = null; w.terminate(); w = null; f?.no(new Error(e.message || 'motor')); };
  w.onmessage = e => { const t = String(e.data), i = t.match(/ multipv (\d+) score (cp|mate) (-?\d+).* pv (\S+)/) || t.match(/^()info depth.* score (cp|mate) (-?\d+).* pv (\S+)/); if (i) { l[i[1] || 1] = {cp: i[2] === 'cp' ? +i[3] : +i[3] > 0 ? 3000 : -3000, m: i[4]}; return; } const b = t.match(/^bestmove (\S+)/); if (b && fin) { const f = fin, o = Object.keys(l).map(k => l[k]); for (const k in l) delete l[k]; fin = null; f.ok({m: b[1], cp: o[0]?.cp ?? 0, cp2: o[1]?.cp, l: o}); } }; }
// vive(): si ya no hace falta, no se calcula y vuelve null
export const piensa = (m, ir, n, vive = () => true) => cola = cola.catch(() => {}).then(() => !vive() ? null : new Promise((ok, no) => { abre(); fin = {ok, no}; w.postMessage('setoption name MultiPV value ' + n); w.postMessage('position startpos' + (m.length ? ' moves ' + m.join(' ') : '')); w.postMessage('go ' + ir); }));
export const cierra = () => { w?.terminate(); w = null; fin?.ok(null); fin = null; };
