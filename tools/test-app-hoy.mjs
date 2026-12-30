import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ronda, pools, semana, N} from '../app/hoy.js';
import {dayN, iso} from '../app/progreso.js';
import {EXAMS} from '../app/datos/simulacros.js';
import {puntos} from '../functions/api/uso.js';
import {vuelven} from './uso.mjs';
globalThis.document = {addEventListener() {}}; const {junta} = await import('../app/nube.js');
const temas = JSON.parse(readFileSync(new URL('../app/datos/temas.json', import.meta.url))), has = id => { const [r, n] = id.split(':'), [e, t] = r.split('/'), x = EXAMS.find(y => y.id === e)?.tests.find(y => y.id === t); return x && n >= 1 && n <= x.count; }, tests = l => new Set(l.map(x => x.split(':')[0]));
// siempre 10 distintas, que existen, en pocas pruebas y las mismas todo el día
for (const via of ['uni', 'cepre', 'acad', 'otra']) for (const cycle of via === 'cepre' ? ['pre', 'basico', 'ien', 'intensivo'] : ['pre']) for (let d = 0; d < 40; d++) for (const n of [0, 1]) {
  const x = {day: iso(dayN('2026-12-30') + d), n, via, cycle, week: 1 + d % 20, temas, EXAMS}, l = ronda(x), w = `${via} ${cycle} ${x.day}`; assert.equal(new Set(l).size, N, w); assert.ok(l.every(has), w); assert.ok(tests(l).size <= 5, w); assert.deepEqual(l, ronda(x), w);
}
// las del Pre no se adelantan al sílabo
const near = new Set(pools({via: 'cepre', cycle: 'pre', week: 8, temas, EXAMS}).flat()); for (const c of Object.values(temas)) for (const [w, l] of Object.entries(c)) if (w > 8) for (const id of l) assert.ok(!near.has(id));
// primero las falladas que tocan hoy, hasta 4
const wrong = Object.fromEntries([1, 2, 3, 4, 5, 6].map(i => [`uni-2025-2/matematica:${i}`, {step: 0, due: '2026-12-30'}])), r = ronda({day: '2026-12-30', wrong, via: 'uni', temas, EXAMS}); assert.deepEqual(r.slice(0, 4), Object.keys(wrong).slice(0, 4)); assert.equal(r.length, N);
const w = semana({'2026-12-28': 2}, '2026-12-30', iso, dayN); assert.deepEqual(w[0], ['L', '2026-12-28', true, false]); assert.equal(w.findIndex(x => x[3]), 2);
// avance en la cuenta: nada se pierde y lo ya superado no vuelve
const A = {s: {t: 9, days: {a: 2}, wrong: {x: {due: '1'}}, topics: {1: ['fis']}, best: 3, mins: 5, via: 'uni', taken: {}}, e: {u: {m: {start: 1, end: 5}}}}, B = {s: {t: 4, days: {a: 1, b: 1}, wrong: {y: {due: '1'}}, topics: {1: ['qui']}, best: 7, mins: 2, via: 'cepre'}, e: {u: {m: {start: 1}, f: {start: 2, end: 3}}}};
const j = junta(A, B, 6); assert.deepEqual([j.s.days, j.s.best, j.s.mins, j.s.via], [{a: 2, b: 1}, 7, 5, 'uni']); assert.deepEqual(Object.keys(j.s.wrong), ['x']); assert.deepEqual(Object.keys(junta(A, B, 1).s.wrong).sort(), ['x', 'y']); assert.deepEqual(j.s.topics[1].sort(), ['fis', 'qui']); assert.equal(j.e.u.m.end, 5); assert.equal(j.e.u.f.end, 3); assert.equal(junta(A, null), A); assert.equal(junta(B, A).s.via, 'uni');
// medición: solo lo conocido y sin datos personales
const p = puntos({id: 'a'.repeat(16), d0: '2026-12-30', via: 'uni', ciclo: '<x>', q: [{ev: 'abre', x: 'web', d: '2026-12-31', k: 1, n: 1}, {ev: 'otro', d: '2026-12-31'}, {ev: 'pantalla', x: 'a@b.com', d: '2026-12-31', k: 1, n: 1e9}]}); assert.equal(p.length, 2); assert.deepEqual(p[0], {indexes: ['a'.repeat(16)], blobs: ['abre', 'web', 'uni', '', '2026-12-30', '2026-12-31'], doubles: [1, 1]}); assert.equal(p[1].blobs[1], 'abcom'); assert.equal(p[1].doubles[1], 86400); assert.equal(puntos({id: 'x', q: []}), null);
assert.deepEqual(vuelven([{llegada: 'L', dia: 0, total: 4}, {llegada: 'L', dia: 1, total: 1}])[0], {llegada: 'L', nuevos: 4, 'día 1': '25 %', 'día 3': '0 %', 'día 7': '0 %', 'día 14': '0 %', 'día 30': '0 %'});
console.log('hoy, avance y medición ok');
