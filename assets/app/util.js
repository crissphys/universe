// Piezas sueltas que usan fórmulas, juegos y mallas. Es la única de assets/app/ que no es copia exacta de la app.
export const $ = (s, r = document) => r.querySelector(s);
export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
export const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`, num = (n, d) => n.toLocaleString('es-PE', {minimumFractionDigits: d, maximumFractionDigits: d});
const still = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'); export const calm = {get matches() { return !!still?.matches; }};
export const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const vibrate = p => navigator.vibrate?.(p);
export const read = (k, d = {}) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin espacio o en privado: sigue sin guardar */ } };
const cache = {}; export const json = u => cache[u] ||= fetch(u).then(r => r.ok ? r.json() : Promise.reject(r.status)).catch(e => { delete cache[u]; throw e; });
export const script = (u, g) => window[g] && g ? Promise.resolve() : cache[u] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => { delete cache[u]; s.remove(); no(new Error(u)); }; document.head.append(s); });
export const FAIL = '<div class="fail"><p>No se pudo cargar. Revisa tu conexión.</p><button class="btn" type="button" data-retry>Reintentar</button></div>';
