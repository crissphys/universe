/* El avance de la web en la cuenta, en R2: avance/<usuario>. GET → {d: {clave: {v: texto, t}}, e}. PUT {d: solo lo que cambió, e} → {d, e}; 409 si otro equipo escribió antes.
   Pide la sesión firmada de [[path]].js. Lo junta assets/app/nube.js. */
const TOPE = 15e5, CLAVES = ['plan', 'uni', 'mallas', 'carrera', 'formulas', 'juegos', 'practica', 'retos'];
export const json = (d, status = 200) => new Response(JSON.stringify(d), {status, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'}});
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), un64 = s => new TextDecoder().decode(bytes(s));
// Lo que dice la sesión firmada: {sub, name, provider, exp}
export async function sesion(request, env) {
  try {
    const p = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').split('.'); if (p.length !== 2 || !env.SESSION_SECRET) return null; const enc = new TextEncoder(), key = await crypto.subtle.importKey('raw', enc.encode(env.SESSION_SECRET), {name: 'HMAC', hash: 'SHA-256'}, false, ['verify']);
    if (!await crypto.subtle.verify('HMAC', key, bytes(p[1]), enc.encode(p[0]))) return null; const u = JSON.parse(un64(p[0])); return u.exp >= Date.now() / 1000 && u.sub ? u : null;
  } catch { return null; }
}
export const quien = async (request, env) => String((await sesion(request, env))?.sub || '').replace(/[^\w-]/g, '').slice(0, 120) || null;
export async function onRequest({request, env}) {
  const R2 = env.RESUMENES_BUCKET; if (!['GET', 'PUT'].includes(request.method)) return json({error: 'method'}, 405); if (!R2 || !env.SESSION_SECRET) return json({error: 'sin_servidor'}, 503); const id = await quien(request, env); if (!id) return json({error: 'sesion'}, 401);
  try {
    const o = await R2.get('avance/' + id), v = o ? await o.json() : {d: {}}; if (request.method === 'GET') return json({d: v.d, e: o?.etag || ''});
    let p; try { const s = await request.text(); if (s.length > TOPE) return json({error: 'grande'}, 413); p = JSON.parse(s); if (!p.d || typeof p.d !== 'object' || Array.isArray(p.d)) throw 0; for (const k in p.d) { if (!CLAVES.includes(k) || typeof p.d[k] !== 'string') throw 0; if (p.d[k]) { const x = JSON.parse(p.d[k]); if (!x || typeof x !== 'object') throw 0; } } } catch { return json({error: 'body'}, 400); }
    if ((o?.etag || '') !== p.e) return json({error: 'otro'}, 409); const t = Date.now(); for (const k in p.d) v.d[k] = {v: p.d[k], t}; const s = JSON.stringify(v); if (s.length > 2 * TOPE) return json({error: 'grande'}, 413);
    const r = await R2.put('avance/' + id, s, {httpMetadata: {contentType: 'application/json'}, ...(o && {onlyIf: {etagMatches: o.etag}})}); return r ? json({d: Object.fromEntries(Object.keys(p.d).map(k => [k, {t}]))}) : json({error: 'otro'}, 409);
  } catch (e) { console.error('guardado', e.message); return json({error: 'servidor'}, 502); }
}
