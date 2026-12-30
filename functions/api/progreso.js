/* El avance de la app en la cuenta (racha, falladas, temas y notas). GET devuelve {d}, PUT guarda {d}. Pide la misma sesión que [[path]].js.
   Usa SESSION_SECRET y FIREBASE_DATABASE_URL / FIREBASE_DATABASE_SECRET; sin ellas responde 503 y la app sigue guardando en el equipo. Lo junta app/nube.js. */
const TOP = 6e5, json = (d, status = 200) => new Response(JSON.stringify(d), {status, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'}});
const b64 = b => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), un64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
export async function quien(request, env) {
  try {
    const p = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').split('.'); if (p.length !== 2 || !env.SESSION_SECRET) return null; const enc = new TextEncoder(), key = await crypto.subtle.importKey('raw', enc.encode(env.SESSION_SECRET), {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']);
    if (b64(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(p[0])))) !== p[1]) return null; const u = JSON.parse(un64(p[0])); return u.exp >= Date.now() / 1000 && u.sub ? String(u.sub).replace(/[^\w-]/g, '').slice(0, 120) : null;
  } catch { return null; }
}
export async function onRequest({request, env}) {
  if (!['GET', 'PUT'].includes(request.method)) return json({error: 'method'}, 405); if (!env.SESSION_SECRET || !env.FIREBASE_DATABASE_URL || !env.FIREBASE_DATABASE_SECRET) return json({error: 'sin_servidor'}, 503);
  const id = await quien(request, env); if (!id) return json({error: 'sesion'}, 401); const url = `${env.FIREBASE_DATABASE_URL.replace(/\/+$/, '')}/site/universeV1/progresoApp/${id}.json?auth=${encodeURIComponent(env.FIREBASE_DATABASE_SECRET)}`;
  try {
    // d va como texto: las llaves traen «/» y «:», que la base no acepta
    if (request.method === 'GET') { const r = await fetch(url); if (!r.ok) throw new Error('db ' + r.status); const v = await r.json(); return json({d: v?.d ? JSON.parse(v.d) : null}); }
    let d; try { const t = await request.text(); if (t.length > TOP) return json({error: 'grande'}, 413); d = JSON.parse(t).d; if (typeof d?.s !== 'object' || typeof d?.e !== 'object') throw 0; } catch { return json({error: 'body'}, 400); }
    const r = await fetch(url, {method: 'PUT', body: JSON.stringify({d: JSON.stringify({s: d.s, e: d.e}), t: Date.now()})}); if (!r.ok) throw new Error('db ' + r.status); return json({ok: true});
  } catch (e) { console.error('progreso', e.message); return json({error: 'servidor'}, 502); }
}
