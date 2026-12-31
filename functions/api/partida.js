/* Partidas por internet de /juegos (ajedrez, michi y cuatro en línea), sin cuenta y sin Firebase: cada partida es un archivo chico en R2, partidas/<código>.
   POST {a: 'crea', i, j: juego, k: clave} · {a: 'busca', i, j, k} rival al azar · {a: 'une', i, k} · {a: 'mueve', i, k, g, n, m} · {a: 'sale', i, k} · {a: 'vivo', i, k, v: 1 o 0} la muestra o la oculta a quien mira
   GET ?vivos=1 lista las que se muestran · GET ?ver=<código>&g=&n= espera igual, para quien mira: sin clave y sin poder jugar
   Con reloj ({a: 'crea' o 'busca', r: ritmo}) el servidor lleva los tiempos: c: [blancas, negras] en ms, e: lo que va de la jugada, f: se acabó. No acepta tiempos del navegador; a los dos les perdona lo mismo por el viaje de internet.
   Mientras se muestra hay una sala, partidas/<código>-sala: quién mira y el chat. {a: 'dice', x} pide sesión de Google; {a: 'deja'} es quien deja de mirar. h: {q: cuántos miran, s: último mensaje, c: los nuevos, hasta 100 y de 100 letras}.
   La clave de cada jugador viaja en la cabecera X-Clave, nunca en la dirección, y nadie más la recibe.
   GET ?i=&g=&n=&b=&x=  espera hasta 20 s a que haya algo nuevo. Todo responde {i, j, yo, b: ya hay rival, x: el rival salió, g, m: [jugadas]}.
   Aquí se decide todo: turno, reglas (../juego-reglas.js), final, reloj y quién entra. El navegador solo dibuja. Los cambios llevan la versión leída: si dos escriben a la vez, el segundo vuelve a leer.
   Al terminar (mate, tablas, línea o tiempo) la sala se borra en el acto y la partida a los 20 s, lo justo para que todos vean el resultado.
   Las partidas no se guardan: la partida y su sala se borran cuando salen los dos (la sala también al dejar de mostrarla), y las que quedaron abandonadas un día se borran la próxima vez que alguien juega. */
