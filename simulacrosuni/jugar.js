// Responder una tanda corta de preguntas con la clave al instante. La usan los retos y la práctica diaria.
import {EXAMS} from '/simulacrosuni/exams.js?v=20261231-sx69';
import {loadTest, ensureKatex, ensureChem, typeset, fitMath, fitOptions, fitFigures, questionHTML, LETTERS} from '/simulacrosuni/pregunta.js?v=20261231-sx69';
import {tablero} from '/simulacrosuni/tablero.js?v=20261231-sx69';
import {esc, icon, calm, vibrate} from '/assets/app/util.js';
export {EXAMS};
let enReto = false; const T = tablero(() => !enReto), X = '<path d="m6 6 12 12M18 6 6 18"/>', LAPIZ = '<path d="M4.500 19.500 6 14.500 16 4.500l3.500 3.500-10 10z"/>';
export const parte = id => { const [r, n] = id.split(':'), [e, t] = r.split('/'), x = EXAMS.find(y => y.id === e), y = x?.tests.find(z => z.id === t); return y && +n >= 1 && +n <= y.count ? {id, e: x, t: y, i: n - 1} : null; };
// «UNI 2026-1, Matemática»
export const nombre = (e, t) => e.tests.length > 1 ? `${e.short}, ${t.name.replace(/ · /g, ', ')}` : e.title;
// Carga las pruebas de una lista de preguntas; l trae ids o {id, d: datos ya listos}. Las anuladas no se preguntan.
export async function prepara(l) { const L = l.map(x => typeof x === 'string' ? parte(x) : {...x, e: {}, t: {}, i: 0}).filter(Boolean); await ensureKatex(); await Promise.all(L.map(async x => { x.d ||= await loadTest(x.e, x.t); await ensureChem(x.d); })); return L; }
const dibuja = c => { typeset(c); fitMath(c); fitOptions(c); fitFigures(c); }, html = (x, l, ver) => questionHTML(x.d, x.e, {}, x.i, l, ver).replace(/<header class="sx-qhead">[\s\S]*?<\/header>/, '');
const de = x => x.t.id ? `${nombre(x.e, x.t)}, pregunta ${x.i + 1}` : '';
// res: lo ya respondido, [{ok, l}]. marca(k, ok, l) tras cada respuesta; fin(res) al terminar; sale() al cerrar.
export function juega(root, L, {res = [], marca, fin, sale, reto}) {
  enReto = !!reto; const llave = x => (reto ? 'reto/' : '') + x.id; // en un reto la pizarra empieza en blanco y sin fórmulas
  let k = res.length, l = ''; document.body.classList.add('sx-focus'); scrollTo(0, 0);
  root.innerHTML = `<div class="jr"><header class="jr-t"><button type="button" class="sx-icon" data-q="x" aria-label="Salir">${icon(X)}</button><div class="jr-p" role="img"></div><b></b></header><article class="sx-card" tabindex="-1"></article><nav class="sx-dock jr-d"><button type="button" class="sx-dockbtn" data-q="pz" aria-label="Pizarra">${icon(LAPIZ)}</button><button type="button" class="sx-dockbtn sx-docknext" data-q="va"></button></nav></div>`;
  const j = root.firstChild, card = j.querySelector('.sx-card'), va = j.querySelector('[data-q=va]');
  const cabeza = () => { const p = j.querySelector('.jr-p'); p.innerHTML = L.map((_, i) => `<i class="${res[i] ? res[i].ok ? 'si' : 'no' : i === k ? 'va' : ''}"></i>`).join(''); p.setAttribute('aria-label', `Pregunta ${k + 1} de ${L.length}`); j.querySelector('.jr-t b').textContent = `${k + 1}/${L.length}`; };
  const pie = () => { va.disabled = !l; va.textContent = !l ? 'Elige una alternativa' : k === L.length - 1 ? 'Ver resultado' : 'Siguiente'; };
  const pinta = foco => { const x = L[k]; card.innerHTML = `<header class="sx-qhead"><span class="sx-subject">${esc(x.d.sectionOf(x.i)[0])}</span></header>` + html(x, l, !!l) + (l && de(x) ? `<p class="jr-de">${esc(de(x))}</p>` : ''); dibuja(card); cabeza(); pie(); if (foco) card.focus({preventScroll: true}); T.sigue(llave(x), card); };
  const elige = v => { if (l) return; const x = L[k], y = scrollY; l = v; const ok = v === x.d.answers[x.i]; res[k] = {ok, l: v}; vibrate(ok ? 12 : [30, 40, 30]); marca?.(k, ok, v); pinta(); scrollTo(0, y); va.focus({preventScroll: true}); card.querySelector('.sx-verdict')?.setAttribute('role', 'status'); };
  const sigue = () => { if (!l) return; l = ''; if (++k >= L.length) return cierra(() => fin(res)); pinta(true); scrollTo({top: 0}); if (!calm.matches) card.animate([{opacity: 0, transform: 'translateX(14px)'}, {opacity: 1, transform: 'none'}], {duration: 220, easing: 'cubic-bezier(.23,1,.32,1)'}); };
  const tecla = e => { if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('.pz, input, textarea') || document.querySelector('dialog[open]')) return; const n = LETTERS.indexOf(e.key.toUpperCase()); if (n >= 0 && card.querySelectorAll('.sx-opt')[n]) elige(LETTERS[n]); else if (e.key === 'ArrowRight') sigue(); };
  function cierra(f) { document.removeEventListener('keydown', tecla); T.cierra(); document.body.classList.remove('sx-focus'); f(); scrollTo(0, 0); }
  j.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.letter) elige(b.dataset.letter); else if (b.dataset.q === 'va') sigue(); else if (b.dataset.q === 'pz') T.abre(llave(L[k]), card); else if (b.dataset.q === 'x') cierra(sale); });
  document.addEventListener('keydown', tecla); if (k >= L.length) return cierra(() => fin(res)); pinta(true);
}
// Las preguntas ya respondidas, con su clave
export function repasa(el, L, res) { el.innerHTML = L.map((x, i) => `<article class="sx-card sx-card--review"><header class="sx-qhead"><span class="sx-qnum">${i + 1}<small>/${L.length}</small></span><span class="sx-subject">${esc(x.d.sectionOf(x.i)[0])}</span></header>${html(x, res[i]?.l, true)}${de(x) ? `<p class="jr-de">${esc(de(x))}<a href="/simulacrosuni/retos/?q=${encodeURIComponent(x.id)}">Retar con esta</a></p>` : ''}</article>`).join(''); for (const c of el.children) dibuja(c); }
// Tira de aciertos: verde o rojo por pregunta
export const tira = r => `<span class="jr-s" role="img" aria-label="${[...r].filter(x => x === '1').length} de ${r.length} correctas">${[...r].map(x => `<i class="${x === '1' ? 'si' : 'no'}"></i>`).join('')}</span>`;
