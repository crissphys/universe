// Self-check of POST /api/site/desarrollo/grade with the NVIDIA API replaced by a stand-in.
//   node tools/test-desarrollo-api.mjs
import assert from 'node:assert/strict';
import { onRequest } from '../functions/api/[[path]].js';

const seen = [];
globalThis.fetch = async (u, init = {}) => {
  const body = JSON.parse(init.body), c = body.messages[0].content;
  const text = Array.isArray(c) ? c.map(p => p.text || '<img src="' + p.image_url.url + '" />').join(' ') : c;
  seen.push({ model: body.model, text });
  if (/pizarra digital/.test(text)) return Response.json({ choices: [{ message: { content: 'f(x) = -|x| dibujada como una V invertida con vértice en (0,0).' } }] });
  if (/PREGUNTA 2/.test(text) && body.model.includes('kimi')) return new Response('down', { status: 503 }); // cae al modelo de respaldo
  const ids = [...text.matchAll(/### Unidad (\S+) \(máximo ([\d.]+)/g)];
  return Response.json({ choices: [{ message: { content: 'Aquí va:\n```json\n' + JSON.stringify({ items: ids.map(([, id, max]) => ({ id, puntos: +max + 3, comentario: 'ok ' + id })) }) + '\n```' } }] });
};

const env = { NVIDIA_API_KEY: 'k' };
let ip = 0;
const call = async body => {
  const res = await onRequest({ request: new Request('https://site.test/api/site/desarrollo/grade', { method: 'POST', headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': 'ip' + ip++ }, body: JSON.stringify(body) }), env });
  return { status: res.status, body: await res.json() };
};

const png = 'data:image/jpeg;base64,' + Buffer.from('fake').toString('base64');
const body = { exam: '2025-2', answers: { '1a': { lines: ['f(x)=-|x|'] }, '2a': { fields: { L: '1' } } }, boards: { 1: png }, calc: { 1: [['2+\\cos\\pi', '1']] } };
const by = {};
for (const q of [1, 2, 3]) { const r = await call({ ...body, q }); assert.equal(r.status, 200); assert.equal(r.body.units.length, 1); Object.assign(by, Object.fromEntries(r.body.units.map(u => [u.id, u]))); }
assert.equal(by.q1.pts, 4, 'score is clamped to the max');
assert.equal(by.q2.pts, 4, 'fallback model graded q2');
assert.equal(by.q3.pts, 0); assert.equal(by.q3.comment, 'Sin respuesta.');
const q1 = seen.find(s => /PREGUNTA 1/.test(s.text)).text;
assert.ok(q1.includes('f(x)=-|x|') && q1.includes('V invertida') && q1.includes('2+\\cos\\pi = 1'), 'grader sees answer, board and calculator');
assert.ok(seen.some(s => s.model.includes('-vl-') && s.text.includes('<img src="' + png)), 'board went to the vision model');
assert.ok(!seen.some(s => /PREGUNTA 3/.test(s.text)), 'empty question is not sent');

// 2024-2 se califica por parte: la pregunta 1 tiene 4 unidades (1a–1d).
seen.length = 0;
const r = await call({ exam: '2024-2', q: 1, answers: { '1a': { vf: 'F', text: 'contraejemplo' } } });
assert.equal(r.body.units.length, 4); assert.equal(r.body.units.find(u => u.id === '1a').pts, 1);

assert.equal((await call({ exam: 'nope', q: 1 })).status, 400);
assert.equal((await call({ exam: '2025-2', q: 9 })).status, 400);
assert.equal((await onRequest({ request: new Request('https://site.test/api/site/desarrollo/grade', { method: 'POST', body: '{}' }), env: {} })).status, 503);
console.log('ok');
