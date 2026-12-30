// Copia de seguridad (sin sesión, sin HTML, con datos ajenos fuera) y primer día del recordatorio.
import assert from 'node:assert/strict';
globalThis.document = {addEventListener() {}, documentElement: {dataset: {}}}; globalThis.addEventListener = () => {};
const {pack, unpack, firstDay} = await import('../app/opciones.js');
const all = {universe_app_v1: '{"days":{"2026-12-29":1}}', 'universe-sim-mode': 'anon', universe_auth_token: 'secreto', universe_google_user: '{}', otra: '1'}, t = pack(Object.keys(all), k => all[k]);
assert.ok(!/secreto|google|otra/.test(t)); assert.deepEqual(unpack(t), {ok: [['universe_app_v1', all.universe_app_v1], ['universe-sim-mode', 'anon']], out: 0});
for (const x of ['', 'hola', '[]', 'null', '{"app":"otra","data":{"universe_app_v1":"{}"}}', '{"app":"universe"}', '{"app":"universe","data":{"universe_app_v1":"null"}}']) assert.equal(unpack(x), null, x);
const bad = unpack(JSON.stringify({app: 'universe', data: {universe_auth_token: 'x', otra: 'y', 'universe-a': '"\\u003cimg onerror=1>"', 'universe-b': '1', 'universe-c': 3}})); assert.deepEqual(bad, {ok: [['universe-b', '1']], out: 4});
assert.equal(firstDay('2026-12-29', [0, 1, 2, 3, 4, 5, 6]), '2026-12-29'); assert.equal(firstDay('2026-12-29', [0]), '2027-01-04'); assert.equal(firstDay('2026-12-29', [5, 6]), '2027-01-02');
console.log('opciones ok');
