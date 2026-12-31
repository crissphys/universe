// La pizarra junto a la pregunta: panel a la derecha en computadora, hoja inferior en el teléfono. El dibujo de cada pregunta se guarda en este equipo.
import {pizarra, saved, drawn, clear, capture} from '/assets/app/pizarra.js';
import {fitFigures, ensureKatex} from '/simulacrosuni/pregunta.js?v=20261231-sx67';
// formulas(): si aquí se pueden escribir fórmulas; en los retos no.
export function tablero(formulas = () => true) {
  const mate = t => window.katex ? katex.renderToString(t, {throwOnError: false, displayMode: true, errorColor: '#e0342f', maxSize: 20, maxExpand: 200}) : '';
  let caja, pad, pz, k, card, quien; const css = () => new Promise(ok => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/simulacrosuni/tablero.css?v=20261230-sx66'; l.onload = l.onerror = ok; document.head.append(l); });
  const abierta = () => !!pad && !pad.hidden, figs = () => [...card?.querySelectorAll('.sx-fig--svg') || []].map(f => capture(f.innerHTML, fitFigures));
  const cierra = () => { if (!abierta()) return; pad.hidden = true; document.body.classList.remove('con-pz'); quien?.isConnected && quien.focus({preventScroll: true}); };
  const muestra = todo => { pad.classList.toggle('sin-fx', !formulas()); return pz.open(k, figs, todo); };
  return {
    async abre(key = k, c = card, todo = false) {
      if (abierta() && key === k) return cierra(); quien = document.activeElement; k = key; card = c;
      if (!pz) { await Promise.all([css(), ensureKatex()]); caja = document.createElement('div'); caja.className = 'pz-caja'; caja.innerHTML = '<section class="pz" aria-label="Pizarra" hidden></section>'; document.body.append(caja); pad = caja.firstChild; pz = pizarra(pad, cierra, mate); pad.addEventListener('keydown', e => { if (e.key === 'Escape') cierra(); }); }
      pad.hidden = false; document.body.classList.add('con-pz'); muestra(todo);
    },
    sigue(key, c) { k = key; card = c; if (abierta()) muestra(); }, cierra, borra: clear,
    hechas: async p => [...await saved(p)].filter(x => drawn(x[1])).map(x => x[0]).sort((a, b) => a - b)
  };
}
