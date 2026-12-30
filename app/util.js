export const $ = (s, r = document) => r.querySelector(s);
export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
export const tabs = (list, on) => list.map(([k, n, x]) => `<button type="button" data-k="${esc(k)}" aria-pressed="${k === on}">${esc(n)}${x == null ? '' : ` <small>${x}</small>`}</button>`).join('');
export const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`, num = (n, d) => n.toLocaleString('es-PE', {minimumFractionDigits: d, maximumFractionDigits: d});
// Preferencias elegidas en Opciones; tema.js aplica las que se ven
export const pref = (() => { try { return JSON.parse(localStorage.getItem('universe_app_pref')) || {}; } catch { return {}; } })(), setPref = (k, v) => { pref[k] = v; write('universe_app_pref', pref); dispatchEvent(new Event('look')); };
const still = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'); export const calm = {get matches() { return !!pref.calma || !!still?.matches; }};
export const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const vibrate = p => pref.quieto || navigator.vibrate?.(p);
export const fold = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().trim();
export const title = s => s.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
export const read = (k, d = {}) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin espacio o en privado: sigue sin guardar */ } };
export const cache = {}, json = u => cache[u] ||= fetch(u).then(r => r.ok ? r.json() : Promise.reject(r.status)).catch(e => { delete cache[u]; throw e; });
// g: nombre global que deja el archivo, o una función que dice si ya cargó
export const script = (u, g) => { const has = () => typeof g === 'function' ? g() : window[g]; return has() ? Promise.resolve(has()) : cache[u] ||= new Promise((ok, no) => { const s = document.createElement('script'), bad = () => { delete cache[u]; s.remove(); no(new Error(u)); }; s.src = u; s.onload = () => has() ? ok(has()) : bad(); s.onerror = bad; document.head.append(s); }); };
export const FAIL = '<div class="fail"><p>No se pudo cargar. Revisa tu conexión.</p><button class="btn" type="button" data-retry>Reintentar</button></div>';
export const lead = (n, t) => `<p class="big"><b>${n}</b></p><p>${t}</p>`;
export const stat = (l, c = '') => `<dl class="stats ${c}">${l.map(([v, t]) => `<div><dd>${v}</dd><dt>${t}</dt></div>`).join('')}</dl>`;
export const token = () => { try { return localStorage.getItem('universe_auth_token'); } catch { return null; } };
export async function api(url, body, method = body ? 'POST' : 'GET') {
  const r = await fetch(url, {method, cache: 'no-store', headers: {...(body && {'Content-Type': 'application/json'}), ...(token() && {Authorization: 'Bearer ' + token()})}, body: body && JSON.stringify(body)}), j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || 'error'), {status: r.status, data: j}); return j;
}
export const LENS = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.500-3.500"/></svg>', DOWN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>';
export const search = (id, ph, v = '') => `<form class="find" role="search"><label class="sr" for="${id}">${ph}</label>${LENS}<input id="${id}" type="search" inputmode="none" placeholder="${ph}" value="${esc(v)}" maxlength="80" autocomplete="off" spellcheck="false" enterkeyhint="search"></form>`;
// opts: [[valor, texto]]
export const select = (id, label, opts, on) => `<div class="cut-in"><label for="${id}">${label}</label><span class="sel"><select id="${id}">${opts.map(([v, t]) => `<option value="${esc(v)}"${String(v) === String(on) ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>${DOWN}</span></div>`;
// Fila que se desliza a los lados y, con «Ver todo», se abre en cuadrícula.
export const rail = (t, cards, {id = '', wd, more = cards.length > (wd ? 1 : 2)} = {}) => `<section class="rail"${id && ` id="${id}"`}><div class="sub-r"><h2 class="sub">${esc(t)} <small>${cards.length}</small></h2>${more ? '<button type="button" data-rail aria-expanded="false">Ver todo</button>' : ''}</div><div class="rl${wd ? ' wd' : ''}">${cards.join('')}</div></section>`;
document.addEventListener('click', e => { const b = e.target.closest?.('[data-rail]'); if (!b) return; const s = b.closest('.rail'), on = s.classList.toggle('open'); b.setAttribute('aria-expanded', on); b.textContent = on ? 'Ver menos' : 'Ver todo'; if (!on && s.getBoundingClientRect().top < 0) s.scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth'}); });
