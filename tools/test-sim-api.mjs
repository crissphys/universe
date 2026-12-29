// Self-check of /api/site/simulacros/* against an in-memory stand-in for the Firebase REST API.
//   node tools/test-sim-api.mjs
import assert from 'node:assert/strict';
import { webcrypto as crypto } from 'node:crypto';
import { onRequest } from '../functions/api/[[path]].js';
import { EXAMS, grade, nota } from '../simulacrosuni/exams.js';
import KEYS from '../functions/sim-keys.js';

const db = {};
const at = parts => parts.reduce((o, k) => (o == null ? null : o[k] ?? null), db);
function put(parts, v) {
  let o = db;
  parts.slice(0, -1).forEach(k => { o = o[k] ??= {}; });
  if (v === null) delete o[parts.at(-1)]; else o[parts.at(-1)] = JSON.parse(JSON.stringify(v));
}
globalThis.fetch = async (u, init = {}) => {
  const url = new URL(u), parts = decodeURIComponent(url.pathname).replace(/\.json$/, '').split('/').filter(Boolean);
  const method = init.method || 'GET', cur = at(parts), etag = JSON.stringify(cur);
  if (method === 'GET') return new Response(JSON.stringify(cur), { headers: { ETag: etag } });
  if (init.headers?.['If-Match'] && init.headers['If-Match'] !== etag && !(cur === null && init.headers['If-Match'] === 'null')) return new Response('', { status: 412 });
  if (method === 'PUT') put(parts, JSON.parse(init.body));
  if (method === 'PATCH') put(parts, { ...(cur || {}), ...JSON.parse(init.body) });
  if (method === 'DELETE') put(parts, null);
  return new Response('{}');
};

const env = { SESSION_SECRET: 's3cret', FIREBASE_DATABASE_URL: 'https://fb.test', FIREBASE_DATABASE_SECRET: 'x' };
const b64 = s => Buffer.from(s).toString('base64url');
async function token(sub) {
  const payload = b64(JSON.stringify({ sub, email: sub + '@x.test', name: sub, exp: Math.floor(Date.now() / 1000) + 3600 }));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.SESSION_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return payload + '.' + Buffer.from(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload))).toString('base64url');
}
let ip = 0;
async function call(path, { method = 'GET', body, user, base = '/api/site' } = {}) {
  const headers = { 'Content-Type': 'application/json', 'CF-Connecting-IP': 'ip' + ip++ };
  if (user) headers.Authorization = 'Bearer ' + await token(user);
  const res = await onRequest({ request: new Request('https://site.test' + base + path, { method, headers, body: body && JSON.stringify(body) }), env });
  return { status: res.status, body: await res.json() };
}

// Profiles: ana and ben have a public @username, cid has none.
put(['community', 'unitalkV1', 'profiles', 'ana'], { userId: 'ana', username: 'ana', displayName: 'Ana' });
put(['community', 'unitalkV1', 'profiles', 'ben'], { userId: 'ben', username: 'ben', displayName: 'Ben' });

const ref = 'pc5/2026-2', k = KEYS[ref], key = [...atob(k.key)].reverse();
const all = Object.fromEntries(key.map((a, i) => [i, a]));
const half = Object.fromEntries(key.slice(0, 26).map((a, i) => [i, a]));
const now = Date.now();
const send = (user, answers, pub, start = now - 3600000) => call('/simulacros/attempt', { method: 'POST', user, body: { test: ref, start, end: start + 1800000, answers, public: pub } });

// Same grade as the page.
const t = EXAMS.find(e => e.id === 'pc5').tests.find(x => x.id === '2026-2');
const page = grade({ questions: Array.from({ length: k.n }, (_, i) => ({ void: k.void.includes(i) })), answers: key, sectionOf: i => k.sections.find(s => i + 1 >= s[1] && i + 1 <= s[2]) }, t, { answers: half });

