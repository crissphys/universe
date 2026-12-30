// El enlace de un reto: ida y vuelta, nombres raros, vista previa y el servidor que guarda quién respondió.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { EXAMS } from '../app/datos/simulacros.js';
import { enlace, lee, ruta, previa } from '../app/enlace.js';
import { onRequest } from '../functions/api/reto.js';
const i = 'abcde12345', vuelve = r => lee(new URL('https://x.pe' + enlace(r)));
for (const r of [{e: 'uni-2026-1', t: 'matematica', n: 5, de: 'Ana', i}, {e: 'uni-2026-1', t: 'matematica', de: 'José Luis', i}, {e: 'uni-2026-1', t: 'matematica', de: 'Ana', i, p: 300}, {z: 'z/aB-_9', de: 'Ñ & "co"', i}, {c: 'q-1', de: '', i}]) {
  const v = vuelve(r.z ? {...r, z: r.z.slice(2)} : r); assert.deepEqual(v, r.z ? {...r, z: r.z.slice(2)} : r); assert.ok(ruta(v).startsWith('#reto')); assert.ok(previa(v).t && previa(v).d);
}
assert.equal(ruta(vuelve({e: 'uni-2026-1', t: 'matematica', n: 5, de: 'Ana', i})), `#reto1/uni-2026-1/matematica:5/Ana/${i}`);
for (const u of ['/app/', '/app/r/', '/app/r/nada/matematica/1', '/app/r/uni-2026-1/matematica/0', '/app/r/uni-2026-1/matematica/999', '/app/r/uni-2026-1/matematica/x', '/app/r/%E0%A4%A']) assert.equal(lee(new URL('https://x.pe' + u)), null, u);
assert.equal(lee(new URL('https://x.pe/app/r/uni-2026-1/matematica/5?de=%3Cimg%3E%2F&i=<x>')).de, 'img'); assert.equal(lee(new URL('https://x.pe/app/r/uni-2026-1/matematica/5?i=<x>')).i, '');
// toda pregunta y todo simulacro tiene su imagen
const faltan = ['propia', ...EXAMS.flatMap(e => e.tests.flatMap(t => ['todo', ...Array.from({length: t.count}, (_, k) => k + 1)].map(n => `${e.id}/${t.id}/${n}`)))].filter(x => !existsSync(new URL(`../app/previa/${x}.png`, import.meta.url))); assert.deepEqual(faltan.slice(0, 5), []);
// servidor
const base = {}; globalThis.fetch = async (u, o = {}) => { const [a, b] = new URL(u).pathname.replace(/^.*retos\/|\.json$/g, '').split('/'); if (o.method === 'PUT') { (base[a] ||= {})[b] = JSON.parse(o.body); return Response.json({}); } return Response.json(base[a] || null); };
const env = {FIREBASE_DATABASE_URL: 'https://b.pe/', FIREBASE_DATABASE_SECRET: 's'}, pide = (b, e = env) => onRequest({request: new Request('https://x.pe/api/reto' + (typeof b === 'string' ? b : ''), typeof b === 'string' ? {} : {method: 'POST', body: JSON.stringify(b)}), env: e}), j = 'zzzzz00000';
assert.equal((await pide({i, j, ok: 1}, {})).status, 503); for (const b of [{i, j}, {i, j, ok: 1, p: 3}, {i: '../x', j, ok: 1}, {i, j: 1, ok: 1}, {i, j, ok: true}, null]) assert.equal((await pide(b)).status, 400);
assert.equal((await pide({i, j, ok: 1, de: '<b>Luis</b>'})).status, 200); await pide({i, j, ok: 0, de: 'Luis'}); await pide({i, j: 'yyyyy00000', p: 812.4, de: 'Eva'});
const {retos} = await (await pide(`?i=${i},../../x`)).json(); assert.deepEqual(Object.keys(retos), [i]); assert.deepEqual(retos[i].map(({t, ...x}) => x), [{de: 'bLuisb', ok: 1}, {de: 'Eva', p: 812}]);
console.log('enlace ok');
