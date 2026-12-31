/* Retos de /simulacrosuni/retos, sin cuenta y sin Firebase: cada reto es un archivo en R2, retos/<código>.
   POST {a: 'crea', k: clave, de, t: título, q: [preguntas «examen/prueba:n»] | s: «examen/prueba» | z: pregunta propia} → {i}
   POST {a: 'responde', i, k, de, ms, r: «10110…»}  o, en un simulacro, {…, ok, p: puntaje, m: máximo}. Vale la primera respuesta de cada quien.
   GET ?i=&k=  → {i, t, de, n, q|s|z, mio, f: fecha, r: [{de, r|ok p m, ms, yo}]}. Las claves de los demás nunca salen. */
import {clean} from '../../assets/app/pregunta.js';
const ID = /^[a-z0-9]{5}$/, CLAVE = /^[a-z0-9]{10}$/, PREG = /^[\w-]{1,40}\/[\w-]{1,40}:\d{1,3}$/, SIM = /^[\w-]{1,40}\/[\w-]{1,40}$/, TOPE = 100, ABC = 'abcdefghjkmnpqrstuvwxyz23456789';
export const limpio = (v, n = 24) => String(v || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
// Una pregunta propia lleva texto y foto: las fórmulas no se publican.
const sinFormulas = v => v && JSON.parse(JSON.stringify(v), (_, x) => typeof x === 'string' ? x.replace(/\\[()[\]]|\$\$/g, '') : x);
const json = (d, status = 200) => new Response(JSON.stringify(d), {status, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'}}), ent = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
const RATE = new Map(); function limited(k, max) { const now = Date.now(); let h = RATE.get(k); if (!h || now > h.reset) h = {n: 0, reset: now + 6e4}; h.n++; RATE.set(k, h); if (RATE.size > 500) for (const [x, v] of RATE) if (now > v.reset) RATE.delete(x); return h.n > max; }
export async function onRequest({request, env}) {
  const R2 = env.RESUMENES_BUCKET, ip = request.headers.get('CF-Connecting-IP') || 'local'; if (!['GET', 'POST'].includes(request.method)) return json({error: 'method'}, 405); if (!R2) return json({error: 'sin_servidor'}, 503); if (limited(ip, 900)) return json({error: 'rate'}, 429);
  try {
    if (request.method === 'GET') {
      const q = new URL(request.url).searchParams, i = q.get('i'), k = q.get('k'); if (!ID.test(i)) return json({error: 'datos'}, 400); const o = await R2.get('retos/' + i); if (!o) return json({error: 'no_existe'}, 404);
      const {k: autor, r, ...v} = await o.json(); return json({i, ...v, mio: autor === k, r: r.map(({k: x, ...y}) => ({...y, ...(x === k && {yo: 1})}))});
    }
    let p; try { const s = await request.text(); if (s.length > 4e5) return json({error: 'grande'}, 413); p = JSON.parse(s); } catch { return json({error: 'body'}, 400); }
    const {a, k} = p || {}; if (!CLAVE.test(k)) return json({error: 'datos'}, 400);
    if (a === 'crea') {
      if (limited('crea' + ip, 30)) return json({error: 'rate'}, 429); const v = {k, de: limpio(p.de), t: limpio(p.t, 80), f: Date.now(), r: []};
      if (Array.isArray(p.q)) { if (!p.q.length || p.q.length > 20 || !p.q.every(x => typeof x === 'string' && PREG.test(x)) || new Set(p.q).size !== p.q.length) return json({error: 'datos'}, 400); v.q = p.q; v.n = p.q.length; } else if (typeof p.s === 'string' && SIM.test(p.s)) v.s = p.s; else { v.z = clean(sinFormulas(p.z)); if (!v.z) return json({error: 'datos'}, 400); v.n = 1; }
      for (let q = 0; q < 6; q++) { const i = Array.from(crypto.getRandomValues(new Uint8Array(5)), x => ABC[x % ABC.length]).join(''); if (await R2.get('retos/' + i)) continue; await R2.put('retos/' + i, JSON.stringify(v), {httpMetadata: {contentType: 'application/json'}}); return json({i}); }
      return json({error: 'servidor'}, 503);
    }
    if (a !== 'responde' || !ID.test(p.i) || !ent(p.ms, 0, 864e5)) return json({error: 'datos'}, 400);
    for (let q = 0; q < 5; q++) { // si dos responden a la vez, el segundo vuelve a leer
      const o = await R2.get('retos/' + p.i); if (!o) return json({error: 'no_existe'}, 404); const v = await o.json(); if (v.r.some(x => x.k === k)) return json({ok: true, ya: true}); if (v.r.length >= TOPE) return json({error: 'lleno'}, 409);
      const x = {k, de: limpio(p.de) || 'Alguien', ms: Math.round(p.ms), f: Date.now()}; if (v.s) { if (!ent(p.ok, 0, 200) || !ent(p.p, -2000, 2000) || !ent(p.m, 1, 2000)) return json({error: 'datos'}, 400); Object.assign(x, {ok: p.ok, p: p.p, m: p.m}); } else { if (typeof p.r !== 'string' || !/^[01]+$/.test(p.r) || p.r.length !== v.n) return json({error: 'datos'}, 400); x.r = p.r; }
      if (await R2.put('retos/' + p.i, JSON.stringify({...v, r: [...v.r, x]}), {httpMetadata: {contentType: 'application/json'}, onlyIf: {etagMatches: o.etag}})) return json({ok: true});
    }
    return json({error: 'servidor'}, 503);
  } catch (e) { console.error('reto', e.message); return json({error: 'servidor'}, 502); }
}
