// Enviar un reto: se manda un enlace y el chat dibuja solo su vista previa. Aquí se ve tal como llega.
import {$, esc, icon, num, plural, read, write, vibrate, api} from './util.js';
import {user} from './sesion.js';
import {uso} from './uso.js';
import {options} from './rendir.js';
import {enlace, previa, limpio, examen} from './enlace.js';
export {limpio, examen};

const NAME = 'universe_app_nombre', RET = 'universe_app_retos', YO = 'universe_app_yo', LET = 'ABCDE';
const list = k => { const l = read(k, []); return Array.isArray(l) ? l : []; };
export const nombre = () => limpio(read(NAME, '')) || limpio(user()?.name?.split(' ')[0]);
// Retos enviados y recibidos: {h: dónde se abre, x: qué es, de: quién lo mandó, t, i: su código, r: quién respondió, v: cuántas respuestas ya viste}. Uno por enlace, el último arriba.
export const retos = () => list(RET), anota = x => write(RET, [{...x, t: Date.now()}, ...retos().filter(y => x.i ? y.i !== x.i : y.h !== x.h)].slice(0, 30));

/* ---------- quién respondió: el código del reto viaja en el enlace y el servidor guarda el resultado ---------- */
const azar = () => [...crypto.getRandomValues(new Uint8Array(10))].map(x => (x % 36).toString(36)).join('');
const yo = () => { let j = read(YO, ''); if (!/^[a-z0-9]{10}$/.test(j)) write(YO, j = azar()); return j; };
// m: {ok} de una pregunta o {p} de un simulacro. true si quien retó ya puede verlo
export const responde = (i, m) => i ? api('/api/reto', {i, j: yo(), de: nombre(), ...m}).then(() => true, () => false) : Promise.resolve(false);
// Pregunta por los retos enviados en los últimos 30 días y devuelve las respuestas que aún no se vieron
export async function novedades() {
  const l = retos().filter(x => x.i && !x.de && Date.now() - x.t < 2592e6).slice(0, 20); if (!l.length) return []; let R; try { R = (await api('/api/reto?i=' + l.map(x => x.i).join())).retos; } catch { R = {}; }
  const all = retos().map(x => R[x.i]?.length ? {...x, r: R[x.i]} : x); write(RET, all); return all.filter(x => x.r?.length > (x.v || 0));
}
export const vistos = () => write(RET, retos().map(x => x.r ? {...x, v: x.r.length} : x));
export const dijo = ({de, ok, p}) => `${de || 'Tu compañero'} ${p == null ? ok ? 'acertó' : 'falló' : `sacó ${num(p, 0)}`}`;

/* ---------- compartir ---------- */
function copy(t) { const a = Object.assign(document.createElement('textarea'), {value: t}); (document.querySelector('dialog[open]') || document.body).append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; }
export async function share(text, {url = '', file} = {}, say) {
  const files = file && [file];
  try {
    if (navigator.share && (!files || navigator.canShare?.({files}))) await navigator.share({text, ...(url && {url}), ...(files && {files})});
    else if (file) { const a = Object.assign(document.createElement('a'), {href: URL.createObjectURL(file), download: file.name}), ok = copy(text); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); say(ok ? 'Imagen guardada y mensaje copiado.' : 'Imagen guardada.'); }
    else say(copy(`${text} ${url}`.trim()) ? 'Copiado. Pégalo en tu chat.' : 'No se pudo copiar.');
    return true;
  } catch (e) { if (e.name !== 'AbortError') say('No se pudo compartir.'); return false; }
}

/* ---------- qué se envía ---------- */
export const alternativas = ({o, w}) => o.length ? `<ol class="r-o ${w}">${o.map((x, i) => `<li><b>${LET[i]}</b><span>${x}</span></li>`).join('')}</ol>` : '';
// r: el reto como lo lee enlace.js. h: dónde se abre en la app; x: qué es
export const pregunta = ({r, ex, n, h}) => ({r, h, x: ex.filter(Boolean).join(', ') + (n ? `, pregunta ${n}` : ''), msg: de => `${de} te ha retado con ${n ? 'esta pregunta' : r.c ? 'una pregunta de la comunidad' : 'una pregunta que creó'}.`});
// m: {score, max, pts} si ya rendiste ese simulacro
export const completo = ({e, t, m}) => ({r: {e: e.id, t: t.id}, h: `#completo/${e.id}/${t.id}`, x: examen(e, t).join(', '), m, msg: de => `${de} te ha retado a rendir un simulacro completo.`});
export const marca = m => `${num(m.score, 0)} de ${num(m.max, 0)} ${m.pts ? 'puntos' : 'correctas'}`;

