// Buscador de resúmenes: palabras, comienzos de palabra, errores al escribir, y temas con sus otros nombres. Prueba: tools/test-app-buscar.mjs
const STOP = new Set('de del la las el los y e o u en a al con por para sin un una lo que resumen resumenes apuntes sobre tema temas pdf'.split(' '));
const KIN = [['Biología', 'Anatomía'], ['Álgebra', 'Aritmética', 'Geometría', 'Trigonometría', 'Cálculo Diferencial', 'Álgebra Lineal'], ['Física', 'Química']];
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(), words = s => norm(s).split(' ').filter(Boolean), bag = s => new Set(words(s).filter(w => !STOP.has(w)));
const kin = (a, b) => a === b || KIN.some(g => g.includes(a) && g.includes(b));
// Letras cambiadas, de más, de menos o al revés entre dos palabras; se corta al pasar de max.
export function dist(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1; let p2 = null, p = Array.from({length: b.length + 1}, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (p2 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1); } if (Math.min(...c) > max) return max + 1; p2 = p; p = c; }
  return p[b.length];
}
const near = (q, t) => { const m = q.length > 7 ? 2 : 1; return q.length > 4 && t.length > 3 && dist(q, t, m) <= m; };
export function index(items, T) {
  const ideas = [...T.temas.flatMap(t => [t.tema, ...t.claves].map(p => ({tema: t.tema, p: norm(p)}))), ...Object.entries(T.cursos).flatMap(([c, l]) => [c, ...l].map(p => ({curso: c, p: norm(p)})))].filter(x => x.p);
  const docs = items.map(it => ({it, t: bag(it.t), m: bag([it.c, it.m, it.k, it.a, it.f?.replace(/\.[a-z0-9]+$/i, ''), it.d, it.y].join(' ')), n: ` ${norm(it.t)} `})); return {docs, ideas, vocab: [...new Set(docs.flatMap(d => [...d.t, ...d.m]))]};
}
function hits(ix, q) { // temas y cursos que nombra la búsqueda, con las palabras que explican
  const text = ` ${q.join(' ')} `; return ix.ideas.map(x => { const exact = text.includes(` ${x.p} `), one = !x.p.includes(' '), on = exact ? x.p.split(' ') : one ? [q.find(t => near(t, x.p) || x.curso && t.length > 3 && x.p.length > t.length && x.p.startsWith(t))] : []; return {...x, exact, on: q.flatMap((t, i) => on.includes(t) ? [i] : [])}; }).filter(x => x.on.length);
}
export function search(ix, text) {
  const n = norm(text); if (!n) return []; let q = n.split(' ').filter(t => !STOP.has(t)); if (!q.length) q = n.split(' ');
  const like = q.map(t => new Map([...ix.vocab.flatMap(w => w === t ? [] : t.length > 2 && w.startsWith(t) ? [[w, .75]] : near(t, w) ? [[w, .6]] : []), [t, 1]])), ideas = hits(ix, q);
  const l = ix.docs.map(d => {
    const got = new Set(); let s = d.n.includes(` ${n} `) ? 4 : 0;
    like.forEach((m, i) => { let best = 0; for (const [w, k] of m) best = Math.max(best, d.t.has(w) ? 3 * k : d.m.has(w) ? 1.5 * k : 0); if (best) { got.add(i); s += best; } });
    for (const x of ideas) { const same = x.tema ? d.it.m === x.tema : d.it.c === x.curso; if (same) { s += x.tema ? x.exact ? 3 : 2.2 : 2; x.on.forEach(i => got.add(i)); } else if (x.curso && kin(d.it.c, x.curso)) s += .4; }
    return {it: d.it, s, k: got.size / q.length};
  }).filter(r => r.k > 0), full = l.some(r => r.k === 1);
  return l.filter(r => full ? r.k === 1 : r.k >= .5).sort((a, b) => b.s - a.s || (b.it.likes || 0) - (a.it.likes || 0) || a.it.t.localeCompare(b.it.t, 'es')).map(r => r.it);
}
export function similar(ix, it, n) {
  const own = new Set(words(it.t).filter(w => w.length > 3 && !STOP.has(w)));
  return ix.docs.filter(d => d.it.id !== it.id).map(({it: x, t}) => ({x, s: (it.m && x.m === it.m ? 5 : 0) + (x.c === it.c ? 3 : kin(x.c, it.c) ? .8 : 0) + Math.min([...t].filter(w => own.has(w)).length, 3) * 1.2 + (it.a && x.a === it.a ? 1.2 : 0) + (x.k === it.k ? .4 : 0) + Math.min(x.likes || 0, 20) * .05})).filter(r => r.s >= 3).sort((a, b) => b.s - a.s || a.x.t.localeCompare(b.x.t, 'es')).slice(0, n).map(r => r.x);
}
