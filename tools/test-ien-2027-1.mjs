// Run: node tools/test-ien-2027-1.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
await import('../admision/assets/ien.js');
const { stats, byCareer } = globalThis.UniverseIEN;

const s = stats([['a', 'A', 0, 100, -1], ['b', 'B', 0, 300, 0], ['c', 'C', 0, null, -1], ['d', 'D', 0, 200, -1]]);
assert.deepEqual([s.total, s.present, s.absent, s.admitted, s.mean, s.median, s.max, s.min], [4, 3, 1, 1, 200, 200, 300, 100]);
// Arquitectura: el corte sale del puntaje final, no del examen.
assert.equal(byCareer([['e', 'E', 0, 200, 0, 100, 300]])[0].min, 300);

const D = JSON.parse(readFileSync(new URL('../admision/assets/ien-2027-1.json', import.meta.url)));
const all = stats(D.rows), careers = byCareer(D.rows);
assert.equal(all.total, 6023);
assert.equal(all.present + all.absent, all.total);
assert.equal(careers.reduce((n, g) => n + g.n, 0), all.admitted);
assert(careers.every((g) => g.min <= g.mean && g.mean <= g.max && g.max <= 600));
assert.equal(D.rows.filter((r) => r[2] === 3 && r[4] >= 0).length, 0, 'un «interesado» no ingresa');
console.log('ok', { ...all, values: undefined }, careers.length, 'carreras');
