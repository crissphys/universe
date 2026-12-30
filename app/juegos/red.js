// Partida por internet: la jugada va a /api/partida y la del amigo llega sola. Las claves de tus partidas quedan en el celular.
import {G, guarda} from './comun.js';
const cod = () => [...crypto.getRandomValues(new Uint8Array(10))].map(b => (b % 36).toString(36)).join('');
async function pide(q, body, ms = 3e4) { const r = await fetch('/api/partida' + q, {cache: 'no-store', signal: AbortSignal.timeout(ms), ...(body && {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)})}), j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || 'red'), {code: j.error || 'red'}); return j; }
export const TXT = {sin_servidor: 'Jugar por internet todavía no está encendido.', no_existe: 'Esa partida ya no existe.', llena: 'Esa partida ya tiene dos jugadores.', ajeno: 'Esa partida ya tiene dos jugadores.', existe: 'No se pudo crear. Prueba otra vez.', rate: 'Muchos intentos seguidos. Espera un minuto.', red: 'Sin conexión. Revisa tu internet.'};
const clave = i => { const l = G.red?.l || {}; if (!l[i]) { l[i] = cod(); guarda('red', {l: Object.fromEntries(Object.entries(l).slice(-20))}); } return l[i]; };
export async function crea(j) { const i = cod(), k = clave(i); await pide('', {a: 'crea', i, j, k}); return i; }
export const une = i => pide('', {a: 'une', i, k: clave(i)});
export const mueve = async (i, g, n, m) => { for (let t = 0; ; t++) try { return await pide('', {a: 'mueve', i, k: clave(i), g, n, m}, 12e3); } catch (e) { if (e.code && !['red', 'servidor'].includes(e.code) || t > 3) throw e; await new Promise(r => setTimeout(r, 1000 * (t + 1))); } };
export const otra = (i, g) => pide('', {a: 'otra', i, k: clave(i), g});
// Avisa cada cambio mientras vive() sea cierto; ve() da lo que ya se tiene en pantalla
export async function escucha(i, ve, vive, nuevo, estado) {
  let mal = 0; while (vive()) { if (document.hidden) { await new Promise(r => document.addEventListener('visibilitychange', r, {once: true})); continue; }
    const {g, n, b} = ve(); try { const v = await pide(`?i=${i}&k=${clave(i)}&g=${g}&n=${n}&b=${b ? 1 : 0}`); if (!vive()) return; if (mal) estado(''); mal = 0; nuevo(v); } catch (e) { if (!vive()) return; if (TXT[e.code] && e.code !== 'rate' && e.code !== 'red') return estado(TXT[e.code]); if (++mal > 1) estado('Sin conexión, reintentando'); await new Promise(r => setTimeout(r, Math.min(15e3, 1500 * mal))); } }
}
