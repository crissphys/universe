// Va en el <head>: pone tema, color, letra, contraste y movimiento guardados antes de pintar la primera pantalla. Se eligen en Opciones.
{
  const root = document.documentElement, sys = matchMedia('(prefers-color-scheme: light)'), get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const look = () => {
    let p = {}; try { p = JSON.parse(get('universe_app_pref')) || {}; } catch { /* sin guardado */ }
    root.dataset.theme = p.auto ? sys.matches ? 'light' : 'dark' : get('universe_theme') === 'light' ? 'light' : 'dark';
    for (const [k, v] of [['color', p.color], ['letra', p.letra], ['nitido', p.nitido], ['calma', p.calma]]) v ? root.dataset[k] = v : delete root.dataset[k];
  };
  look(); addEventListener('look', look); sys.addEventListener('change', look); addEventListener('storage', look);
}
// La U de carga: se quita cuando app.js avisa que la primera pantalla está lista. Si algo no llega a bajar, ofrece reintentar en vez de quedarse ahí.
{
  let done = false; const box = () => document.getElementById('carga'), fail = () => { const b = box(); if (done || !b) return; for (const x of b.querySelectorAll('p, button')) x.hidden = false; b.querySelector('button').onclick = () => location.reload(); };
  addEventListener('lista', () => { done = true; clearTimeout(t); const b = box(); if (!b) return; b.classList.add('fin'); setTimeout(() => b.remove(), 220); });
  addEventListener('error', e => { if (!done && (e.target?.type === 'module' || e.error)) fail(); }, true); const t = setTimeout(fail, 15000);
}
