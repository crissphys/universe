/* Uso de la app: recibe lo que junta app/uso.js y lo guarda en Workers Analytics Engine (Cloudflare lo conserva 3 meses).
   Para activarlo: Workers & Pages, el proyecto, Settings, Bindings, Add, Analytics engine, variable USO, dataset universe_app; volver a publicar.
   Sin ese enlace responde 204 y no guarda nada. Se lee con tools/uso.mjs. No recibe nombre, correo ni IP.
   Columnas: index1 equipo | blob1 evento, blob2 detalle, blob3 vía, blob4 ciclo, blob5 primer día, blob6 día del evento | double1 días desde el primero, double2 valor */
const EV = new Set(['abre', 'pantalla', 'cierra', 'elige', 'ronda', 'simulacro', 'reto']), D = /^20\d\d-\d\d-\d\d$/, VIA = new Set(['uni', 'cepre', 'acad', 'otra', 'dentro']), CICLO = new Set(['pre', 'basico', 'ien', 'intensivo']);
export function puntos(b) {
  if (!/^[a-z0-9]{16}$/.test(b?.id) || !D.test(b.d0) || !Array.isArray(b.q)) return null; const num = (v, max) => Number.isFinite(v) ? Math.max(0, Math.min(max, Math.round(v))) : 0;
  return b.q.slice(0, 100).filter(e => EV.has(e?.ev) && D.test(e.d)).map(e => ({indexes: [b.id], blobs: [e.ev, String(e.x ?? '').replace(/[^\w/-]/g, '').slice(0, 40), VIA.has(b.via) ? b.via : '', CICLO.has(b.ciclo) ? b.ciclo : '', b.d0, e.d], doubles: [num(e.k, 3650), num(e.n, 86400)]}));
}
export async function onRequestPost({request, env}) {
  let b; try { const s = await request.text(); if (s.length > 2e4) throw 0; b = JSON.parse(s); } catch { return new Response(null, {status: 400}); }
  const l = puntos(b); if (!l) return new Response(null, {status: 400}); if (env.USO) for (const p of l) env.USO.writeDataPoint(p); return new Response(null, {status: 204});
}
