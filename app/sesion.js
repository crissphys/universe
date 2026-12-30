// Cuenta: el servidor (/api/auth) comprueba la identidad de Google y entrega la sesión que se guarda en el equipo.
import {read, write, token, api, script} from './util.js';
const TOKEN = 'universe_auth_token', USER = 'universe_google_user', CLIENT = '410302293146-nr50k7kovcpd5kuekfd49ddqc041612g.apps.googleusercontent.com';
// En los enlaces de prueba no se entra: Google y el servidor solo aceptan el dominio propio
export const cuentas = !/\.pages\.dev$/.test(globalThis.location?.hostname);
let now = null; const emit = () => dispatchEvent(new Event('sesion')), forget = () => { now = null; for (const k of [TOKEN, USER]) localStorage.removeItem(k); };
export const user = () => now;
export function signOut() { forget(); window.google?.accounts?.id?.disableAutoSelect(); emit(); }
export async function refresh() {
  if (!token()) return; try { now = (await api('/api/auth/me')).user; } catch (e) { if (e.status === 401) forget(); else now = read(USER, null); } emit(); // sin conexión sigue con lo último que se supo
}
// El botón de Google se dibuja en el mismo sitio donde estaba el nuestro.
document.addEventListener('click', async e => {
  const host = e.target.closest?.('[data-google-signin]'); if (!host) return; e.preventDefault(); const slot = document.createElement('div'); slot.className = 'gsi'; slot.setAttribute('role', 'status'); slot.textContent = 'Abriendo Google'; host.replaceWith(slot);
  const back = t => { host.hidden = false; slot.textContent = t; slot.append(host); };
  try {
    const id = (await script('https://accounts.google.com/gsi/client', () => window.google?.accounts?.id));
    id.initialize({client_id: CLIENT, callback: async r => { slot.textContent = 'Entrando'; try { const j = await api('/api/auth/google', {credential: r.credential}); if (!j.user || !j.token) throw new Error('sin sesión'); localStorage.setItem(TOKEN, j.token); write(USER, j.user); localStorage.removeItem('universe_guest_mode'); now = j.user; emit(); } catch { back('No se pudo entrar. Inténtalo otra vez.'); } }});
    slot.textContent = ''; id.renderButton(slot, {theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill', width: 280});
  } catch { back('No se pudo abrir Google. Revisa tu conexión.'); }
});
refresh();
