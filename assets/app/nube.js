// El avance en la cuenta: lo que cambia aquí sube y lo que cambió en otro equipo baja. Sin sesión no hace nada. Servidor: functions/api/guardado.js.
export const CLAVES = {plan: 'universe-plan-v4', uni: 'universe-plan-uni', mallas: 'universe-mallas', carrera: 'universe_uni', formulas: 'universe_formulas', juegos: 'universe_juegos', practica: 'universe_practica', retos: 'universe_retos'}, MARCA = 'universe_nube';
const J = s => { try { return JSON.parse(s) || {}; } catch { return {}; } }, une = (a = [], b = []) => [...new Set([...a, ...b])], mayor = (a = {}, b = {}) => { const o = {...a}; for (const k in b) o[k] = typeof b[k] === 'number' ? Math.max(+o[k] || 0, b[k]) : b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? mayor(o[k] || {}, b[k]) : o[k] ?? b[k]; return o; };
export const huella = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = h * 33 + s.charCodeAt(i) | 0; return s ? s.length + '.' + h : ''; };
// Los dos equipos cambiaron: a es lo de aquí y b lo de la cuenta. Lo que se suma se suma; de dos planes queda el más avanzado.
export function junta(c, a, b) {
  if (!a) return b; if (!b || c === 'carrera') return a; const x = J(a), y = J(b); let r;
  if (c === 'plan' || c === 'uni') { const n = p => [(p.blocks || []).filter(q => q.done).length, (p.blocks || []).length], [m, k] = [n(x), n(y)]; return k[0] > m[0] || k[0] === m[0] && k[1] > m[1] ? b : a; }
  if (c === 'mallas' || c === 'formulas') { r = {...y}; for (const k in x) r[k] = une(x[k], y[k]); } else if (c === 'juegos') r = mayor(x, y);
  else if (c === 'retos') r = {...y, ...x, r: {...y.r, ...x.r}, pend: {...y.pend, ...x.pend}, m: [...(x.m || []), ...(y.m || []).filter(q => !(x.m || []).some(z => z.i === q.i))].sort((p, q) => q.f - p.f).slice(0, 40)};
  else { const [n, v] = (x.t || 0) >= (y.t || 0) ? [x, y] : [y, x]; r = {...v, ...n, days: mayor(x.days, y.days), wrong: {...v.wrong, ...n.wrong}, best: Math.max(x.best || 0, y.best || 0)}; }
  return JSON.stringify(r);
}
// L: lo de aquí {c: texto}. R: lo de la cuenta {c: {v, t}}. M: la marca de la última vez {id, h, t}. → {baja, sube}
export function decide(L, R, M, id) {
  const baja = {}, sube = {}, mia = M.id === id;
  for (const c in CLAVES) { let l = L[c] || ''; const r = R[c], h = M.h?.[c] ?? '', igual = huella(l) === h; if (M.id && !mia && igual && l) { l = ''; baja[c] = r?.v || ''; } // lo que quedó aquí es de otra cuenta, que ya lo tiene guardado
    const cl = mia ? !igual : !!l, cr = !!r && (!mia || r.t !== M.t?.[c]); if (r?.v === l) continue; const f = cl && cr ? junta(c, l, r.v) : cr ? r.v : l; if (f !== (L[c] || '')) baja[c] = f; else delete baja[c]; if (f !== (r?.v || '')) sube[c] = f; }
  return {baja, sube};
}
const lee = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, tok = () => lee('universe_auth_token'), quien = t => { try { return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.split('.')[0].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))).sub || ''; } catch { return ''; } };
const aqui = () => Object.fromEntries(Object.entries(CLAVES).map(([c, k]) => [c, lee(k)])), foto = () => huella(Object.values(aqui()).join('\n'));
export const pide = async (u, body, method = body ? 'POST' : 'GET') => { const r = await fetch(u, {method, cache: 'no-store', headers: {Authorization: 'Bearer ' + tok(), ...(body && {'Content-Type': 'application/json'})}, ...(body && {body: JSON.stringify(body)})}); if (!r.ok) throw Object.assign(new Error(r.status), {status: r.status}); return r.json(); };
let va = null, ultima = '';
export const sincroniza = () => va ||= (async () => {
  try {
    for (let n = 0; n < 3; n++) {
      const id = quien(tok()); if (!id) return false; const R = await pide('/api/guardado'), M = J(lee(MARCA)), L = aqui(), {baja, sube} = decide(L, R.d, M, id); let t = {};
      if (Object.keys(sube).length) try { t = (await pide('/api/guardado', {d: sube, e: R.e}, 'PUT')).d; } catch (e) { if (e.status === 409) continue; throw e; }
      if (Object.entries(CLAVES).some(([c, k]) => c in baja && lee(k) !== L[c])) continue; // cambió mientras tanto: se vuelve a mirar
      for (const c in baja) baja[c] ? localStorage.setItem(CLAVES[c], baja[c]) : localStorage.removeItem(CLAVES[c]);
      const F = {...L, ...baja}; localStorage.setItem(MARCA, JSON.stringify({id, h: Object.fromEntries(Object.keys(CLAVES).map(c => [c, huella(F[c])])), t: Object.fromEntries(Object.keys(CLAVES).map(c => [c, t[c]?.t || R.d[c]?.t || 0]))}));
      ultima = foto(); if (Object.keys(baja).length) dispatchEvent(new CustomEvent('universe:sync', {detail: Object.keys(baja).map(c => CLAVES[c])})); return true;
    } return false;
  } catch { return false; } finally { va = null; }
})();
if (globalThis.document && tok()) { sincroniza(); const mira = () => { if (tok() && foto() !== ultima) sincroniza(); }; setInterval(() => { if (!document.hidden) mira(); }, 15000); document.addEventListener('visibilitychange', () => document.hidden ? mira() : sincroniza()); }

