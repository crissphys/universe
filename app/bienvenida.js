// Primera vez: para qué te preparas, con qué fecha y cómo te llamas. Pasos cortos, con volver, y después no vuelve a salir.
import {$, esc, icon, read, write, vibrate, calm, fold, json, search, FAIL} from './util.js';
import {limpio} from './enlace.js';
import {user, cuentas} from './sesion.js';
const NAME = 'universe_app_nombre', BACK = '<path d="M14.500 5.500 8 12l6.500 6.500"/>';
// Los logos oficiales están trazados en logos.svg; la academia lleva un dibujo
const logo = (id, w, h, c = '') => `<svg class="lo ${c}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><use href="/app/logos.svg#${id}"/></svg>`, dib = d => `<svg class="di" viewBox="0 0 64 48" aria-hidden="true">${d}</svg>`;
const VIA = [['uni', 'coral', 'Admisión UNI', 'Postulo directo a la UNI', logo('uni', 1000, 1238)], ['cepre', 'mint', 'CEPREUNI', 'Llevo un ciclo del centro pre', logo('cepre', 299, 168)],
  ['acad', 'amber', 'Academia', 'Estudio en una academia', dib('<rect x="9" y="4" width="46" height="25" rx="3"/><path d="M16 22c4 0 5-11 9-11s4 11 9 11M41 12h7M41 17h7M41 22h4M32 29v5"/><path d="M8 45v-4a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v4M26 45v-4a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v4M44 45v-4a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v4"/>')],
  ['otra', 'violet', 'Otra universidad', 'San Marcos, Callao y más', logo('sm', 1000, 1186)],
  ['dentro', 'cyan', 'Ya estudio en la UNI', 'Soy cachimbo o estoy en ciclos', logo('uni', 1000, 1238)]];
