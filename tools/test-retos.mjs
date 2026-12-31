// Retos y práctica: servidor (functions/api/reto.js, functions/r) con R2 de mentira, y la lógica de la ronda diaria. node tools/test-retos.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {onRequest} from '../functions/api/reto.js';
import {onRequestGet} from '../functions/r/[code].js';
import {ronda, pools, semana, N} from '../assets/app/hoy.js';
import {dayN, iso, streak, review, due} from '../assets/app/progreso.js';
import {EXAMS} from '../simulacrosuni/exams.js';
const M = new Map(); let e = 0; const cubo = {async get(k) { const o = M.get(k); await null; return o ? {etag: o.e, json: async () => JSON.parse(o.v)} : null; }, async put(k, v, {onlyIf} = {}) { await null; if (onlyIf && M.get(k)?.e !== onlyIf.etagMatches) return null; M.set(k, {v, e: ++e}); return {}; }}, env = {RESUMENES_BUCKET: cubo};
const pide = async (b, ip = '1', en = env) => { const g = typeof b === 'string', r = await onRequest({env: en, request: new Request('https://x.pe/api/reto' + (g ? b : ''), {headers: {'CF-Connecting-IP': ip}, ...(!g && {method: 'POST', body: JSON.stringify(b)})})}); return [r.status, await r.json()]; };
const A = 'aaaaaaaaa1', B = 'bbbbbbbbb2', q = ['uni-2026-1/matematica:5', 'uni-2025-2/matematica:6'];
assert.equal((await pide({a: 'crea', k: A, q}, '1', {}))[0], 503); for (const x of [{}, {q: []}, {q: ['x']}, {q: [q[0], q[0]]}, {q: Array(21).fill(q[0])}, {s: '../x'}, {z: {b: []}}, {z: {b: [{t: 'p', x: 'a'}], o: ['1'], k: 0}}]) assert.equal((await pide({a: 'crea', k: A, ...x}, 'm' + Math.random()))[0], 400, JSON.stringify(x));
const [, {i}] = await pide({a: 'crea', k: A, de: '<b>Ana</b>', t: 'Matemática', q}, '2'); assert.match(i, /^[a-z0-9]{5}$/);
let [s, v] = await pide(`?i=${i}&k=${A}`); assert.equal(s, 200); assert.equal(v.mio, true); assert.equal(v.de, 'bAna/b'); assert.ok(!('k' in v)); assert.equal(v.n, 2);
for (const x of [{r: '1'}, {r: '12'}, {ok: 1, p: 1, m: 1}, {r: '11', ms: -1}]) assert.equal((await pide({a: 'responde', i, k: B, ms: 5, ...x}))[0], 400); assert.equal((await pide({a: 'responde', i: 'zzzzz', k: B, ms: 5, r: '11'}))[0], 404);
assert.deepEqual(await pide({a: 'responde', i, k: B, de: 'Luis', ms: 9000, r: '10'}), [200, {ok: true}]); assert.equal((await pide({a: 'responde', i, k: B, de: 'Luis', ms: 1, r: '11'}))[1].ya, true);
await Promise.all([1, 2, 3, 4].map(n => pide({a: 'responde', i, k: 'cccccccc0' + n, de: 'P' + n, ms: n, r: '11'}, 'z' + n))); [, v] = await pide(`?i=${i}&k=${B}`); assert.equal(v.r.length, 5); assert.equal(v.mio, false); assert.deepEqual(v.r.filter(x => x.yo).map(x => [x.de, x.r]), [['Luis', '10']]); assert.ok(!JSON.stringify(v).includes(A) && !JSON.stringify(v).includes('cccc'));
const [, sim] = await pide({a: 'crea', k: A, de: 'Ana', t: 'Sim', s: 'uni-2026-1/matematica'}, '3'); assert.equal((await pide({a: 'responde', i: sim.i, k: B, de: 'L', ms: 1, ok: 30, p: 412.5, m: 600}))[0], 200); assert.equal((await pide({a: 'responde', i: sim.i, k: A, ms: 1, r: '1'}))[0], 400);
const [, z] = await pide({a: 'crea', k: A, de: 'Ana', t: 'Mía', z: {c: 'Física', b: [{t: 'p', x: 'Si <img onerror=1> a'}, {t: 'g', x: 'javascript:1'}], o: ['1', '', '\\(3\\)'], k: 2}}, '4'); [, v] = await pide(`?i=${z.i}&k=${B}`); assert.deepEqual([v.z.o, v.z.k, v.z.b.length], [['1', '3'], 1, 1]);
const pre = async (c, en = env) => { const r = await onRequestGet({params: {code: c}, env: en, request: new Request('https://x.pe/r/' + c)}); return [r.status, r.status === 200 ? await r.text() : r.headers.get('Location')]; }; assert.match((await pre(i))[1], /bAna\/b te retó.*Matemática, 2 preguntas/s); assert.equal((await pre('<x>'))[0], 302); assert.equal((await pre('zzzzz', {}))[0], 200);
// ronda diaria
const temas = JSON.parse(readFileSync(new URL('../assets/app/datos/temas.json', import.meta.url))), has = id => { const [r, n] = id.split(':'), [a, b] = r.split('/'), t = EXAMS.find(y => y.id === a)?.tests.find(y => y.id === b); return t && n >= 1 && n <= t.count; }; assert.ok(Object.values(temas).flatMap(c => Object.values(c).flat()).every(has));
for (const [via, cycle] of [['uni'], ['cepre', 'pre'], ['cepre', 'ien'], ['cepre', 'intensivo']]) for (let d = 0; d < 40; d++) for (const n of [0, 1]) { const x = {day: iso(dayN('2026-12-30') + d), n, via, cycle, week: 1 + d % 20, temas, EXAMS}, l = ronda(x); assert.equal(new Set(l).size, N); assert.ok(l.every(has)); assert.ok(new Set(l.map(y => y.split(':')[0])).size <= 5); assert.deepEqual(l, ronda(x)); }
const near = new Set(pools({via: 'cepre', cycle: 'pre', week: 8, temas, EXAMS}).flat()); for (const c of Object.values(temas)) for (const [w, l] of Object.entries(c)) if (w > 8) for (const id of l) assert.ok(!near.has(id));
const w = {}; review(w, 'x', false, '2026-12-30'); assert.deepEqual(due(w, '2026-12-30'), []); assert.deepEqual(due(w, '2026-12-31'), ['x']); for (const d of ['2026-12-31', '2027-01-03', '2027-01-10']) review(w, 'x', true, d); assert.deepEqual(w, {}); assert.equal(streak({'2026-12-29': 1, '2026-12-30': 1}, '2026-12-30').run, 2); assert.equal(semana({'2026-12-28': 2}, '2026-12-30', iso, dayN)[0][2], true);
console.log('retos y práctica OK');
