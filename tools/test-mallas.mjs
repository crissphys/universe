// Los cursos por carrera y ciclo que ofrece el planificador.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const J = f => JSON.parse(readFileSync(new URL(`../assets/app/datos/${f}.json`, import.meta.url))), M = J('mallas'), sin = Object.keys(M).filter(k => !M[k].c.length);
assert.equal(Object.keys(M).length, 34); assert.deepEqual(sin.sort(), ['I4', 'L5']); // la UNI aún no publica estas dos
for (const [k, m] of Object.entries(M)) {
  assert.ok(m.n && /^F[A-Z]+$/.test(m.f)); if (sin.includes(k)) continue; assert.equal(m.c.length, 10, k); assert.match(m.plan, /^20\d\d(-[12])?$/);
  const all = m.c.flat(); assert.equal(new Set(all.map(x => x.toLowerCase())).size, all.length, k + ' repite un curso');
  for (const l of m.c) assert.ok(l.length); for (const x of all) { assert.ok(x.length <= 70 && x.trim() === x && !/[—–;<>"]|\s\s/.test(x), x); }
}
console.log('mallas OK');
