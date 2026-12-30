/* Partidas por internet de los juegos de la app (ajedrez, michi y cuatro en línea), entre dos celulares y sin cuenta.
   POST {a: 'crea', i, j: juego, k: clave} · {a: 'une', i, k} · {a: 'mueve', i, k, g, n, m} · {a: 'otra', i, k, g}
   GET ?i=&k=&g=&n=  espera hasta 20 s a que haya algo nuevo y devuelve {j, yo, b: ya entró, g, m: [jugadas]}. Así una partida entera gasta pocas consultas.
   Cada quien valida las reglas en su celular; aquí se cuida el turno, el orden y que nadie más entre. Mismo servidor que reto.js; sin él responde 503.
   shortcut: las partidas viejas no se borran solas; limpiar /site/universeV1/partidas por fecha si llega a pesar. */
const ID = /^[a-z0-9]{10}$/, MOV = {ajedrez: /^[a-h][1-8][a-h][1-8][qrbn]?$/, michi: /^[0-8]$/, cuatro: /^[0-6]$/}, MAX = {ajedrez: 600, michi: 9, cuatro: 42};
const json = (d, status = 200) => new Response(JSON.stringify(d), {status, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'}});
const RATE = new Map();
function limited(request, max) { const ip = request.headers.get('CF-Connecting-IP') || 'local', now = Date.now(); let h = RATE.get(ip); if (!h || now > h.reset) h = {n: 0, reset: now + 6e4}; h.n++; RATE.set(ip, h); if (RATE.size > 500) for (const [k, v] of RATE) if (now > v.reset) RATE.delete(k); return h.n > max; }
const db = (env, path, init) => fetch(`${env.FIREBASE_DATABASE_URL.replace(/\/+$/, '')}/site/universeV1/partidas/${path}.json?auth=${encodeURIComponent(env.FIREBASE_DATABASE_SECRET)}`, init).then(r => { if (!r.ok) throw new Error('db ' + r.status); return r.json(); });
const lista = o => Object.values(o.m?.['g' + o.g] || {}).sort((x, y) => x.n - y.n).map(x => x.u), quien = (o, k) => k === o.a ? 0 : k === o.b ? 1 : -1;
// En la partida g empieza quien la creó si g es par
const vista = (o, k) => ({j: o.j, yo: (quien(o, k) + o.g) % 2, b: !!o.b, g: o.g, m: lista(o)});
export async function onRequest({request, env}) {
  if (!['GET', 'POST'].includes(request.method)) return json({error: 'method'}, 405); if (!env.FIREBASE_DATABASE_URL || !env.FIREBASE_DATABASE_SECRET) return json({error: 'sin_servidor'}, 503); if (limited(request, 90)) return json({error: 'rate'}, 429);
  try {
    if (request.method === 'GET') {
      const q = new URL(request.url).searchParams, i = q.get('i'), k = q.get('k'), g = +q.get('g'), n = +q.get('n'), b = q.get('b') === '1'; if (!ID.test(i) || !ID.test(k)) return json({error: 'datos'}, 400);
      for (const hasta = Date.now() + (+env.ESPERA || 2e4); ;) { const o = await db(env, i); if (!o) return json({error: 'no_existe'}, 404); if (quien(o, k) < 0) return json({error: 'ajeno'}, 403); const v = vista(o, k); if (v.g !== g || v.m.length !== n || v.b !== b || Date.now() > hasta) return json(v); await new Promise(r => setTimeout(r, 1500)); }
    }
    let p; try { const s = await request.text(); if (s.length > 300) throw 0; p = JSON.parse(s); } catch { return json({error: 'body'}, 400); }
    const {a, i, k} = p || {}; if (!ID.test(i) || !ID.test(k)) return json({error: 'datos'}, 400); const pon = (path, v) => db(env, `${i}${path}`, {method: 'PUT', body: JSON.stringify(v)}); let o = await db(env, i);
    if (a === 'crea') { if (!MOV[p.j]) return json({error: 'datos'}, 400); if (o) return json({error: 'existe'}, 409); o = {j: p.j, a: k, g: 0, t: Date.now()}; await pon('', o); return json(vista(o, k)); }
    if (!o) return json({error: 'no_existe'}, 404);
    if (a === 'une') { if (quien(o, k) >= 0) return json(vista(o, k)); if (o.b) return json({error: 'llena'}, 409); await pon('/b', k); o = await db(env, i); return quien(o, k) < 0 ? json({error: 'llena'}, 409) : json(vista(o, k)); }
    const yo = quien(o, k); if (yo < 0) return json({error: 'ajeno'}, 403);
    if (a === 'mueve') { const l = lista(o); if (p.g !== o.g || p.n !== l.length || !o.b || (yo + o.g) % 2 !== p.n % 2 || p.n >= MAX[o.j]) return l[p.n] === p.m && p.g === o.g ? json(vista(o, k)) : json({error: 'turno'}, 409); if (typeof p.m !== 'string' || !MOV[o.j].test(p.m)) return json({error: 'datos'}, 400); await pon(`/m/g${o.g}/n${p.n}`, {n: p.n, u: p.m}); return json({...vista(o, k), m: [...l, p.m]}); }
    if (a === 'otra') { if (p.g === o.g) { if (!lista(o).length) return json(vista(o, k)); await db(env, i, {method: 'PATCH', body: JSON.stringify({g: o.g + 1})}); o.g++; } return json(vista(o, k)); }
    return json({error: 'datos'}, 400);
  } catch (e) { console.error('partida', e.message); return json({error: 'servidor'}, 502); }
}
