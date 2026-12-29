import assert from 'node:assert/strict';
import {streak, review, due} from '../app/progreso.js';
const D = (...l) => Object.fromEntries(l.map(d => ['2026-12-' + String(d).padStart(2, '0'), 1])), run = (d, t) => streak(d, '2026-12-' + t).run;
assert.equal(run({}, '29'), 0);
assert.equal(run(D(27, 28, 29), '29'), 3);
assert.equal(run(D(27, 28), '29'), 2); // hoy pendiente
assert.equal(run(D(25, 26, 28, 29), '29'), 4); // un día libre
assert.equal(run(D(25, 26, 27), '29'), 3); // ayer libre, hoy pendiente
assert.equal(run(D(25, 26), '29'), 0); // dos días seguidos rompen
assert.equal(run(D(24, 26, 28, 29), '29'), 3); // el segundo día libre llega antes de 6 días
assert.equal(run(D(19, 21, 22, 23, 24, 25, 26, 28, 29), '29'), 9);
const w = {}; review(w, 'a', false, '2026-12-29'); assert.deepEqual(due(w, '2026-12-29'), []); assert.deepEqual(due(w, '2026-12-30'), ['a']);
review(w, 'a', true, '2026-12-30'); assert.equal(w.a.due, '2027-01-02'); review(w, 'a', true, '2027-01-02'); assert.equal(w.a.due, '2027-01-09'); review(w, 'a', true, '2027-01-09'); assert.deepEqual(w, {});
review(w, 'b', true, '2026-12-29'); assert.deepEqual(w, {});
console.log('progreso OK');