/* ---------- Llevar el plan a otro calendario ---------- */
export async function calendarioDe(archivo) { // archivo(): el .ics para descargar
  let d = document.getElementById('cal-d'); if (!d) { if (!document.querySelector('link[href^="/assets/app/nube.css"]')) await new Promise(ok => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/assets/app/nube.css?v=1'; l.onload = l.onerror = ok; document.head.append(l); }); d = document.createElement('dialog'); d.id = 'cal-d'; d.setAttribute('aria-labelledby', 'cal-t'); document.body.append(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
  const FIN = '<button type="button" data-n="baja">Descargar archivo<small>Una copia, no se actualiza</small></button>', pinta = (x, err = '') => { d.innerHTML = `<header><h2 id="cal-t">Tu plan en otro calendario</h2><button type="button" class="cal-x" data-n="x" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header>${x}<p class="cal-e" role="status">${err}</p>`; };
  const con = k => { const w = `webcal://${location.host}/api/calendario?k=${k}.ics`; pinta(`<p>Se actualiza solo cuando cambias tu plan. Google puede tardar unas horas.</p><div class="cal-l"><a target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?cid=${encodeURIComponent(w)}">Google Calendar</a><a href="${w}">Apple Calendar</a><a target="_blank" rel="noopener" href="https://outlook.live.com/calendar/0/addfromweb?url=${encodeURIComponent(w.replace('webcal', 'https'))}&name=${encodeURIComponent('Mi plan UNIverse')}">Outlook</a><button type="button" data-n="copia">Copiar enlace<small>Para cualquier otro calendario</small></button>${FIN}</div>${k ? '<button type="button" class="cal-q" data-n="quita">Apagar el enlace</button>' : ''}`); };
  const sin = () => pinta(`<p>Entra con tu cuenta y tu plan se guarda, aparece en tus otros equipos y se conecta con Google Calendar, Apple y Outlook.</p><div class="cal-l"><a class="cal-p" href="/account">Entrar con mi cuenta</a>${FIN}</div>`); let k = '';
  d.onclick = async e => { const b = e.target.closest('[data-n]'); if (!b) return; const n = b.dataset.n, err = $e => { d.querySelector('.cal-e').textContent = $e; }; if (n === 'x') d.close(); else if (n === 'baja') archivo(); else if (n === 'copia') { const u = `${location.origin}/api/calendario?k=${k}.ics`; try { await navigator.clipboard.writeText(u); err('Enlace copiado.'); } catch { prompt('Copia el enlace:', u); } } else if (n === 'quita') { try { await pide('/api/calendario', {a: 'quita'}); pinta(`<p>El enlace dejó de funcionar. Los calendarios que lo usaban ya no recibirán cambios.</p><div class="cal-l">${FIN}</div>`); } catch { err('No se pudo apagar. Vuelve a intentarlo.'); } } };
  if (!tok()) { sin(); return d.showModal(); } pinta('<p>Preparando tu calendario…</p>'); d.showModal(); try { await sincroniza(); k = (await pide('/api/calendario', {a: 'crea'})).k; con(k); } catch (e) { if (e.status === 401) sin(); else pinta(`<p>No hay conexión con tu cuenta.</p><div class="cal-l">${FIN}</div>`); }
}
export const descarga = (texto, nombre) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([texto], {type: 'text/calendar'})); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
