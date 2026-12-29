// The career board summary reads Firebase once per 15 min, and a new registration refreshes it.
//   node tools/test-survey-cache.mjs
import assert from 'node:assert/strict';
import { onRequest } from '../functions/api/[[path]].js';

const store = new Map(), subs = {};
let reads = 0;
globalThis.caches = { default: {
  async match(k) { return store.get(k.url)?.clone(); },
  async put(k, r) { store.set(k.url, r); },
  async delete(k) { return store.delete(k.url); }
} };
globalThis.fetch = async (u, init = {}) => {
  const path = new URL(u).pathname, id = path.split('/submissions/')[1]?.replace('.json', '');
  if (init.method === 'PUT') { subs[id] = JSON.parse(init.body); return new Response('{}'); }
  if (id) return new Response(JSON.stringify(subs[id] ?? null));
  reads++;
  return new Response(JSON.stringify(subs));
};
const env = { SESSION_SECRET: 's', FIREBASE_DATABASE_URL: 'https://fb.test', FIREBASE_DATABASE_SECRET: 'x' };
const b64 = s => Buffer.from(s).toString('base64url');
const payload = b64(JSON.stringify({ sub: 'ana', email: 'a@x.test', name: 'Ana', provider: 'google', exp: Math.floor(Date.now() / 1000) + 3600 }));
const key = await crypto.subtle.importKey('raw', new TextEncoder().encode('s'), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
const token = payload + '.' + b64(Buffer.from(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload))));
const call = (path, init) => onRequest({ request: new Request('https://site.test/api/site/ranking-survey-2027-1' + path, init), env });

let r;
for (let i = 0; i < 5; i++) r = await call('/summary?x=' + i);
assert.equal(reads, 1, 'five visits, one read');
assert.equal(r.headers.get('Cache-Control'), 'no-store', 'the browser never keeps its own copy');
assert.equal([...store.values()][0].headers.get('Cache-Control'), 'public, max-age=900');
assert.equal((await r.json()).totals.all, 0);

r = await call('', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify({ route: 'admission', faculty: 'FC', careers: ['Física'] }) });
assert.equal(r.status, 200, await r.clone().text());
r = await call('/summary');
assert.equal((await r.json()).totals.all, 1, 'the new registration shows at once');
assert.equal(reads, 2);
console.log('ok');
