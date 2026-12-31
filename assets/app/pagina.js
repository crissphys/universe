// Botón para volver arriba de las páginas generadas
import {$, calm} from './util.js';
const t = $('.totop');
if (t) {
  const pon = () => { const y = scrollY, max = document.documentElement.scrollHeight - innerHeight, on = y > 700; t.classList.toggle('is-on', on); t.tabIndex = on ? 0 : -1; t.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(3) : 0); };
  addEventListener('scroll', pon, {passive: true}); pon(); t.onclick = () => scrollTo({top: 0, behavior: calm.matches ? 'auto' : 'smooth'});
}
try { if (localStorage.getItem('universe_auth_token')) import('./nube.js'); } catch { /* sin almacenamiento */ }
