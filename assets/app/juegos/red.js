// Partida por internet: la jugada va a /api/partida y la del rival llega sola. Las claves de tus partidas quedan en este equipo.
import {G, guarda} from './comun.js';
const LET = 'abcdefghjkmnpqrstuvwxyz23456789', cod = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => LET[b % LET.length]).join('');
async function pide(q, body, ms = 3e4) { const r = await fetch('/api/partida' + q, {cache: 'no-store', signal: AbortSignal.timeout(ms), ...(body && {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)})}), j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || 'red'), {code: j.error || 'red'}); return j; }
export const TXT = {sin_servidor: 'Jugar por internet no está disponible ahora.', no_existe: 'Esa partida ya terminó o el código no es correcto.', llena: 'Este enlace ya lo usó otra persona.', ajeno: 'Este enlace ya lo usó otra persona.', privada: 'Los jugadores dejaron de mostrarla.', existe: 'No se pudo crear. Prueba otra vez.', rate: 'Muchos intentos seguidos. Espera un minuto.', red: 'Sin conexión. Revisa tu internet.'};
const pon = (i, k) => guarda('red', {l: Object.fromEntries([...Object.entries(G.red?.l || {}).filter(x => x[0] !== i), [i, k]].slice(-20))}), clave = i => { const l = G.red?.l || {}; if (!l[i]) pon(i, cod(10)); return G.red.l[i]; };
// a: 'crea' una partida para un amigo o 'busca' a cualquiera que esté esperando
export async function crea(j, a = 'crea') { for (let t = 0; ; t++) { const i = cod(5), k = cod(10); try { const v = await pide('', {a, i, j, k}); pon(v.i, k); return v.i; } catch (e) { if (e.code !== 'existe' || t > 3) throw e; } } }
export const une = i => pide('', {a: 'une', i, k: clave(i)});
export const mueve = async (i, g, n, m) => { for (let t = 0; ; t++) try { return await pide('', {a: 'mueve', i, k: clave(i), g, n, m}, 12e3); } catch (e) { if (e.code && !['red', 'servidor'].includes(e.code) || t > 3) throw e; await new Promise(r => setTimeout(r, 1000 * (t + 1))); } };
export const otra = (i, g) => pide('', {a: 'otra', i, k: clave(i), g});
export const vivo = (i, v) => pide('', {a: 'vivo', i, k: clave(i), v: v ? 1 : 0});
export const vivos = async () => (await pide('?vivos=1')).l;
export const mira = (i, g = -1, n = -1, x = false) => pide(`?ver=${i}&g=${g}&n=${n}&x=${x ? 1 : 0}`);
export const sale = i => navigator.sendBeacon?.('/api/partida', JSON.stringify({a: 'sale', i, k: clave(i)}));
// Avisa cada cambio mientras vive() sea cierto; ve() da lo que ya se tiene en pantalla
export async function escucha(i, ve, vive, nuevo, estado, ver) {
  let mal = 0; while (vive()) { if (document.hidden) { await new Promise(r => document.addEventListener('visibilitychange', r, {once: true})); continue; }
    const {g, n, b, x, v: en} = ve(); try { const v = ver ? await mira(i, g, n, x) : await pide(`?i=${i}&k=${clave(i)}&g=${g}&n=${n}&b=${b ? 1 : 0}&x=${x ? 1 : 0}&v=${en ? 1 : 0}`); if (!vive()) return; if (mal) estado(''); mal = 0; nuevo(v); } catch (e) { if (!vive()) return; if (TXT[e.code] && e.code !== 'rate' && e.code !== 'red') return estado(TXT[e.code]); if (++mal > 1) estado('Sin conexión, reintentando'); await new Promise(r => setTimeout(r, Math.min(15e3, 1500 * mal))); } }
}
