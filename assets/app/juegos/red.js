// Partida por internet: la jugada va a /api/partida y la del rival llega sola. Las claves de tus partidas quedan en este equipo.
import {G, guarda} from './comun.js';
const LET = 'abcdefghjkmnpqrstuvwxyz23456789', cod = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => LET[b % LET.length]).join('');
// k: la clave, siempre en la cabecera
async function pide(q, body, ms = 3e4, tok, k) { const r = await fetch('/api/partida' + q, {cache: 'no-store', signal: AbortSignal.timeout(ms), ...(k && {headers: {'X-Clave': k}}), ...(body && {method: 'POST', headers: {'Content-Type': 'application/json', ...(tok && {Authorization: 'Bearer ' + tok})}, body: JSON.stringify(body)})}), j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || 'red'), {code: j.error || 'red'}); return j; }
export const TXT = {sin_servidor: 'Jugar por internet no está disponible ahora.', no_existe: 'La partida ya terminó o el código no es correcto.', llena: 'Este enlace ya lo usó otra persona.', ajeno: 'Este enlace ya lo usó otra persona.', privada: 'Los jugadores dejaron de mostrarla.', existe: 'No se pudo crear. Prueba otra vez.', rate: 'Muchos intentos seguidos. Espera un minuto.', red: 'Sin conexión. Revisa tu internet.', sesion: 'Entra otra vez con Google.', calma: 'Espera unos segundos.', ilegal: 'Esa jugada no se puede.', repetido: 'Eso ya lo dijiste.', enlace: 'El chat no acepta enlaces.'};
const pon = (i, k) => guarda('red', {l: Object.fromEntries([...Object.entries(G.red?.l || {}).filter(x => x[0] !== i), [i, k]].slice(-20))}), clave = i => { const l = G.red?.l || {}; if (!l[i]) pon(i, cod(10)); return G.red.l[i]; };
// a: 'crea' una partida para un amigo o 'busca' a cualquiera que esté esperando
export async function crea(j, a = 'crea', r = '') { for (let t = 0; ; t++) { const i = cod(5), k = cod(10); try { const v = await pide('', {a, i, j, k, ...(r && {r})}); pon(v.i, k); return v.i; } catch (e) { if (e.code !== 'existe' || t > 3) throw e; } } }
export const une = i => pide('', {a: 'une', i, k: clave(i)});
export const mueve = async (i, g, n, m) => { for (let t = 0; ; t++) try { return await pide('', {a: 'mueve', i, k: clave(i), g, n, m}, 12e3); } catch (e) { if (e.code && !['red', 'servidor'].includes(e.code) || t > 3) throw e; await new Promise(r => setTimeout(r, 1000 * (t + 1))); } };
// La partida terminó: este equipo también olvida su clave
export const olvida = i => { const {[i]: _, ...l} = G.red?.l || {}; guarda('red', {l}); };
export const vivo = (i, v) => pide('', {a: 'vivo', i, k: clave(i), v: v ? 1 : 0});
export const vivos = async () => (await pide('?vivos=1')).l;
// h: lo que ya se tiene de la sala {s: último mensaje, q: cuántos miran}
const YO = cod(10), extra = (h, f) => h ? `&s=${h.s}&q=${h.q}&f=${f ? 1 : 0}` : '';
export const mira = (i, g = -1, n = -1, x = false, h, f) => pide(`?ver=${i}&g=${g}&n=${n}&x=${x ? 1 : 0}${extra(h, f)}`, null, 3e4, '', h && YO);
export const deja = i => navigator.sendBeacon?.('/api/partida', JSON.stringify({a: 'deja', i, k: YO}));
// El chat pide una cuenta de Google; el servidor lo vuelve a comprobar
export const google = () => { try { const t = localStorage.getItem('universe_auth_token') || '', u = JSON.parse(atob(t.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'))); return u.provider === 'google' && u.exp > Date.now() / 1000 ? t : ''; } catch { return ''; } };
export const dice = (i, x, s) => pide('', {a: 'dice', i, k: YO, x, s}, 12e3, google());
export const sale = i => navigator.sendBeacon?.('/api/partida', JSON.stringify({a: 'sale', i, k: clave(i)}));
// Avisa cada cambio mientras vive() sea cierto; ve() da lo que ya se tiene en pantalla
export async function escucha(i, ve, vive, nuevo, estado, ver) {
  let mal = 0; while (vive()) { if (document.hidden) { await new Promise(r => document.addEventListener('visibilitychange', r, {once: true})); continue; }
    const {g, n, b, x, v: en, h, f} = ve(); try { const v = ver ? await mira(i, g, n, x, h, f) : await pide(`?i=${i}&g=${g}&n=${n}&b=${b ? 1 : 0}&x=${x ? 1 : 0}&v=${en ? 1 : 0}${extra(h, f)}`, null, 3e4, '', clave(i)); if (!vive()) return; if (mal) estado(''); mal = 0; nuevo(v); } catch (e) { if (!vive()) return; if (TXT[e.code] && e.code !== 'rate' && e.code !== 'red') return estado(TXT[e.code]); if (++mal > 1) estado('Sin conexión, reintentando'); await new Promise(r => setTimeout(r, Math.min(15e3, 1500 * mal))); } }
}
