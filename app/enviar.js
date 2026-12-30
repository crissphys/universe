// Enviar un reto: la tarjeta con la pregunta completa se ve antes de enviarla y sale como imagen, con el examen y el enlace en el mensaje.
import {$, esc, icon, num, plural, read, write, vibrate} from './util.js';
import {user} from './sesion.js';
import {whole, draw} from './rendir.js';

const NAME = 'universe_app_nombre', RET = 'universe_app_retos', LET = 'ABCDE', ANCHO = {s: 360, m: 400, l: 480};
const list = k => { const l = read(k, []); return Array.isArray(l) ? l : []; };
export const limpio = v => String(v || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
export const nombre = () => limpio(read(NAME, '')) || limpio(user()?.name?.split(' ')[0]);
// Retos enviados y recibidos: {h: dónde se abre, x: qué es, de: quién lo mandó, t}. Uno por enlace, el último arriba.
export const retos = () => list(RET), anota = x => write(RET, [{...x, t: Date.now()}, ...retos().filter(y => y.h !== x.h)].slice(0, 30));
// «Admisión UNI 2026-1», «Física y Química»
export const examen = (e, t) => e.tests.length < 2 ? [e.title] : [e.byYear && e.kind === 'CEPRE-UNI' ? 'CEPREUNI' : e.title, t.name.replace(/ · /g, ', ')];

/* ---------- compartir ---------- */
function copy(t) { const a = Object.assign(document.createElement('textarea'), {value: t}); (document.querySelector('dialog[open]') || document.body).append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; }
export async function share(text, {url = '', file} = {}, say) {
  const files = file && [file];
  try {
    if (navigator.share && (!files || navigator.canShare?.({files}))) await navigator.share({text, ...(url && {url}), ...(files && {files})});
    else if (file) { const a = Object.assign(document.createElement('a'), {href: URL.createObjectURL(file), download: file.name}), ok = copy(text); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); say(ok ? 'Imagen guardada y mensaje copiado. Pégalos en tu chat.' : 'Imagen guardada. Envíala por tu chat.'); }
    else say(copy(`${text} ${url}`.trim()) ? 'Copiado. Pégalo en tu chat.' : 'No se pudo copiar.');
    return true;
  } catch (e) { if (e.name !== 'AbortError') say('No se pudo compartir.'); return false; }
}

/* ---------- la tarjeta ---------- */
const U = '<svg viewBox="0 0 89.5 99" aria-hidden="true"><path d="M0 0H24.5V60A20.25 18 0 0 0 65 60V28L63.5 26L35 37.5L64 .5H89.5V61A44.75 38 0 0 1 0 61Z"/></svg>';
export const alternativas = ({o, w}) => o.length ? `<ol class="rt-o ${w}">${o.map((x, i) => `<li><b>${LET[i]}</b><span>${x}</span></li>`).join('')}</ol>` : '';
// Un reto con una pregunta: d y i, como en el reproductor. ex: de qué examen es; n: su número allí
export function pregunta({d, i, ex, n, url, h}) {
  const q = whole(d, i), k = q.n + (q.g ? 180 : 0);
  return {ex, n, h, ds: [d], c: k < 190 ? 's' : k < 520 ? 'm' : 'l', body: `<div class="r rt-q">${q.h}${alternativas(q)}</div>`, url,
    msg: de => `${de} te ha retado con ${n ? 'esta pregunta' : 'una pregunta que creó'}.\n${ex.filter(Boolean).join(', ')}${n ? `, pregunta ${n}` : ''}.\n¿La resuelves?`};
}
// Un reto con el simulacro entero. m: {score, max, pts} si ya lo rendiste
export function completo({e, t, d, m, url}) {
  const ex = examen(e, t), n = d.questions.length, secs = [...d.sections.reduce((a, [s, x, y, g]) => a.set(g || s, (a.get(g || s) || 0) + y - x + 1), new Map())];
  return {ex, h: `#completo/${e.id}/${t.id}`, c: 's', m, url, de2: 'te retó a este simulacro',
    body: `<div class="rt-n"><p><b>${n}</b>preguntas</p><p><b>${num(t.minutes / 60, 0)}</b>horas</p></div><ul class="rt-s">${secs.map(([s, k]) => `<li>${esc(s)} <b>${k}</b></li>`).join('')}</ul>`,
    msg: (de, con) => `${de} te ha retado a rendir un simulacro completo.\n${ex.join(', ')}.\n${n} preguntas en ${plural(t.minutes / 60, 'hora', 'horas')}.${con ? ` Sacó ${marca(m)}.` : ''}\n¿Aceptas?`};
}
export const marca = m => `${num(m.score, 0)} de ${num(m.max, 0)} ${m.pts ? 'puntos' : 'correctas'}`;
const tarjeta = (x, de, con) => `<div class="rt ${x.c}"><div class="rt-h">${x.n ? `<i>${x.n}</i>` : ''}<p><b>${esc(de || 'Tu nombre')}</b> ${x.de2 || 'te retó'}</p><h3>${esc(x.ex[0])}</h3>${x.ex[1] ? `<p>${esc(x.ex[1])}</p>` : ''}</div>${x.body}${con ? `<p class="rt-m">Sacó <b>${marca(x.m)}</b></p>` : ''}<div class="rt-f">${U}UNIverse</div></div>`;

