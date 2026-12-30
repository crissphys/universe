// El avance en la cuenta: al entrar, junta lo del equipo con lo guardado y lo vuelve a guardar. Sin sesión no hace nada. Prueba: tools/test-app-nube.mjs
import {read, write, api, token} from './util.js';
export const S1 = 'universe_app_v1', EX = 'universe-admission-exams-v1', MARK = 'universe_app_nube';
const max = (a = {}, b = {}) => { const o = {...a}; for (const k in b) o[k] = Math.max(o[k] || 0, b[k]); return o; };
// a y b: {s: progreso, e: simulacros}. Nada se pierde: rachas y notas se suman; lo que se elige (vía, ciclo, carrera) queda como en el más reciente.
// visto: cuándo se guardó por última vez desde aquí; una fallada que ya no está aquí solo vuelve si otro equipo escribió después
export function junta(a, b, visto = 0) {
  if (!b?.s) return a; if (!a?.s) return b; const [n, v] = (a.s.t || 0) >= (b.s.t || 0) ? [a, b] : [b, a], topics = {...v.s.topics};
  for (const w in n.s.topics) topics[w] = [...new Set([...(topics[w] || []), ...n.s.topics[w]])];
  const wrong = {...n.s.wrong}; for (const id in v.s.wrong) if (!wrong[id] && (n === b || (b.s.t || 0) > visto)) wrong[id] = v.s.wrong[id];
  const e = structuredClone(n.e || {}); for (const x in v.e || {}) for (const t in v.e[x]) { const p = e[x]?.[t], q = v.e[x][t]; if (!p || !p.end && q.end || p.end && q.end > p.end) (e[x] ||= {})[t] = q; }
  return {s: {...v.s, ...n.s, days: max(a.s.days, b.s.days), taken: max(a.s.taken, b.s.taken), topics, wrong, best: Math.max(a.s.best || 0, b.s.best || 0), mins: Math.max(a.s.mins || 0, b.s.mins || 0)}, e};
}
let busy = false, again = false, last = '';
const here = () => ({s: read(S1), e: read(EX)});
// aplica(s): app.js cambia su estado sin volver a cargar
export async function sube(aplica) {
  if (!token()) return; if (busy) { again = true; return; } busy = true;
  try {
    const now = JSON.stringify(here()); if (now === last) return; const r = await api('/api/progreso').catch(e => e.status === 404 ? {} : Promise.reject(e)), mine = here(), j = junta(mine, r.d, read(MARK, 0)), t = JSON.stringify(j);
    if (t !== JSON.stringify(mine)) { write(S1, j.s); write(EX, j.e); aplica(j.s); } if (t !== JSON.stringify(r.d)) await api('/api/progreso', {d: j}, 'PUT'); last = JSON.stringify(here()); write(MARK, Date.now());
  } catch { /* sin conexión o sin servidor: se queda en el equipo y se intenta luego */ } finally { busy = false; if (again) { again = false; sube(aplica); } }
}
