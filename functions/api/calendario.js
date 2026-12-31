/* El plan de estudio como calendario suscrito, para Google Calendar, Apple y Outlook. Sale de lo que guarda guardado.js.
   Con sesión: GET → {k: clave o ''}; POST {a: 'crea' | 'quita'} → {k}. Sin sesión: GET ?k=clave → el .ics. Quien tiene el enlace ve el plan; «quita» lo apaga. */
import {quien, json} from './guardado.js';
import {calendario} from '../../assets/app/ics.js';
export async function onRequest({request, env}) {
  const R2 = env.RESUMENES_BUCKET, k = (new URL(request.url).searchParams.get('k') || '').replace(/\.ics$/, ''); if (!['GET', 'HEAD', 'POST'].includes(request.method)) return json({error: 'method'}, 405); if (!R2) return json({error: 'sin_servidor'}, 503);
  try {
    if (k) {
      const no = () => new Response('Este calendario ya no existe.', {status: 404}); if (request.method === 'POST' || !/^[a-f0-9]{32}$/.test(k)) return no(); const u = await R2.get('calendario/' + k).then(o => o?.json()); if (!u) return no();
      const v = await R2.get('avance/' + u.id).then(o => o?.json()), lee = x => { try { return JSON.parse(v.d[x].v); } catch { return null; } }; // desde hace dos semanas: lo reciente no desaparece del calendario
      return new Response(calendario({plan: lee('plan'), uni: lee('uni')}, new Date(Date.now() - 5 * 36e5 - 14 * 864e5).toISOString().slice(0, 10)), {headers: {'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': 'inline; filename="plan-universe.ics"', 'Cache-Control': 'private, max-age=600', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff'}});
    }
    const id = await quien(request, env); if (!id) return json({error: 'sesion'}, 401); const o = await R2.get('calendario-de/' + id).then(x => x?.json()); if (request.method !== 'POST') return json({k: o?.k || ''});
    const {a} = await request.json().catch(() => ({})); if (a === 'quita') { if (o?.k) { await R2.delete('calendario/' + o.k); await R2.delete('calendario-de/' + id); } return json({k: ''}); } if (a !== 'crea') return json({error: 'datos'}, 400);
    if (o?.k) return json({k: o.k}); const n = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''); await R2.put('calendario/' + n, JSON.stringify({id})); await R2.put('calendario-de/' + id, JSON.stringify({k: n})); return json({k: n});
  } catch (e) { console.error('calendario', e.message); return json({error: 'servidor'}, 502); }
}