import {sesion} from './guardado.js';
import {juega} from '../juego-reglas.js';
const ID = /^[a-z0-9]{5}$/, CLAVE = /^[a-z0-9]{10}$/, MOV = {ajedrez: /^[a-h][1-8][a-h][1-8][qrbn]?$/, michi: /^[0-8]$/, cuatro: /^[0-6]$/}, MAX = {ajedrez: 600, michi: 9, cuatro: 42}, VIEJA = 864e5, VIVA = 3e4, QUIETA = 9e5;
// Ritmos de la FIDE, en ms: base, incremento por jugada y, en la clásica, lo que se suma al llegar a la jugada 40
const RITMO = {b: [18e4, 2e3], r: [9e5, 1e4], c: [54e5, 3e4, 18e5]}, GRACIA = 800, MIRA = 65e3;
const base = r => r ? {r, tm: [RITMO[r][0], RITMO[r][0]]} : {}, corre = o => o.r ? {...o, ...base(o.r), tt: Date.now()} : o, caido = o => !!o.cae || !o.fin && !!o.r && !!o.tt && Date.now() - o.tt - GRACIA > o.tm[o.m.length % 2];
const json = (d, status = 200) => new Response(JSON.stringify(d), {status, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'}});
const RATE = new Map();
const deQuien = request => request.headers.get('CF-Connecting-IP') || 'local';
function limited(request, max, que = '') { const ip = que + deQuien(request), now = Date.now(); let h = RATE.get(ip); if (!h || now > h.reset) h = {n: 0, reset: now + 6e4}; h.n++; RATE.set(ip, h); if (RATE.size > 500) for (const [k, v] of RATE) if (now > v.reset) RATE.delete(k); return h.n > max; }
// Borra lo que lleva un día quieto. Solo mira partidas/ y cada servidor lo hace una vez por hora
const cola = (j, r) => 'espera-' + j + (r ? '-' + r : '');
let barrida = 0, vivos = {t: 0, l: []};
export async function barre(R2) { let cursor; do { const l = await R2.list({prefix: 'partidas/', cursor}), v = l.objects.filter(o => Date.now() - +o.uploaded > VIEJA).map(o => o.key); if (v.length) await R2.delete(v); cursor = l.truncated && l.cursor; } while (cursor); }
class No extends Error { constructor(c, s) { super(c); this.s = s; } }
export async function onRequest({request, env, waitUntil}) {
  const R2 = env.RESUMENES_BUCKET; if (!['GET', 'POST'].includes(request.method)) return json({error: 'method'}, 405); if (!R2) return json({error: 'sin_servidor'}, 503); if (limited(request, 120)) return json({error: 'rate'}, 429);
  if (waitUntil && Date.now() - barrida > 36e5) { barrida = Date.now(); waitUntil(barre(R2).catch(e => console.error('barre', e.message))); }
  const lee = async i => { const o = await R2.get('partidas/' + i); if (!o) return null; const v = await o.json(); if (v.fin && Date.now() - v.t > 6e4) { await R2.delete('partidas/' + i); return null; } return {v, e: o.etag}; }; // por si no alcanzó a borrarse sola
  const pon = (i, v, e) => R2.put('partidas/' + i, JSON.stringify({...v, t: Date.now()}), {httpMetadata: {contentType: 'application/json'}, ...(v.vivo && !v.fin && {customMetadata: {j: v.j, n: String(v.m.length)}}), ...(e && {onlyIf: {etagMatches: e}})}); // null si alguien escribió antes
  const hora = o => o.r ? {r: o.r, c: o.tm, e: o.tt ? Date.now() - o.tt : 0, f: caido(o)} : {};
  const quien = (o, k) => k === o.a ? 0 : k === o.b ? 1 : -1, vista = (i, o, k) => ({i, j: o.j, yo: (quien(o, k) + o.g) % 2, b: !!o.b, v: !!o.vivo, x: o.x != null && o.x !== quien(o, k), g: o.g, m: o.m, ...hora(o)}); // en la partida g empieza quien la creó si g es par
  // Lee, cambia y guarda; f devuelve lo nuevo, o nada si no hay que guardar
  const cambia = async (i, k, f) => { for (let q = 0; q < 5; q++) { const z = await lee(i); if (!z) throw new No('no_existe', 404); const n = f(z.v); if (!n || await pon(i, n, z.e)) return vista(i, n || z.v, k); } throw new No('servidor', 503); };
  // La sala solo existe mientras la partida se muestra. shortcut: un solo archivo por sala (R2 acepta ~1 escritura por segundo), pasar a Durable Objects si una partida junta más de 50 personas
  const sala = async (i, f) => { for (let q = 0; q < 5; q++) { const z = await lee(i + '-sala'); if (!z) return; const n = f(z.v); if (!n) return z.v; if (await pon(i + '-sala', n, z.e)) return n; } throw new No('servidor', 503); };
  const miran = z => Object.values(z.w).filter(t => Date.now() - t < MIRA).length, charla = (z, s) => { const u = z.c.at(-1)?.i || 0; return {q: miran(z), s: u, c: z.c.filter(x => s > u || x.i > s).map(({u, ...x}) => x)}; };
  // Lo nuevo de la sala para quien ya tiene hasta el mensaje s y vio q personas
  // Quien mira se cuenta con una marca que no se puede revertir ni sirve fuera de esta partida; hasta 20 por conexión, para que nadie infle el número
  const marca = async (i, w) => { const h = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${env.SESSION_SECRET || ''}|${i}|${t}`)))].slice(0, 6).map(b => b.toString(16).padStart(2, '0')).join(''); return [await h(deQuien(request)), await h(w)]; };
  const cierra = async i => { await R2.delete(`partidas/${i}-sala`); const p = new Promise(r => setTimeout(r, env.CIERRE || 2e4)).then(() => R2.delete(['partidas/' + i, `partidas/${i}-sala`])).catch(e => console.error('cierra', e.message)); waitUntil?.(p); };
  // Se acabó el tiempo: queda escrito una sola vez, y quien lo escribe cierra la partida
  const vencida = async (i, z) => { if (!z.v.fin && caido(z.v)) { const n = {...z.v, fin: 1, cae: 1}; if (await pon(i, n, z.e)) { z.v = n; await cierra(i); } } };
  const novedad = async (i, q) => { if (!q.has('s')) return; const z = await lee(i + '-sala'); if (!z) return; const h = charla(z.v, +q.get('s')); return {h, hay: h.s !== +q.get('s') || h.q !== +q.get('q')}; };
  const mia = (o, k) => { const y = quien(o, k); if (y < 0) throw new No('ajeno', 403); return y; };
  try {
    if (request.method === 'GET') {
      const q = new URL(request.url).searchParams;
      if (q.has('vivos')) { if (Date.now() - vivos.t > 5e3) { const l = await R2.list({prefix: 'partidas/', include: ['customMetadata']}); vivos = {t: Date.now(), l: l.objects.filter(o => o.customMetadata?.j && Date.now() - +o.uploaded < QUIETA).sort((a, b) => b.uploaded - a.uploaded).slice(0, 30).map(o => ({i: o.key.slice(9), j: o.customMetadata.j, n: +o.customMetadata.n}))}; } return json({l: vivos.l}); }
      if (q.has('ver')) { const i = q.get('ver'); if (!ID.test(i)) return json({error: 'datos'}, 400);
        const w = request.headers.get('X-Clave') || ''; if (CLAVE.test(w)) await marca(i, w).then(([c, n]) => sala(i, z => { const y = Object.entries(z.w).filter(x => Date.now() - x[1] < MIRA), id = c + n; if (Date.now() - (z.w[id] || 0) < 25e3 || !z.w[id] && (y.length > 299 || y.filter(x => x[0].startsWith(c)).length > 19)) return; return {...z, w: {...Object.fromEntries(y), [id]: Date.now()}}; })).catch(e => console.error('sala', e.message));
        for (const hasta = Date.now() + (+env.ESPERA || 2e4); ;) { const z = await lee(i); if (!z?.v.vivo) return json({error: z ? 'privada' : 'no_existe'}, z ? 403 : 404); await vencida(i, z); const {j, g, m, x} = z.v, y = await novedad(i, q); if (y?.hay || q.has('f') && caido(z.v) !== (q.get('f') === '1') || g !== +q.get('g') || m.length !== +q.get('n') || (x != null) !== (q.get('x') === '1') || Date.now() > hasta) return json({i, j, g, m, x: x != null, yo: 0, b: true, v: true, ...hora(z.v), h: y?.h}); await new Promise(r => setTimeout(r, 1500)); } }
      const i = q.get('i'), k = request.headers.get('X-Clave') || '', g = +q.get('g'), n = +q.get('n'), b = q.get('b') === '1', en = q.get('v') === '1', x = q.get('x') === '1'; if (!ID.test(i) || !CLAVE.test(k)) return json({error: 'datos'}, 400); let late = false;
      for (const hasta = Date.now() + (+env.ESPERA || 2e4); ;) {
        const z = await lee(i); if (!z) return json({error: 'no_existe'}, 404); mia(z.v, k); await vencida(i, z); const v = vista(i, z.v, k), y = z.v.vivo && await novedad(i, q); if (y) v.h = y.h; if (y?.hay || q.has('f') && !!v.f !== (q.get('f') === '1') || v.g !== g || v.m.length !== n || v.b !== b || v.v !== en || v.x !== x || Date.now() > hasta) return json(v);
        if (z.v.azar && !v.b && !late) { late = true; const e = await lee(cola(v.j, v.r)); if (!e || e.v.i === i || Date.now() - e.v.t > VIVA) await pon(cola(v.j, v.r), {i}, e?.e); } await new Promise(r => setTimeout(r, z.v.r ? 700 : 1200));
      }
    }
    let p; try { const s = await request.text(); if (s.length > 700) throw 0; p = JSON.parse(s); } catch { return json({error: 'body'}, 400); }
    const {a, i, k, j, r} = p || {}; if (!ID.test(i) || !CLAVE.test(k)) return json({error: 'datos'}, 400);
    if (a === 'crea' || a === 'busca') {
      if (!Object.hasOwn(MOV, j) || r && (j !== 'ajedrez' || !Object.hasOwn(RITMO, r))) return json({error: 'datos'}, 400); if (limited(request, 20, 'crea ')) return json({error: 'rate'}, 429); let e;
      if (a === 'busca') { e = await lee(cola(j, r)); if (e?.v.i && e.v.i !== i && Date.now() - e.v.t < VIVA && await pon(cola(j, r), {i: ''}, e.e)) try { return json(await cambia(e.v.i, k, o => { if (o.b || o.a === k || o.x != null) throw new No('llena', 409); return corre({...o, b: k}); })); } catch { /* ese rival ya no está: se queda esperando a otro */ } }
      const z = await lee(i); if (z && Date.now() - z.v.t < VIEJA) return json({error: 'existe'}, 409); const o = {j, a: k, g: 0, m: [], ...base(r), ...(a === 'busca' && {azar: 1})}; if (!await pon(i, o, z?.e)) return json({error: 'existe'}, 409);
      if (a === 'busca') { e = await lee(cola(j, r)); if (!e?.v.i || Date.now() - e.v.t > VIVA) await pon(cola(j, r), {i}, e?.e); } return json(vista(i, o, k));
    }
    if (a === 'une') return json(await cambia(i, k, o => { const y = quien(o, k); if (y >= 0) { if (o.x !== y) return; const {x, ...r} = o; return r; } if (o.b) throw new No('llena', 409); return corre({...o, b: k}); }));
    if (a === 'mueve') { let fin = false; const v = await cambia(i, k, o => { fin = false; const y = mia(o, k); if (p.g !== o.g || p.n !== o.m.length || !o.b || (y + o.g) % 2 !== p.n % 2 || p.n >= MAX[o.j]) { if (p.g === o.g && o.m[p.n] === p.m) return; throw new No('turno', 409); } if (typeof p.m !== 'string' || !MOV[o.j].test(p.m)) throw new No('datos', 400); if (o.cae) throw new No('tiempo', 409); const z = juega(o, p.m); if (!z) throw new No('ilegal', 409); const n = {...o, ...z}; fin = !!n.fin; if (!o.r) return n;
      const l = p.n % 2, usa = Math.max(0, Date.now() - o.tt - GRACIA), [, mas, extra = 0] = RITMO[o.r]; if (usa > o.tm[l]) throw new No('tiempo', 409); n.tm = [...o.tm]; n.tm[l] += mas - usa + (p.n >> 1 === 39 ? extra : 0); n.tt = Date.now(); return n; }); if (fin) await cierra(i); return json(v); }
    if (a === 'vivo') { const v = await cambia(i, k, o => { mia(o, k); if (!o.b || o.fin || caido(o)) throw new No('turno', 409); const {vivo, ...q} = o; if (!!vivo === !!p.v) return; return p.v ? {...q, vivo: 1} : q; }); if (!v.v) await R2.delete(`partidas/${i}-sala`); else if (!await lee(i + '-sala')) await pon(i + '-sala', {w: {}, c: []}); return json(v); }
    if (a === 'deja') { const id = (await marca(i, k)).join(''); await sala(i, z => { if (!z.w[id]) return; const {[id]: _, ...w} = z.w; return {...z, w}; }); return json({i}); }
    if (a === 'dice') {
      const u = await sesion(request, env); if (u?.provider !== 'google') return json({error: 'sesion'}, 401); const x = typeof p.x === 'string' ? [...p.x.replace(/[\p{C}\s]+/gu, ' ').replace(/(.)\1{4,}/gu, '$1$1$1').trim()].slice(0, 100).join('') : ''; if (!x) return json({error: 'datos'}, 400); if (/https?:|www\.|\b[\w-]+\.(com|net|org|pe|io|gg|me|ly|xyz)\b/i.test(x)) return json({error: 'enlace'}, 400);
      const [n1 = 'Alguien', n2 = ''] = String(u.name || '').replace(/[^\p{L}\s]/gu, '').trim().split(/\s+/).filter(Boolean), n = n1.slice(0, 16) + (n2 ? ` ${n2[0]}.` : ''); // sin el apellido completo
      const f = /^https:\/\/[\w-]+\.googleusercontent\.com\/[^\s"'<>]{1,500}$/.test(u.avatar || '') ? u.avatar : undefined;
      const z = await sala(i, z => { // contra el spam: 3 s entre mensajes, 5 cada medio minuto y nada repetido
        const l = z.c.filter(c => c.u === u.sub), hace = c => Date.now() - c.t; if (l.length && hace(l.at(-1)) < 3e3 || l.filter(c => hace(c) < 3e4).length > 4) throw new No('calma', 429); if (l.slice(-5).some(c => c.x.toLowerCase() === x.toLowerCase())) throw new No('repetido', 409); return {...z, c: [...z.c, {i: (z.c.at(-1)?.i || 0) + 1, t: Date.now(), u: u.sub, n, f, x}].slice(-100)}; }); if (!z) throw new No('privada', 403); return json({h: charla(z, +p.s || 0)});
    }
    if (a === 'sale') { const z = await lee(i); if (z && z.v.x === 1 - mia(z.v, k)) { await R2.delete(['partidas/' + i, `partidas/${i}-sala`]); return json({i, borrada: true}); } } // el otro ya había salido
    if (a === 'sale') return json(await cambia(i, k, o => ({...o, x: mia(o, k)})));
    return json({error: 'datos'}, 400);
  } catch (e) { if (e instanceof No) return json({error: e.message}, e.s); console.error('partida', e.message); return json({error: 'servidor'}, 502); }
}
