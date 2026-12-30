// Medición de uso: qué se abre, cuánto dura y cuándo se vuelve. Junta todo y lo manda de una vez al salir; sin internet, espera a la próxima.
// Lleva un código al azar del equipo, nunca nombre ni correo. Lo recibe functions/api/uso.js y se lee con tools/uso.mjs.
import {read, write} from './util.js';
const KEY = 'universe_app_uso', HOY = 864e5, lima = t => new Date(t - 5 * 36e5).toISOString().slice(0, 10), days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / HOY);
let base = () => ({}), at = '', since = 0, from = 0, secs = {};
const get = () => { const u = read(KEY, null); return u?.id ? u : {id: crypto.randomUUID().replace(/-/g, '').slice(0, 16), d0: lima(Date.now()), last: '', q: []}; };
// ev: abre | pantalla | cierra | elige | ronda | simulacro | reto
export function uso(ev, x = '', n = 0) { const u = get(), d = lima(Date.now()); u.q.push({ev, x: String(x).slice(0, 40), n: Math.round(n), d, k: days(u.d0, d)}); u.q = u.q.slice(-80); write(KEY, u); }
const lap = () => { if (at && since) secs[at] = (secs[at] || 0) + (Date.now() - since) / 1000; since = Date.now(); };
export function pantalla(id) { lap(); at = id; }
function abre() { const u = get(), d = lima(Date.now()); from = since = Date.now(); secs = {}; const gap = u.last ? days(u.last, d) : 0; u.last = d; write(KEY, u); uso('abre', matchMedia('(display-mode: standalone)').matches ? 'app' : 'web', gap); }
function envia() {
  if (!from) return; lap(); for (const [k, s] of Object.entries(secs)) if (s >= 1) uso('pantalla', k, s); uso('cierra', at, (Date.now() - from) / 1000); from = since = 0;
  const u = get(); if (navigator.onLine === false || !u.q.length) return; const body = JSON.stringify({id: u.id, d0: u.d0, ...base(), q: u.q}); if (navigator.sendBeacon?.('/api/uso', new Blob([body], {type: 'text/plain'}))) { u.q = []; write(KEY, u); }
}
// info: () => ({via, ciclo})
export function mide(info) { base = info; abre(); document.addEventListener('visibilitychange', () => document.hidden ? envia() : abre()); addEventListener('pagehide', envia); }