let r = await send('ana', half, true);
assert.equal(r.status, 200); assert.equal(r.body.attempt.score, page.score); assert.equal(r.body.attempt.nota, nota(page.score, page.max));
r = await send('ana', half, true); assert.equal(r.body.duplicate, true, 'same start is not saved twice');
r = await send('ben', all, true, now - 7200000); assert.equal(r.body.attempt.right, k.n - k.void.length);
r = await send('cid', all, false); assert.equal(r.status, 200, 'anonymous needs no @username');
r = await send('cid', all, true, now - 9000000); assert.equal(r.status, 403, 'public needs a @username');
r = await call('/simulacros/attempt', { method: 'POST', user: 'ana', body: { test: ref, start: now - 4 * 3600000, end: now, answers: all, public: true } });
assert.equal(r.body.error, 'bad_time', 'longer than the test');
r = await call('/simulacros/attempt', { method: 'POST', body: { test: ref } }); assert.equal(r.status, 401);
r = await call('/simulacros/attempt', { method: 'POST', user: 'ana', body: { test: 'pc5/1999-1' } }); assert.equal(r.body.error, 'unknown_test');

r = await call('/simulacros/board?test=' + ref, { user: 'ana' });
assert.deepEqual(r.body.top.map(x => x.username), ['ben', 'ana'], 'anonymous cid is not ranked');
assert.equal(r.body.me.rank, 2); assert.equal(r.body.top[0].uid, undefined);
r = await call('/simulacros/week');
assert.deepEqual(r.body.top.map(x => x.username), ['ben', 'ana']);
r = await call('/simulacros/mine', { user: 'cid' });
assert.equal(r.body.attempts.length, 1); assert.equal(r.body.attempts[0].public, false); assert.ok(r.body.attempts[0].rows.length > 3);
r = await call('/simulacros/mine'); assert.equal(r.status, 401);

// The two current Intensivo PC1 types are recognized and regraded by the API.
for (const id of ['pc1-p', 'pc1-q']) {
  const ref = 'intensivo-2027-1/' + id, key = [...atob(KEYS[ref].key)].reverse();
  const answers = Object.fromEntries(key.map((a, i) => [i, a]));
  const send = (answers, start) => call('/simulacros/attempt', {method: 'POST', user: 'cid', body: {test: ref, start, end: start + 1800000, answers, public: false}});
  r = await send(answers, now - 10800000);
  assert.equal(r.status, 200); assert.equal(r.body.attempt.score, 150); assert.equal(r.body.attempt.right, 52); assert.equal(r.body.attempt.max, 150);
  r = await send({}, now - 14400000);
  assert.equal(r.status, 200); assert.equal(r.body.attempt.score, 18.2); assert.equal(r.body.attempt.blank, 52);
}
// Public profile (/api/profile): the wizard creates the @username that the ranking needs; old community routes are gone.
const save = body => call('/onboarding', { base: '/api/profile', method: 'POST', user: 'cid', body: { username: 'cid_1', displayName: 'Cid', academicTrack: 'independent', target: 'UNI', ...body } });
r = await save({ target: '' }); assert.equal(r.body.error, 'target_required');
r = await save({ username: 'ana' }); assert.equal(r.status, 200); // no reservation exists for the fixture 'ana'
r = await call('/me', { base: '/api/profile', user: 'cid' }); assert.equal(r.body.profile.username, 'ana'); assert.equal(r.body.academic.onboardingComplete, true);
r = await call('/onboarding', { base: '/api/profile', method: 'POST', user: 'dan', body: { username: 'ana', displayName: 'Dan', academicTrack: 'independent', target: 'UNI' } }); assert.equal(r.body.error, 'username_taken');
r = await send('cid', all, true, now - 9000000); assert.equal(r.status, 200, 'with a @username the attempt can be public');
for (const path of ['/feed', '/me', '/media/x']) { r = await call(path, { base: '/api/unitalk', user: 'cid' }); assert.equal(r.status, 404); }
console.log('ok');
