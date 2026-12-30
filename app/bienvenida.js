// Primera vez: para qué te preparas, con qué fecha y cómo te llamas. Tres pasos cortos, con volver, y después no vuelve a salir.
import {$, esc, icon, read, write, vibrate, calm} from './util.js';
import {limpio} from './enlace.js';
import {user, cuentas} from './sesion.js';
const NAME = 'universe_app_nombre', BACK = '<path d="M14.500 5.500 8 12l6.500 6.500"/>';
const VIA = [['uni', 'coral', 'Admisión UNI', 'Postulo directo a la UNI'], ['cepre', 'mint', 'CEPREUNI', 'Llevo un ciclo del centro pre'], ['acad', 'amber', 'Academia', 'Estudio en una academia'], ['otra', 'violet', 'Otra universidad', 'No es la UNI']];
export function bienvenida(root, {S, CY, day, listo}) {
  let paso = 0; const x = {via: S.via || '', cycle: S.cycle, fecha: S.fecha || ''}, cards = (l, on) => l.map(([k, c, t, s]) => `<button type="button" class="c-${c}" data-v="${k}" aria-pressed="${k === on}"><b>${t}</b>${s ? `<span>${s}</span>` : ''}</button>`).join('');
  const P = {
    via: () => `<h1 tabindex="-1">¿Para qué te preparas?</h1><div class="bi-g">${cards(VIA, x.via)}</div>`,
    ciclo: () => `<h1 tabindex="-1">¿En qué ciclo estás?</h1><div class="bi-g">${cards(Object.entries(CY).map(([k, v], i) => [k, ['mint', 'cyan', 'blue', 'lime'][i], v[1]]), S.set ? x.cycle : '')}</div>`,
    fecha: () => `<h1 tabindex="-1">¿Cuándo es tu examen?</h1><div class="bi-f"><label for="bi-d">Fecha</label><input id="bi-d" type="date" min="${day}" value="${esc(x.fecha)}"></div><div class="bi-b"><button type="button" class="btn" data-ok>Seguir</button><button type="button" class="btn ghost" data-ok="no">Aún no la sé</button></div>`,
    nombre: () => `<h1 tabindex="-1">¿Cómo te llamas?</h1><div class="bi-f"><label for="bi-n">Tu nombre</label><input id="bi-n" type="text" maxlength="24" autocomplete="given-name" autocapitalize="words" spellcheck="false" enterkeyhint="done" value="${esc(limpio(read(NAME, '')))}"></div><div class="bi-b"><button type="button" class="btn" data-fin>Empezar</button>${cuentas && !user() ? '<button type="button" class="btn ghost" data-google-signin>Guardar mi avance con Google</button>' : ''}</div>`};
  const pasos = () => ['via', ...(x.via === 'cepre' ? ['ciclo'] : x.via === 'otra' ? ['fecha'] : []), 'nombre'];
  const draw = (d = 0) => {
    const l = pasos(), n = x.via ? l.length : 3; root.innerHTML = `<div class="r-c bi"><header>${paso ? `<button type="button" class="r-i" data-back aria-label="Volver">${icon(BACK)}</button>` : '<svg class="mark" viewBox="0 0 89.5 99" aria-hidden="true"><path d="M0 0H24.5V60A20.25 18 0 0 0 65 60V28L63.5 26L35 37.5L64 .5H89.5V61A44.75 38 0 0 1 0 61Z"/></svg>'}<p class="bi-p" aria-label="Paso ${paso + 1} de ${n}">${Array.from({length: n}, (_, i) => `<i class="${i <= paso ? 'on' : ''}"></i>`).join('')}</p></header><div class="bi-c">${P[l[paso]]()}</div></div>`;
    if (d && !calm.matches) $('.bi-c', root).animate({opacity: [0, 1], translate: [`${d * 18}px 0`, '0 0']}, {duration: 220, easing: 'cubic-bezier(.23,1,.32,1)'}); $('h1', root).focus({preventScroll: true}); scrollTo(0, 0);
  }, pasa = d => { paso += d; draw(d); }, fin = () => { const n = $('#bi-n', root), v = limpio(n?.value); if (v) write(NAME, v); root.onclick = root.onkeydown = null; listo(x); };
  root.onclick = e => {
    const b = e.target.closest('button'); if (!b || 'googleSignin' in b.dataset) return; vibrate(8); if ('back' in b.dataset) return pasa(-1); if ('fin' in b.dataset) return fin();
    if (b.dataset.v) { x[pasos()[paso] === 'via' ? 'via' : 'cycle'] = b.dataset.v; return pasa(1); }
    if ('ok' in b.dataset) { const f = $('#bi-d', root); if (b.dataset.ok !== 'no' && !f.value) return f.focus(); if (!f.reportValidity()) return; x.fecha = b.dataset.ok === 'no' ? '' : f.value; pasa(1); }
  };
  root.onkeydown = e => { if (e.key === 'Enter' && e.target.id === 'bi-n') { e.preventDefault(); fin(); } }; draw();
}
