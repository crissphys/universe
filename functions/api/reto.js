/* Quién respondió un reto de la app. Sin cuenta: el que reta guarda un código al azar que solo viaja en su enlace.
   POST {i: código del reto, j: código de quien responde, de: nombre, ok: 0|1} o {…, p: puntaje}   GET ?i=a,b,c → {retos: {a: [{de, ok|p, t}]}}
   Más específico que [[path]].js, así que tiene prioridad. Usa FIREBASE_DATABASE_URL / FIREBASE_DATABASE_SECRET; sin ellas responde 503 y la app sigue igual.
   shortcut: los resultados viejos no se borran solos; limpiar /site/universeV1/retos por fecha si llega a pesar. */
import {ID, limpio} from '../../app/enlace.js';
const RATE = new Map(), TOP = 40;
const json = (d, status = 200) => new Response(JSON.stringify(d), {status, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'}});
function limited(request, max) {
  const ip = request.headers.get('CF-Connecting-IP') || 'local', now = Date.now(); let h = RATE.get(ip); if (!h || now > h.reset) h = {n: 0, reset: now + 6e4};
  h.n++; RATE.set(ip, h); if (RATE.size > 500) for (const [k, v] of RATE) if (now > v.reset) RATE.delete(k); return h.n > max;
}
const db = (env, path, init) => fetch(`${env.FIREBASE_DATABASE_URL.replace(/\/+$/, '')}/site/universeV1/retos/${path}.json?auth=${encodeURIComponent(env.FIREBASE_DATABASE_SECRET)}`, init).then(r => { if (!r.ok) throw new Error('db ' + r.status); return r.json(); });
export async function onRequest({request, env}) {
  if (!['GET', 'POST'].includes(request.method)) return json({error: 'method'}, 405); if (!env.FIREBASE_DATABASE_URL || !env.FIREBASE_DATABASE_SECRET) return json({error: 'sin_servidor'}, 503); if (limited(request, 40)) return json({error: 'rate'}, 429);
  try {
    if (request.method === 'GET') {
      const l = [...new Set((new URL(request.url).searchParams.get('i') || '').split(','))].filter(x => ID.test(x)).slice(0, 20);
      const v = await Promise.all(l.map(i => db(env, i).then(o => Object.values(o || {}).sort((a, b) => a.t - b.t).slice(0, TOP)))); return json({retos: Object.fromEntries(l.map((i, k) => [i, v[k]]))});
    }
    let b; try { const s = await request.text(); if (s.length > 500) throw 0; b = JSON.parse(s); } catch { return json({error: 'body'}, 400); }
    const p = Number.isFinite(b?.p) && b.p >= -2000 && b.p <= 2000 ? Math.round(b.p) : null, ok = b?.ok === 0 || b?.ok === 1 ? b.ok : null; if (!ID.test(b?.i) || !ID.test(b?.j) || (p === null) === (ok === null)) return json({error: 'datos'}, 400);
    const now = await db(env, b.i) || {}; if (now[b.j]) return json({ok: true}); if (Object.keys(now).length >= TOP) return json({error: 'lleno'}, 409); // vale la primera respuesta
    await db(env, `${b.i}/${b.j}`, {method: 'PUT', body: JSON.stringify({de: limpio(b.de), t: Date.now(), ...(p === null ? {ok} : {p})})}); return json({ok: true});
  } catch (e) { console.error('reto', e.message); return json({error: 'servidor'}, 502); }
}