// Lo más ancho que la tarjeta se parte o se achica hasta caber
export function cabe(el) {
  const o = $('.r-o', el); if (o) options(o, true);
  for (const x of el.querySelectorAll('.sx-nobr')) if (x.offsetWidth > x.parentElement.clientWidth) x.classList.remove('sx-nobr');
  const q = el.getBoundingClientRect(), end = q.right - parseFloat(getComputedStyle(el).paddingRight);
  for (const x of el.querySelectorAll('.katex-display, .sx-tablewrap, .px-t, .katex')) { if (x.closest('.r-o')) continue; x.style.removeProperty('font-size'); const box = x.matches('.katex') ? 0 : x.clientWidth, r = x.getBoundingClientRect(), k = box ? box / x.scrollWidth : (end - r.left) / r.width; if (k < .995) x.style.fontSize = `${k * .97 * parseFloat(getComputedStyle(x).fontSize)}px`; }
}

/* ---------- la hoja para enviar ---------- */
const X = '<path d="m6 6 12 12M18 6 6 18"/>', SEND = '<path d="M20 4 3.500 11l6.500 3 3 6.500z"/>', LINK = '<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>';
export function enviar(x) {
  const w = document.createElement('dialog'); w.className = 'ps en'; w.setAttribute('aria-label', 'Enviar reto'); let de = nombre(), con = !!x.m; const i = azar();
  const r = () => ({...x.r, de, i, ...(con && {p: Math.round(x.m.score)})}), chat = () => { const p = previa({...r(), de: de || 'Tu nombre'}); return `<img src="${esc(p.img)}" width="1000" height="524" alt=""><div><b>${esc(p.t)}</b><p>${esc(p.d)}</p><small>${esc(location.host)}</small></div>`; };
  w.innerHTML = `<button type="button" class="ps-x" aria-label="Cerrar">${icon(X)}</button><h2 tabindex="-1" autofocus>Así le llega</h2>
    <div class="en-n"><label for="en-n">Tu nombre</label><input id="en-n" type="text" maxlength="24" autocomplete="given-name" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${esc(de)}">${x.m ? `<button type="button" class="en-m" role="switch" aria-checked="true" data-m><span>Contar que saqué ${marca(x.m)}</span><i></i></button>` : ''}</div>
    <div class="en-c">${chat()}</div>
    <div class="en-b"><p class="err" role="status"></p><button class="btn" type="button" data-go>${icon(SEND)}Enviar reto</button><button class="btn ghost" type="button" data-cp aria-label="Copiar enlace">${icon(LINK)}Copiar</button></div>`;
  $('main').append(w); w.onclose = () => w.remove(); w.showModal(); const say = t => { $('.err', w).textContent = t; }, paint = () => { const t = document.createElement('div'); t.innerHTML = chat(); $('.en-c > div', w).replaceWith(t.lastChild); };
  $('#en-n', w).oninput = e => { de = limpio(e.target.value); say(''); paint(); };
  const named = () => de || (say('Escribe tu nombre para que sepan quién reta.'), w.scrollTo(0, 0), $('#en-n', w).focus(), '');
  w.onclick = async e => {
    if (e.target === w || e.target.closest('.ps-x')) return w.close(); const b = e.target.closest('button'); if (!b) return;
    if ('m' in b.dataset) { con = !con; b.setAttribute('aria-checked', con); return paint(); } if (!named()) return;
    const url = location.origin + enlace(r()), hecho = () => { write(NAME, de); vibrate(12); anota({h: x.h, x: x.x, i}); uso('reto', x.r.c || x.r.z ? 'propia' : x.r.n ? 'pregunta' : 'simulacro'); };
    if ('cp' in b.dataset) { if (copy(url)) { say('Enlace copiado. Pégalo en cualquier chat.'); hecho(); } else say('No se pudo copiar.'); return; }
    if (await share(`${x.msg(de)}\n${url}`, {}, say)) hecho();
  };
}