// Lo más ancho que la tarjeta se parte o se achica hasta caber: en una imagen no se puede deslizar
export function cabe(el) {
  for (const x of el.querySelectorAll('.sx-nobr')) if (x.offsetWidth > x.parentElement.clientWidth) x.classList.remove('sx-nobr');
  const q = el.getBoundingClientRect(), end = q.right - parseFloat(getComputedStyle(el).paddingRight);
  for (const x of el.querySelectorAll('.katex-display, .sx-tablewrap, .px-t, .katex')) { x.style.removeProperty('font-size'); const box = x.matches('.katex') ? 0 : x.clientWidth, r = x.getBoundingClientRect(), k = box ? box / x.scrollWidth : (end - r.left) / r.width; if (k < .995) x.style.fontSize = `${k * .97 * parseFloat(getComputedStyle(x).fontSize)}px`; }
}

/* ---------- de pantalla a imagen: la tarjeta, sus estilos y sus letras van dentro de un SVG ---------- */
const fonts = {}, inline = u => fonts[u] ||= fetch(u).then(r => r.blob()).then(b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); })).catch(e => { delete fonts[u]; throw e; });
const fam = f => `${f.family.replace(/["']/g, '')}|${f.style}|${f.weight}|${f.unicodeRange}`;
async function estilos() {
  const used = new Set([...document.fonts].filter(f => f.status === 'loaded').map(fam)), out = [];
  for (const s of document.styleSheets) {
    let l; try { l = [...s.cssRules]; } catch { continue; } // una hoja de otro sitio no se puede leer
    for (const r of l) if (!(r instanceof CSSFontFaceRule)) out.push(r.cssText); else {
      const p = k => r.style.getPropertyValue(k), u = p('src').match(/url\(["']?([^"')]+)/)?.[1], probe = new FontFace(p('font-family'), 'local(x)', {style: p('font-style') || 'normal', weight: p('font-weight') || 'normal', unicodeRange: p('unicode-range') || 'U+0-10FFFF'});
      if (u && used.has(fam(probe))) out.push(r.cssText.replace(/src:[^;]+;/, `src: url(${await inline(new URL(u, s.href || location.href))}) format("woff2");`));
    }
  }
  return out.join('\n');
}
export async function imagen(el, w) {
  await document.fonts.ready; const c = el.cloneNode(true); c.classList.add('rt-off'); c.style.width = w + 'px'; document.body.append(c); cabe(c.querySelector('.rt-q') || c);
  try {
    const h = Math.ceil(c.getBoundingClientRect().height), k = Math.min(1080 / w, 5000 / h), css = await estilos(); c.classList.remove('rt-off');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * k}" height="${h * k}" viewBox="0 0 ${w} ${h}"><style>${css.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</style><foreignObject width="${w}" height="${h}">${new XMLSerializer().serializeToString(c)}</foreignObject></svg>`;
    const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await im.decode();
    const v = document.createElement('canvas'); v.width = w * k; v.height = h * k; v.getContext('2d').drawImage(im, 0, 0, v.width, v.height);
    const b = await new Promise(ok => v.toBlob(ok, 'image/png')); return b && new File([b], 'reto-universe.png', {type: 'image/png'});
  } finally { c.remove(); }
}

/* ---------- la hoja para enviar ---------- */
const X = '<path d="m6 6 12 12M18 6 6 18"/>', SEND = '<path d="M20 4 3.500 11l6.500 3 3 6.500z"/>', LINK = '<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>';
export async function enviar(x) {
  const w = document.createElement('dialog'); w.className = 'ps en'; w.setAttribute('aria-label', 'Enviar reto'); let de = nombre(), con = !!x.m, im, wait = 0;
  w.innerHTML = `<button type="button" class="ps-x" aria-label="Cerrar">${icon(X)}</button><h2 tabindex="-1" autofocus>Así le llega</h2>
    <div class="en-n"><label for="en-n">Tu nombre</label><input id="en-n" type="text" maxlength="24" autocomplete="given-name" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${esc(de)}">${x.m ? `<button type="button" class="en-m" role="switch" aria-checked="true" data-m><span>Contar que saqué ${marca(x.m)}</span><i></i></button>` : ''}</div>
    <div class="en-c">${tarjeta(x, de, con)}</div>
    <div class="en-b"><p class="err" role="status"></p><button class="btn" type="button" data-go>${icon(SEND)}Enviar reto</button><button class="btn ghost" type="button" data-cp aria-label="Copiar enlace">${icon(LINK)}Enlace</button></div>`;
  $('main').append(w); w.onclose = () => { clearTimeout(wait); w.remove(); }; w.showModal(); const say = t => { $('.err', w).textContent = t; }, card = $('.rt', w), body = card.children[1];
  const prep = () => { im = imagen(card, ANCHO[x.c]).catch(e => { console.error(e); return null; }); }; // sin imagen el reto sale igual, con texto y enlace
  const paint = () => { const t = document.createElement('div'); t.innerHTML = tarjeta(x, de, con); const n = t.firstChild; n.children[1].replaceWith(body); card.replaceChildren(...n.childNodes); clearTimeout(wait); wait = setTimeout(prep, 300); };
  $('#en-n', w).oninput = e => { de = limpio(e.target.value); say(''); paint(); };
  const put = () => { const url = `${location.origin}/app/${x.url(encodeURIComponent(de), con)}`; write(NAME, de); return [`${x.msg(de, con)}\n${url}`, url]; }, named = () => de || (say('Escribe tu nombre para que sepan quién reta.'), w.scrollTo(0, 0), $('#en-n', w).focus(), '');
  w.onclick = async e => {
    if (e.target === w || e.target.closest('.ps-x')) return w.close(); const b = e.target.closest('button'); if (!b || b.disabled) return;
    if ('m' in b.dataset) { con = !con; b.setAttribute('aria-checked', con); return paint(); } if (!named()) return; const [text, url] = put();
    if ('cp' in b.dataset) { say(copy(url) ? 'Enlace copiado.' : 'No se pudo copiar.'); return anota({h: x.h, x: titulo(x)}); }
    b.disabled = true; if (wait) { clearTimeout(wait); prep(); } const file = await im; b.disabled = false; if (await share(text, {file}, say)) { vibrate(12); anota({h: x.h, x: titulo(x)}); }
  };
  await draw(body, x.ds); await document.fonts.ready; if (!w.open) return; cabe(body); prep();
}
export const titulo = x => x.ex.filter(Boolean).join(', ') + (x.n ? `, pregunta ${x.n}` : '');
