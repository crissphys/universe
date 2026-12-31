// Una pregunta de los simulacros: cargar la prueba, componer sus fórmulas y dibujarla. La usan /simulacrosuni, /simulacrosuni/retos y /practica.
import {worth} from '/simulacrosuni/exams.js?v=20261231-sx69';
export const VERSION = '20261231-sx69';
const KATEX = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/';
export const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const ALPHA = ['a', 'b', 'c', 'd', 'e', 'f'];

const $ = (s, el) => el.querySelector(s), $$ = (s, el) => [...el.querySelectorAll(s)];
export const num = (v, d = 2) => {
  const r = Math.round(v * 10 ** d) / 10 ** d;
  const [i, f] = Math.abs(r).toFixed(d).split('.');
  return (r < 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (f && +f ? ',' + f.replace(/0+$/, '') : '');
};
export const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
// «a<b» dentro de una fórmula no es una etiqueta: sin escapar el <, el navegador borra el resto del texto.
const safeMath = v => typeof v === 'string' ? v.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, m => m.replace(/</g, '&lt;')) : Array.isArray(v) ? v.map(safeMath) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, safeMath(x)])) : v;
// Enunciados en inglés (tools/i18n/examenes.mjs): los ve todo idioma salvo es, pt e it, que leen mejor el original. Si falta el archivo, queda el original.
const traducido = ruta => /^(es|pt|it)$/.test(window.UT_I18N?.lang || 'es') ? null : fetch(`${ruta}.en.json?v=${VERSION}`).then(r => r.ok ? r.json() : null).catch(() => null);
export const cache = new Map();
export function loadTest(e, t) {
  const k = e.id + '/' + t.id;
  if (!cache.has(k)) cache.set(k, Promise.all([import(`${e.data}${t.id}.js?v=${VERSION}`), traducido(`${e.data}${t.id}`)]).then(([m, tr]) => {
    const d = m.default;
    for (const i in tr) d.questions[i] = {...d.questions[i], ...tr[i], lang: 'en'};
    d.answers = [...atob(d.key)].reverse();
    d.questions = d.questions.map(safeMath);
    d.sectionOf = i => d.sections.find(s => i + 1 >= s[1] && i + 1 <= s[2]);
    return d;
  }));
  return cache.get(k);
}
export function addScript(src) { return new Promise((ok, fail) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.append(s); }); }
let katexReady;
export function ensureKatex() {
  if (!katexReady) {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = KATEX + 'katex.min.css'; document.head.append(css);
    katexReady = addScript(KATEX + 'katex.min.js').then(() => addScript(KATEX + 'contrib/auto-render.min.js')).catch(() => null);
  }
  return katexReady;
}
// Química: las fórmulas \ce{…} necesitan la extensión mhchem; solo se carga en las pruebas que la usan.
let chemReady;
export function ensureChem(d) {
  if (!d.questions.some(q => (q.q + (q.o || []).join('')).includes('\\ce{'))) return null;
  return chemReady ||= ensureKatex().then(() => window.katex && addScript(KATEX + 'contrib/mhchem.min.js')).catch(() => null);
}
export function typeset(el) {
  if (!window.renderMathInElement) return;
  window.renderMathInElement(el, {delimiters: [{left: '\\[', right: '\\]', display: true}, {left: '\\(', right: '\\)', display: false}], macros: {'\\sen': '\\operatorname{sen}'}, throwOnError: false});
  // La coma o el punto tras una fórmula no deben quedar solos al inicio de la línea siguiente.
  for (const k of el.querySelectorAll('.katex')) {
    if (k.closest('.katex-display')) continue;
    const host = k.parentElement.tagName === 'SPAN' && !k.parentElement.className && k.parentElement.childNodes.length === 1 ? k.parentElement : k;
    const next = host.nextSibling, punct = next?.nodeType === 3 && next.data.match(/^[,.;:)?!]+/)?.[0];
    if (!punct) continue;
    host.classList.add('sx-nobr'); host.append(punct); next.data = next.data.slice(punct.length);
  }
}
// En la primera visita las fuentes de KaTeX llegan después de componer: se vuelve a medir cuando están listas.
function fitWithFonts(fit) {
  fit();
  if (document.fonts.status === 'loading') document.fonts.ready.then(fit);
}
// Una fórmula en bloque más ancha que la pantalla se reduce hasta 66 % (unos 13 px); si aún no cabe, se desplaza (CSS).
export function fitMath(scope) {
  fitWithFonts(() => {
    for (const k of $$('.katex-display', scope)) {
      k.style.fontSize = '';
      if (k.scrollWidth > k.clientWidth) k.style.fontSize = Math.max(.66, k.clientWidth / k.scrollWidth * .99) + 'em';
    }
  });
}
// Las fórmulas de las alternativas no se parten (CSS). Si una no cabe en su columna, el grupo pasa a lista;
// si ni así cabe, todo el grupo se reduce por igual (hasta 80 %); si aún falta, esa fórmula se parte donde KaTeX lo permite y, en último caso, se desplaza.
export function fitOptions(scope) { fitWithFonts(() => fitOptionsNow(scope)); }
function fitOptionsNow(scope) {
  const over = b => b.scrollWidth > b.clientWidth + 2;
  for (const t of $$('.sx-otext', scope)) { t.style.fontSize = ''; t.classList.remove('sx-otext--wrap'); }
  for (const box of $$('.sx-opts--cols', scope)) if ($$('.sx-opt', box).some(over)) box.classList.replace('sx-opts--cols', 'sx-opts--list');
  for (const box of $$('.sx-opts', scope)) {
    const opts = $$('.sx-opt', box).filter(b => $('.sx-otext', b));
    const fit = b => { const t = $('.sx-otext', b); return (b.clientWidth - (b.scrollWidth - t.scrollWidth)) / t.scrollWidth; };
    const k = Math.min(1, ...opts.filter(over).map(fit));
    if (k < 1) for (const b of opts) {
      const t = $('.sx-otext', b);
      if (fit(b) < .8) t.classList.add('sx-otext--wrap');
      t.style.fontSize = Math.max(.8, k) + 'em';
    }
    for (const b of $$('.sx-opt', box)) b.classList.toggle('is-wide', over(b));
  }
}
// Todas las figuras son SVG dibujados en los datos de cada prueba (svgs).
function figure(d, e, id, extra = '') {
  return d.svgs?.[id] ? `<figure class="sx-fig sx-fig--svg ${extra}">${d.svgs[id]}</figure>` : '';
}
// Encuadre: el viewBox de cada figura se ajusta a lo que realmente está dibujado (trazos y rótulos) con un
// margen fijo, sin cambiar la escala; así ningún trazo queda cortado ni sobra espacio en blanco.
export function fitFigures(scope) {
  const PAD = 7;
  for (const svg of scope.querySelectorAll('.sx-fig--svg svg:not([data-fit])')) {
    const vb = svg.viewBox.baseVal, b = svg.getBBox();
    if (!vb || !vb.width || !b.width) continue;
    // getBBox también cuenta trazos recortados fuera del encuadre: solo se recorta, nunca se agranda el viewBox.
    const x0 = Math.max(b.x, vb.x), y0 = Math.max(b.y, vb.y);
    const x1 = Math.min(b.x + b.width, vb.x + vb.width), y1 = Math.min(b.y + b.height, vb.y + vb.height);
    if (x1 <= x0 || y1 <= y0) continue;
    const w = parseFloat(getComputedStyle(svg).getPropertyValue('--w')) || 420, k = w / vb.width;
    const nw = x1 - x0 + 2 * PAD, nh = y1 - y0 + 2 * PAD;
    // Figura pequeña: se amplía hasta 480 px de ancho o 220 px de alto, lo que llegue primero (en el celular la limita el 100 %).
    const grow = Math.max(1, Math.min(480 / (nw * k), 220 / (nh * k)));
    svg.setAttribute('viewBox', `${(x0 - PAD).toFixed(1)} ${(y0 - PAD).toFixed(1)} ${nw.toFixed(1)} ${nh.toFixed(1)}`);
    svg.style.setProperty('--w', `${Math.round(nw * k * grow)}px`);
    svg.dataset.fit = '';
  }
}
const visible = html => html.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').replace(/\\[a-zA-Z]+/g, '').replace(/[{}\\()^_]/g, '').trim().length;
const layoutOf = q => q.ofig ? 'letters' : q.cols === 1 ? 'list' : Math.max(...q.o.map(visible)) <= 16 ? 'cols' : 'list';
export function questionHTML(d, e, t, i, answer, review) {
  const q = d.questions[i], lang = q.lang ? 'lang="en" data-hecho' : 'lang="es"', s = d.sectionOf(i), key = d.answers[i], n = d.questions.length;
  const items = q.items ? `<ol class="sx-items" ${lang}>${q.items.map((x, k) => `<li><span>${ROMAN[k]}.</span><div>${x}</div></li>`).join('')}</ol>` : '';
  const list2 = q.list2 ? `<ol class="sx-items sx-items--alpha" ${lang}>${q.list2.map((x, k) => `<li><span>${ALPHA[k]}.</span><div>${x}</div></li>`).join('')}</ol>` : '';
  const layout = layoutOf(q);
  const opts = LETTERS.slice(0, q.o?.length || 5).map((L, k) => {
    const cls = ['sx-opt'];
    if (answer === L) cls.push('is-picked');
    if (review && !q.void && L === key) cls.push('is-key');
    if (review && !q.void && answer === L && L !== key) cls.push('is-miss');
    const body = layout === 'letters' ? '' : `<span class="sx-otext" ${lang}>${q.o[k]}</span>`;
    return `<button type="button" class="${cls.join(' ')}" role="radio" aria-checked="${answer === L}" data-letter="${L}"${review ? ' disabled' : ''}><span class="sx-letter">${L}</span>${body}</button>`;
  }).join('');
  let verdict = '';
  if (q.void) verdict = `<p class="sx-verdict is-void">${q.void}</p>`;
  else if (review) {
    const v = worth(t, i, d), pts = x => v && x ? ` · ${x > 0 ? '+' : ''}${num(x, 2)}` : '';
    verdict = !answer ? `<p class="sx-verdict is-blank">Sin responder · Correcta: <b>${key}</b>${pts(v?.b)}</p>`
      : answer === key ? `<p class="sx-verdict is-right">Correcta${pts(v?.c)}</p>`
      : `<p class="sx-verdict is-wrong">Marcaste <b>${answer}</b> · Correcta: <b>${key}</b>${pts(v?.w)}</p>`;
  }
  return `<header class="sx-qhead"><span class="sx-qnum">${i + 1}<small>/${n}</small></span><span class="sx-subject">${s[0]}</span></header>
    <div class="sx-stem" ${lang}>${q.q.replace(/\[\[(?:fig|svg):(\w+)\]\]/g, (_, id) => figure(d, e, id))}</div>${items}${list2}${q.after ? `<p class="sx-after" ${lang}>${q.after}</p>` : ''}
    ${q.ofig ? figure(d, e, q.ofig, 'sx-fig--options') : ''}
    <div class="sx-opts sx-opts--${layout}" role="radiogroup" aria-label="Alternativas de la pregunta ${i + 1}">${opts}</div>${review || q.void ? verdict : ''}`;
}

