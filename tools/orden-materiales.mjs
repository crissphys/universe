// Deja cada ciclo de materiales en el orden del temario: semana, parte y tema; problemas, claves y referencias al final de su parte.
//   node tools/orden-materiales.mjs       lo llama build-app-datos.mjs; correrlo solo después de build-app-basico.py
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import assert from 'node:assert/strict';

const D = resolve(import.meta.dirname, '../app/datos/materiales'), BAS = resolve(D, '../../basico.json'), lee = f => JSON.parse(readFileSync(f, 'utf8'));
const ROM = { i: 1, ii: 2, iii: 3, iv: 4, v: 5 }, VACIAS = new Set('de del la las el los y e en a con para por un una al sem semana teoria'.split(' '));
const palabras = t => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/^\W*(semana\s*)?\d+\s*[-. ]\s*\d?\s*/, '').split(/[^a-z0-9]+/).filter(x => x && !VACIAS.has(x)).map(x => String(ROM[x] || x));
const base = t => palabras(t).filter(x => !/^\d+$/.test(x)); // el tema sin su número: «Enlace químico I» y «II» son el mismo
const AUX = /problema|resoluci[oó]n \d|referencia|retroaliment|recuperaci|solucion|claves|formulario|bibliograf|preguntas dirigidas|ejercicio/i;
const parte = i => { if (i.p) return +i.p || 0; const m = i.w && i.t.match(new RegExp(`(?:^|semana\\s*|\\s)0?${i.w}\\s?[-. ]\\s?([1-4])(?!\\d)`, 'i')); return m ? +m[1] : 0; };
// Dónde cae un tema en los ciclos PRE que sí traen parte
export function temario(items) {
  const L = items.filter(i => i.k === 'clase' && i.w && parte(i)).map(i => ({ c: i.c, n: i.w * 10 + parte(i), s: base(i.t) }));
  return i => { const a = base(i.t); let mejor = .59, n = 9999; for (const x of L) if (x.c === i.c && !(Math.abs(x.n / 10 - i.w) > 5)) { const u = new Set([...a, ...x.s]).size, v = a.filter(y => x.s.includes(y)).length, j = v && Math.max(v / u, .6 * (v === Math.min(a.length, x.s.length))); if (j > mejor) { mejor = j; n = x.n; } } return n; };
}
// hermanos: los otros ciclos del mismo programa; de ahí sale el lugar de un tema que llegó sin semana
export function ordena(items, donde, hermanos = []) {
  const uno = new Map(), junto = (i, q) => { const x = `${i.c}|${i.w}|${base(i.t).join(' ')}`; if (!uno.has(x)) uno.set(x, q); return uno.get(x); };
  const k = new Map(items.map((i, q) => { const w = i.w || i.k === 'clase' && hermanos.find(h => h.c === i.c && h.w && palabras(h.t).join() === palabras(i.t).join())?.w || 99, cl = i.k === 'clase'; return [i, [w, cl ? 0 : 1, parte(i), cl && w < 99 && AUX.test(i.t) ? 1 : 0, cl && w < 99 ? donde(i) : 0, cl ? junto(i, q) : q, cl ? palabras(i.t).join(' ') : '', q]]; }));
  // En una semana con partes, los problemas de toda la semana van después de la última
  for (const [i, x] of k) if (x[3] && !x[2]) x[2] = 9;
  return [...items].sort((a, b) => { const x = k.get(a), y = k.get(b); for (let q = 0; q < x.length; q++) { const d = typeof x[q] === 'string' ? x[q].localeCompare(y[q], 'es', { numeric: true }) : x[q] - y[q]; if (d) return d; } return 0; });
}
export function ordenaTodo() {
  const F = readdirSync(D).map(f => [f, lee(join(D, f))]), donde = temario(['pre-2027-1.json', 'pre-2026-2.json'].flatMap(f => F.find(x => x[0] === f)[1].items)), b = lee(BAS);
  for (const [f, m] of F) { m.items = ordena(m.items, donde); writeFileSync(join(D, f), JSON.stringify(m)); }
  const todos = Object.values(b.cycles).flat(); for (const y in b.cycles) b.cycles[y] = ordena(b.cycles[y], donde, todos); writeFileSync(BAS, JSON.stringify(b));
}
if (resolve(process.argv[1] || '') === import.meta.filename) {
  const x = (t, w, p) => ({ c: 'Química', k: 'clase', t, w, ...(p && { p }) }), don = temario([x('Números cuánticos', 3, 1), x('Configuración electrónica', 3, 2)]);
  assert.deepEqual(ordena([x('Problemas semana 3', 3), x('Sem - Configuración Electrónica', 3), x('Sem - Números Cuánticos', 3), x('Semana 2-2 b', 2), x('Semana 2-1 z', 2)], don).map(i => i.t), ['Semana 2-1 z', 'Semana 2-2 b', 'Sem - Números Cuánticos', 'Sem - Configuración Electrónica', 'Problemas semana 3']);
  ordenaTodo(); console.log('materiales en orden');
}
