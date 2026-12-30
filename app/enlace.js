// El enlace de un reto: /app/r/<examen>/<prueba>/<n>?de=Ana. Lleva su propia vista previa (título, texto e imagen), así que basta con enviarlo.
// Sin DOM: también lo usa functions/app/r/[[path]].js. Prueba: tools/test-app-enlace.mjs
import {EXAMS} from './datos/simulacros.js';
export const limpio = v => String(v || '').replace(/[\u0000-\u001f\u007f<>/]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
export const ID = /^[a-z0-9]{10}$/; // de un reto enviado: con él se sabe quién respondió
// «Admisión UNI 2026-1», «Física y Química»
export const examen = (e, t) => e.tests.length < 2 ? [e.title] : [e.byYear && e.kind === 'CEPRE-UNI' ? 'CEPREUNI' : e.title, t.name.replace(/ · /g, ', ')];
const find = (e, t) => { const x = EXAMS.find(y => y.id === e), y = x?.tests.find(z => z.id === t); return y && [x, y]; }, max = t => t.scoring?.max || t.count;
const horas = t => `${String(t.minutes / 60).replace('.', ',')} ${t.minutes === 60 ? 'hora' : 'horas'}`;

// r: {e, t, n} una pregunta, {e, t, p} un simulacro y el puntaje de quien reta, {z} una pregunta propia o {c} una de la comunidad. Todos con de (nombre) e i (ID)
export function enlace({e, t, n, p, z, c, de, i}) {
  const q = new URLSearchParams(); if (de) q.set('de', de); if (p != null) q.set('p', p); if (i) q.set('i', i); const s = q.size ? '?' + q : '';
  return '/app/r/' + (z ? `propia${s}#${z}` : c ? `comunidad/${encodeURIComponent(c)}${s}` : `${e}/${t}${n ? '/' + n : ''}${s}`);
}
// De la dirección al reto; null si no es un enlace de reto
export function lee({pathname, search = '', hash = ''}) {
  const m = pathname.match(/^\/app\/r\/(.+?)\/?$/); if (!m) return null; let a; try { a = m[1].split('/').map(decodeURIComponent); } catch { return null; }
  const q = new URLSearchParams(search), i = q.get('i') || '', r = {de: limpio(q.get('de')), i: ID.test(i) ? i : ''};
  if (a[0] === 'propia') return {...r, z: hash.slice(1)}; if (a[0] === 'comunidad') return /^[\w-]{1,64}$/.test(a[1] || '') ? {...r, c: a[1]} : null;
  const [, t] = find(a[0], a[1]) || []; if (!t) return null; if (a[2]) return /^\d+$/.test(a[2]) && +a[2] > 0 && +a[2] <= t.count ? {...r, e: a[0], t: a[1], n: +a[2]} : null;
  const p = q.get('p'); return {...r, e: a[0], t: a[1], ...(p && +p >= 0 && +p <= max(t) && {p: Math.round(+p)})};
}
// La pantalla de la app que abre ese reto
export const ruta = r => { const w = encodeURIComponent(r.de || ''); return r.z ? `#reto2/z/${r.z}/${w}/${r.i}` : r.c ? `#reto2/c/${r.c}/${w}/${r.i}` : r.n ? `#reto1/${r.e}/${r.t}:${r.n}/${w}/${r.i}` : `#reto3/${r.e}/${r.t}/${w}/${r.p ?? ''}/${r.i}`; };
// Lo que se ve en el chat
export function previa(r) {
  const de = r.de || 'Alguien'; if (!r.e) return {t: `${de} te retó`, d: r.c ? 'Una pregunta de la comunidad. ¿La resuelves?' : 'Con una pregunta que creó. ¿La resuelves?', img: '/app/previa/propia.png'};
  const [e, t] = find(r.e, r.t), x = examen(e, t).join(', ');
  return r.n ? {t: `${de} te retó`, d: `${x}, pregunta ${r.n}. ¿La resuelves?`, img: `/app/previa/${r.e}/${r.t}/${r.n}.png`}
    : {t: `${de} te retó a un simulacro`, d: `${x}. ${t.count} preguntas en ${horas(t)}.${r.p == null ? '' : ` Sacó ${r.p} de ${max(t)}${t.scoring ? ' puntos' : ''}.`} ¿Aceptas?`, img: `/app/previa/${r.e}/${r.t}/todo.png`};
}
