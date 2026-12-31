// Servidor para probar la web en esta computadora: archivos + la API real (functions/api) con una base de datos local en vez de Firebase.
//   node tools/web-dev.mjs [puerto]      /entrar?n=Ana crea una sesión de prueba. Nunca se publica: Pages solo sirve functions/.
import http from 'node:http';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, extname, resolve, sep } from 'node:path';
import { randomUUID, createHmac } from 'node:crypto';

const ROOT = resolve(import.meta.dirname, '..'), PORT = +process.argv[2] || 5720, FILE = join(tmpdir(), 'universe-web-dev.json');
let db = {}; try { db = JSON.parse(readFileSync(FILE, 'utf8')); } catch { /* primera vez */ }
// R2 de mentira, en memoria
export function cubo() { const M = new Map(); let n = 0; return {async get(k) { const o = M.get(k); return o ? {etag: o.e, json: async () => JSON.parse(o.v), text: async () => o.v} : null; }, async put(k, v, {onlyIf, customMetadata} = {}) { if (onlyIf?.etagMatches && M.get(k)?.e !== onlyIf.etagMatches) return null; M.set(k, {v, e: 'e' + ++n, u: new Date(), c: customMetadata}); return {etag: 'e' + n}; }, async delete(k) { for (const x of [k].flat()) M.delete(x); }, async list({prefix}) { return {objects: [...M].filter(x => x[0].startsWith(prefix)).map(([key, o]) => ({key, uploaded: o.u, customMetadata: o.c}))}; }}; }
const SECRET = db.secret ||= randomUUID(), env = { SESSION_SECRET: SECRET, FIREBASE_DATABASE_URL: 'https://fb.local', FIREBASE_DATABASE_SECRET: 'x', RESUMENES_BUCKET: cubo() }; let wait;
const real = globalThis.fetch;
globalThis.fetch = async (u, init = {}) => {
  const url = new URL(u?.url || u); if (url.host !== 'fb.local') return real(u, init);
  const parts = decodeURIComponent(url.pathname).replace(/\.json$/, '').split('/').filter(Boolean), last = parts.pop(), m = init.method || 'GET'; let o = db.data ||= {};
  for (const k of parts) { if (m === 'GET' && o?.[k] == null) { o = {}; break; } o = o[k] ??= {}; }
  const cur = o[last] ?? null, body = init.body && JSON.parse(init.body); if (m === 'GET') return new Response(JSON.stringify(cur), { headers: { ETag: createHmac('sha1', '').update(JSON.stringify(cur)).digest('hex') } });
  if (m === 'DELETE') delete o[last]; else o[last] = m === 'PATCH' ? { ...cur, ...body } : body; clearTimeout(wait); wait = setTimeout(() => writeFile(FILE, JSON.stringify(db)), 300); return new Response('{}');
};
const { onRequest } = await import('../functions/api/[[path]].js'), OWN = {}; for (const n of ['correcciones', 'reto', 'partida', 'guardado', 'calendario']) OWN[n] = await import(`../functions/api/${n}.js`).then(m => m.onRequest || ((c) => m['onRequest' + c.request.method[0] + c.request.method.slice(1).toLowerCase()](c)), () => undefined);
const TYPE = { wasm: 'application/wasm', html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', ico: 'image/x-icon', woff2: 'font/woff2', pdf: 'application/pdf', txt: 'text/plain; charset=utf-8', webmanifest: 'application/manifest+json' };
const b64 = s => Buffer.from(s).toString('base64url');
http.createServer(async (q, s) => {
  try {
    const url = new URL(q.url, 'http://' + q.headers.host);
    if (url.pathname.startsWith('/api/')) {
      const chunks = []; for await (const c of q) chunks.push(c); const body = ['GET', 'HEAD'].includes(q.method) ? undefined : Buffer.concat(chunks);
      const r = await (OWN[url.pathname.slice(5)] || onRequest)({ request: new Request(url, { method: q.method, headers: q.headers, body }), env, params: { path: url.pathname.slice(5).split('/') }, waitUntil() {} }); s.writeHead(r.status, Object.fromEntries(r.headers)); return s.end(Buffer.from(await r.arrayBuffer()));
    }
    if (/^\/r\/\w+$/.test(url.pathname)) { const r = await (await import('../functions/r/[code].js')).onRequestGet({ request: new Request(url), env, params: { code: url.pathname.slice(3) } }); s.writeHead(r.status, Object.fromEntries(r.headers)); return s.end(await r.text()); }
    if (url.pathname === '/entrar') {
      const n = (url.searchParams.get('n') || 'Prueba').replace(/[^\p{L} ]/gu, '').slice(0, 30), id = 'prueba-' + b64(n).replace(/[^a-zA-Z0-9]/g, ''), p = b64(JSON.stringify({ sub: id, email: id + '@prueba.test', name: n, provider: 'google', admin: url.searchParams.has('admin'), exp: Math.floor(Date.now() / 1000) + 2592e3 }));
      s.writeHead(200, { 'Content-Type': TYPE.html }); return s.end(`<script>localStorage.universe_auth_token=${JSON.stringify(p + '.' + createHmac('sha256', SECRET).update(p).digest('base64url'))};localStorage.universe_google_user=${JSON.stringify(JSON.stringify({ id, name: n, provider: 'google' }))};location.replace('/')</script>`);
    }
    let f = resolve(ROOT, '.' + decodeURIComponent(url.pathname)); if (f !== ROOT && !f.startsWith(ROOT + sep)) throw new Error('fuera'); if ((await stat(f)).isDirectory()) { if (!url.pathname.endsWith('/')) { s.writeHead(301, { Location: url.pathname + '/' + url.search }); return s.end(); } f = join(f, 'index.html'); }
    const data = await readFile(f); s.writeHead(200, { 'Content-Type': TYPE[extname(f).slice(1)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); s.end(q.method === 'HEAD' ? undefined : data);
  } catch (e) { if (e.code !== 'ENOENT' && e.message !== 'fuera') console.error(q.url, e.message); s.writeHead(e.code === 'ENOENT' || e.message === 'fuera' ? 404 : 500, { 'Content-Type': 'text/plain' }); s.end('Error'); }
}).listen(PORT, () => console.log('http://localhost:' + PORT + '/'));
