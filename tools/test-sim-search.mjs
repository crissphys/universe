// Comprueba el buscador de simulacros: node tools/test-sim-search.mjs
import assert from 'node:assert/strict';
import { EXAMS, searchText, norm } from '../simulacrosuni/exams.js';

const all = EXAMS.flatMap(e => e.tests.map(t => [`${e.id}/${t.id}`, norm(searchText(e, t))]));
const find = q => all.filter(([, h]) => norm(q).split(/\s+/).every(w => h.includes(' ' + w))).map(([id]) => id);

assert.equal(find('simulacro').length, all.length);
assert.deepEqual(find('admisión 2026-1 matemática').filter(id => id.endsWith('/matematica')), ['uni-2026-1/matematica']);
for (const q of ['5pc 2024-2', '5.ª PC 2024-2', 'quinta 2024-2']) assert.ok(find(q).includes('pc5/2024-2'), q);
for (const q of ['6pc 2024-2', '6.ª PC 2024-2', 'sexta 2024-2']) assert.deepEqual(find(q), ['pc6/2024-2'], q);
assert.deepEqual(find('ien'), ['ien-2027/simulacro', 'ien/2026-1', 'ien/2025-1', 'ien/2024-1']);
assert.ok(find('primera práctica intensivo').includes('intensivo-2027-1/pc1-p'));
assert.ok(find('segundo simulacro').includes('uni-2026-2-s2/simulacro'));
assert.equal(find('zzz').length, 0);
console.log(`buscador ok · ${all.length} pruebas`);
