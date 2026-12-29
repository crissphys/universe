// node tools/test-reuniones.mjs — reglas de la sala: quién transmite, quién comenta, qué se filtra y cuándo se borra.
import assert from 'node:assert/strict';
import worker, { Sala, fixUtf8 } from '../workers/reuniones/index.js';

globalThis.WebSocketRequestResponsePair = class {};
const USERS = { host: { id: 'google_1', name: 'Criss', isAdmin: true }, ana: { id: 'google_2', name: 'JosÃ©', isAdmin: false } };
const calls = [];
globalThis.fetch = async (url, init = {}) => {
  if (url === 'auth') { const user = USERS[init.headers.Authorization.slice(7)]; return Response.json({ user }, { status: user ? 200 : 401 }); }
  calls.push([init.method, url, init.body && JSON.parse(init.body)]);
  return Response.json({ sessionId: 's' + calls.length, sessionDescription: { sdp: 'sdp' } });
};
const sockets = [], disk = new Map();
let alarm = null;
const ctx = {
  setWebSocketAutoResponse() {}, blockConcurrencyWhile: f => f(), getWebSockets: () => sockets,
  storage: { get: async k => structuredClone(disk.get(k)), put: async (k, v) => { disk.set(k, structuredClone(v)); }, setAlarm: async t => { alarm = t; }, deleteAlarm: async () => { alarm = null; } }
};
const env = { AUTH_URL: 'auth', SFU_API: 'sfu', SFU_APP_ID: 'app', SFU_APP_SECRET: 'secret' };
const room = new Sala(ctx, env);
await null; await null;
const socket = key => {
  let att = { key };
  const ws = { readyState: 1, got: [], send(d) { this.got.push(JSON.parse(d)); }, close() {}, serializeAttachment(a) { att = structuredClone(a); }, deserializeAttachment: () => structuredClone(att) };
  sockets.push(ws); return ws;
};
const say = (ws, m) => room.webSocketMessage(ws, JSON.stringify(m));
const lastOf = (ws, t) => ws.got.filter(m => m.t === t).at(-1);

const host = socket('h'), ana = socket('a'), anon = socket('x');
await say(host, { t: 'auth', token: 'host' });
await say(ana, { t: 'auth', token: 'ana' });
await say(anon, { t: 'auth', token: 'falso' });
assert.equal(lastOf(ana, 'me').name, 'José');
assert.equal(lastOf(anon, 'me').name, null);
assert.equal(fixUtf8('José'), 'José');

for (const t of ['publish', 'live', 'end', 'mute']) { await say(ana, { t }); assert.equal(lastOf(ana, 'error').code, 'forbidden', t); }
await say(ana, { t: 'constructor' });
await room.webSocketMessage(ana, 'no es json');
assert.equal(calls.length, 0);
await say(ana, { t: 'say', text: 'hola' });
assert.equal(lastOf(ana, 'error').code, 'closed');

await say(host, { t: 'publish', sdp: 'o', tracks: [{ mid: '0', name: 'audio' }, { mid: '1', name: 'video' }, { mid: '2', name: 'otro' }] });
assert.equal(calls[1][2].tracks.length, 2);
assert.equal(room.room.live, null, 'nadie se entera antes de que la cámara conecte');
await say(host, { t: 'live' });
assert.equal(lastOf(anon, 'live').live.id, 's1');

await say(anon, { t: 'watch' });
assert.equal(lastOf(anon, 'offer').id, 's1');
await say(anon, { t: 'answer', sdp: 'a' });
assert.deepEqual(calls.at(-1).slice(0, 2), ['PUT', 'sfu/apps/app/sessions/s3/renegotiate']);

await say(anon, { t: 'say', text: 'x' });
assert.equal(lastOf(anon, 'error').code, 'login');
await say(ana, { t: 'say', text: ' <b>hola</b>\n' });
assert.equal(lastOf(anon, 'msg').msg.text, '<b>hola</b>');
await say(ana, { t: 'say', text: 'otra' });
assert.equal(lastOf(ana, 'error').code, 'wait');
assert.ok(!JSON.stringify(anon.got).includes('google_'), 'el id de Google no sale del servidor');

for (let i = 0; i < 3; i++) await say(ana, { t: 'react', e: '👍' });
await say(anon, { t: 'react', e: '👍' });
await say(host, { t: 'react', e: 'texto' });
await new Promise(r => setTimeout(r, 350));
assert.deepEqual(lastOf(host, 'pulse'), { t: 'pulse', n: 3, counts: { '👍': 2 } });

await say(host, { t: 'mute', id: lastOf(host, 'msg').msg.id });
assert.equal(lastOf(anon, 'gone').ids.length, 1);
room.last.clear();
await say(ana, { t: 'say', text: 'sigo' });
assert.equal(lastOf(ana, 'error').code, 'muted');

await room.webSocketClose(host);
assert.equal(lastOf(anon, 'live').live, null);
assert.ok(alarm > Date.now());
assert.equal(disk.get('room').muted.length, 1, 'un corte no borra los silenciados');
await room.alarm();
assert.deepEqual(disk.get('room'), { live: null, chat: [], muted: [] });

const up = (path, headers) => worker.fetch(new Request('https://universetostudy.com' + path, { headers }), {});
assert.equal((await up('/api/reuniones')).status, 426);
assert.equal((await up('/api/otra')).status, 404);
for (const Origin of ['https://otro.test', '']) assert.equal((await up('/api/reuniones', { Upgrade: 'websocket', Origin })).status, 403);
clearTimeout(room.timer);
console.log('ok');