// Pre, Básico, IEN e Intensivo
const CIC = ['<path d="M32 12c-5-4-13-6-22-5v30c9-1 17 1 22 5 5-4 13-6 22-5V7c-9-1-17 1-22 5zM32 12v30"/>', '<path d="M14 44V34h12v10M26 44V24h12v20M38 44V14h12v30M8 44h48"/>', '<path d="m6 17 26-12 26 12-26 12zM17 23v13c8 6 22 6 30 0V23M54 19v14"/>', '<circle cx="32" cy="27" r="16"/><path d="M32 17v10l7 5M26 4h12M46 10l4 4"/>'].map(dib);
export function bienvenida(root, {S, CY, day, listo}) {
  let paso = 0; const x = {via: S.via || '', cycle: S.cycle, fecha: S.fecha || '', uni: S.uni || '', career: S.career || ''}, cards = (l, on) => l.map(([k, c, t, s, d]) => `<button type="button" class="c-${c}" data-v="${k}" aria-pressed="${k === on}"><b>${t}</b>${s ? `<span>${s}</span>` : ''}${d}</button>`).join('');
  const P = {
    via: () => `<h1 tabindex="-1">¿Para qué te preparas?</h1><div class="bi-s">${cards(VIA, x.via)}</div>`,
    ciclo: () => `<h1 tabindex="-1">¿En qué ciclo estás?</h1><div class="bi-s">${cards(Object.entries(CY).map(([k, v], i) => [k, ['mint', 'cyan', 'blue', 'lime'][i], v[1], '', CIC[i]]), S.set ? x.cycle : '')}</div>`,
    uni: () => `<h1 tabindex="-1">¿A cuál postulas?</h1>${search('bi-q', 'Nombre, sigla o ciudad')}<div class="bi-l" id="bi-l"></div>`,
    carrera: () => `<h1 tabindex="-1">¿Qué estudias?</h1>${search('bi-q', 'Carrera o facultad')}<div class="bi-l" id="bi-l"></div>`,
    fecha: () => `<h1 tabindex="-1">¿Cuándo es tu examen?</h1><div class="bi-f"><label for="bi-d">Fecha</label><input id="bi-d" type="date" min="${day}" value="${esc(x.fecha)}"></div><div class="bi-b"><button type="button" class="btn" data-ok>Seguir</button><button type="button" class="btn ghost" data-ok="no">Aún no la sé</button></div>`,
    nombre: () => `<h1 tabindex="-1">¿Cómo te llamas?</h1><div class="bi-f"><label for="bi-n">Tu nombre</label><input id="bi-n" type="text" maxlength="24" autocomplete="given-name" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${esc(limpio(read(NAME, '')))}"></div><div class="bi-b"><button type="button" class="btn" data-fin>Empezar</button>${cuentas && !user() ? '<button type="button" class="btn ghost" data-google-signin>Guardar mi avance con Google</button>' : ''}</div>`};
  const pasos = () => ['via', ...(x.via === 'cepre' ? ['ciclo'] : x.via === 'otra' ? ['uni', 'fecha'] : x.via === 'dentro' ? ['carrera'] : []), 'nombre'];
  // La lista del paso: universidades [nombre, sigla, ciudad] o carreras [código, nombre, facultad]. Una universidad que falte se puede escribir
  let L = []; const lista = () => {
    const uni = pasos()[paso] === 'uni', t = $('#bi-q', root).value.trim(), w = fold(t).split(/\s+/).filter(Boolean), l = L.filter(r => { const h = fold(r.join(' ')); return w.every(k => h.includes(k)); });
    $('#bi-l', root).innerHTML = l.map(r => { const [v, a, b] = uni ? [r[0], r[0], [r[1], r[2]].filter(Boolean).join(', ')] : [r[0], r[1], r[2]]; return `<button type="button" data-p="${esc(v)}" aria-pressed="${v === (uni ? x.uni : x.career)}"><b>${esc(a)}</b><small>${esc(b)}</small></button>`; }).join('') + (uni && t && !l.length ? `<button type="button" data-p="${esc(t)}"><b>${esc(t)}</b><small>Usar este nombre</small></button>` : '') || '<p class="r-k">No está. Prueba con otra palabra.</p>';
  };
  const llena = async () => { const p = paso, uni = pasos()[p] === 'uni'; try { const d = await json(uni ? '/app/datos/universidades.json' : '/app/datos/cortes.json'); L = uni ? d : d.careers; if (p === paso && $('#bi-l', root)) lista(); } catch { if (p === paso && $('#bi-l', root)) $('#bi-l', root).innerHTML = FAIL.replace(' data-retry', ' data-otra'); } };
  const draw = (d = 0) => {
    const l = pasos(), n = x.via ? l.length : 3; root.innerHTML = `<div class="r-c bi"><header>${paso ? `<button type="button" class="r-i" data-back aria-label="Volver">${icon(BACK)}</button>` : '<svg class="mark" viewBox="0 0 89.5 99" aria-hidden="true"><path d="M0 0H24.5V60A20.25 18 0 0 0 65 60V28L63.5 26L35 37.5L64 .5H89.5V61A44.75 38 0 0 1 0 61Z"/></svg>'}<p class="bi-p" aria-label="Paso ${paso + 1} de ${n}">${Array.from({length: n}, (_, i) => `<i class="${i <= paso ? 'on' : ''}"></i>`).join('')}</p></header><div class="bi-c">${P[l[paso]]()}</div></div>`; if ($('#bi-l', root)) llena();
    if (d && !calm.matches) $('.bi-c', root).animate({opacity: [0, 1], translate: [`${d * 18}px 0`, '0 0']}, {duration: 220, easing: 'cubic-bezier(.23,1,.32,1)'}); $('h1', root).focus({preventScroll: true}); scrollTo(0, 0);
  }, pasa = d => { paso += d; draw(d); }, fin = () => { const n = $('#bi-n', root), v = limpio(n?.value); if (v) write(NAME, v); root.onclick = root.onkeydown = root.oninput = null; listo(x); };
  root.onclick = e => {
    const b = e.target.closest('button'); if (!b || 'googleSignin' in b.dataset) return; vibrate(8); if ('back' in b.dataset) return pasa(-1); if ('fin' in b.dataset) return fin(); if ('otra' in b.dataset) return llena();
    if (b.dataset.p) { x[pasos()[paso] === 'uni' ? 'uni' : 'career'] = b.dataset.p; return pasa(1); }
    if (b.dataset.v) { x[pasos()[paso] === 'via' ? 'via' : 'cycle'] = b.dataset.v; return pasa(1); }
    if ('ok' in b.dataset) { const f = $('#bi-d', root); if (b.dataset.ok !== 'no' && !f.value) return f.focus(); if (!f.reportValidity()) return; x.fecha = b.dataset.ok === 'no' ? '' : f.value; pasa(1); }
  };
  root.onsubmit = e => e.preventDefault(); root.oninput = e => { if (e.target.id === 'bi-q') lista(); };
  root.onkeydown = e => { if (e.key === 'Enter' && e.target.id === 'bi-n') { e.preventDefault(); fin(); } }; draw();
}
