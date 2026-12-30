// Teclado de la app: letras, números, signos, matemática, conjuntos, griego y fórmulas. Escribe en el campo que tiene el foco y el del móvil no se abre.
// Se puede volver al del móvil en Opciones (dictado, deslizar para escribir, otros idiomas).
import {$, esc, icon, vibrate} from './util.js';
const PREF = 'universe_app_teclado', TEXT = 'input:is([type=text], [type=search], [type=email], [type=tel], [type=url], [type=number], :not([type])), textarea', FIELD = `${TEXT}, .ed, math-field`;
export const phone = () => { try { return localStorage.getItem(PREF) === 'movil'; } catch { return false; } };
export function setPhone(on) { try { localStorage.setItem(PREF, on ? 'movil' : 'app'); } catch { /* sin guardar */ } guard(document); }

/* ---------- teclas: cada fila es una lista; [lo que se ve, lo que escribe, nombre] cuando no es lo mismo ---------- */
const c = s => [...s], ACC = {a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú'};
const ABC = [c('qwertyuiop'), c('asdfghjklñ'), ['shift', ...c('zxcvbnm'), 'del']], END = [',', '.', 'space', 'del', 'enter'];
const LAY = {
  abc: ['Abc', 'Letras', [...ABC, ['acute', ',', 'space', '.', 'enter']]],
  num: ['123', 'Números', [[...c('789+−'), 'del'], c('456×÷%'), c('123()/'), [...c(',0.='), 'space', 'enter']]],
  sig: ['¿?', 'Signos', [c('¿?¡!@#$%&/'), c('()[]{}"\':;'), c('-_*+=<>|«»'), ['ü', 'S/', 'space', 'del', 'enter']]],
  mat: ['√≤', 'Matemática', [c('+−×÷=≠≈±·∞'), c('<>≤≥√∛°²³ⁿ'), [...c('₁₂½∠△⊥∥→⇌'), ['__', '____', 'Espacio para completar']], END]],
  set: ['∈∧', 'Conjuntos y lógica', [c('∈∉⊂⊆∪∩∅∀∃∄'), c('∧∨∼⇒⇔↔≡≅∝∴'), c('⊃⊇∖∆{}|ℕℤℝ'), END]],
  gri: ['αβ', 'Letras griegas', [c('αβγδεθλμπρ'), c('στφωηξζκνχ'), c('ΓΔΘΛΣΦΨΩψ∂'), END]]};
const PAD = [['1', '2', '3', 'del'], ['4', '5', '6', 'enter'], ['7', '8', '9'], ['.', '0']], MAIL = [...ABC, ['@', '-', '_', '.', 'enter']], URL = [...ABC, ['/', ':', '-', '.', 'enter']];
// Fórmulas: LaTeX. #@ = lo que ya está escrito a la izquierda; #? = hueco por llenar
const P = '\\square', END2 = ['space', 'del', 'enter'], G = {'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'ε': 'varepsilon', 'θ': 'theta', 'λ': 'lambda', 'μ': 'mu', 'π': 'pi', 'ρ': 'rho', 'σ': 'sigma', 'τ': 'tau', 'φ': 'varphi', 'ω': 'omega', 'η': 'eta', 'ξ': 'xi', 'ζ': 'zeta', 'κ': 'kappa', 'ν': 'nu', 'χ': 'chi', 'Γ': 'Gamma', 'Δ': 'Delta', 'Θ': 'Theta', 'Λ': 'Lambda', 'Σ': 'Sigma', 'Φ': 'Phi', 'Ψ': 'Psi', 'Ω': 'Omega', 'ψ': 'psi', '∂': 'partial'};
const m = (see, put, name) => ({see, put, name}), sy = (s, name) => m('\\' + s, '\\' + s, name), fn = (s, name) => m(`\\operatorname{${s}}`, s === 'sen' ? '\\sen' : '\\' + s, name || s);
const MATH = {
  num: ['123', 'Números', [
    ['x', ...c('789'), m(`\\tfrac{${P}}{${P}}`, '\\frac{#@}{#?}', 'Fracción'), m(`${P}^2`, '#@^{2}', 'Al cuadrado'), m('\\sqrt{\\,}', '\\sqrt{#?}', 'Raíz')],
    ['y', ...c('456'), sy('times', 'Por'), m(`${P}^n`, '#@^{#?}', 'Potencia'), m('\\sqrt[n]{\\,}', '\\sqrt[#?]{#?}', 'Raíz enésima')],
    ['n', ...c('123'), m('-', '-', 'Menos'), m(`${P}_n`, '#@_{#?}', 'Subíndice'), m('(\\,)', '\\left(#?\\right)', 'Paréntesis')],
    ['=', '0', '.', '+', m('{}^\\circ', '^{\\circ}', 'Grados'), 'del', 'enter']]],
  abc: ['abc', 'Letras', [...ABC, [',', 'space', '.', 'enter']]],
  fun: ['ƒ', 'Funciones', [
    [fn('sen', 'Seno'), fn('cos', 'Coseno'), fn('tan', 'Tangente'), fn('cot', 'Cotangente'), fn('sec', 'Secante'), fn('csc', 'Cosecante'), fn('ln', 'Logaritmo natural'), m('\\log_a', '\\log_{#?}', 'Logaritmo en base')],
    [m('\\lim', '\\lim_{x\\to #?}', 'Límite'), m('\\textstyle\\sum', '\\sum_{#?}^{#?}', 'Sumatoria'), m('\\textstyle\\prod', '\\prod_{#?}^{#?}', 'Productoria'), m('\\textstyle\\int', '\\int #?', 'Integral'), m('\\textstyle\\int_a^b', '\\int_{#?}^{#?}', 'Integral definida'), m('\\tfrac{d}{dx}', '\\frac{d}{dx}', 'Derivada'), m('\\binom{n}{k}', '\\binom{#?}{#?}', 'Combinación'), '!'],
    [m(`|${P}|`, '\\left|#?\\right|', 'Valor absoluto'), m(`\\lfloor ${P}\\rfloor`, '\\lfloor #?\\rfloor', 'Máximo entero'), m(`\\vec{${P}}`, '\\vec{#?}', 'Vector'), m(`\\overline{${P}}`, '\\overline{#?}', 'Segmento'), m(`\\widehat{${P}}`, '\\widehat{#?}', 'Ángulo'), m('(\\!\\begin{smallmatrix}a&b\\\\c&d\\end{smallmatrix}\\!)', '\\begin{pmatrix}#?&#?\\\\#?&#?\\end{pmatrix}', 'Matriz'), m('|\\begin{smallmatrix}a&b\\\\c&d\\end{smallmatrix}|', '\\begin{vmatrix}#?&#?\\\\#?&#?\\end{vmatrix}', 'Determinante'), m('\\{\\begin{smallmatrix}x\\\\y\\end{smallmatrix}', '\\begin{cases}#?\\\\#?\\end{cases}', 'Sistema de ecuaciones')], END2]],
  rel: ['≤∈', 'Relaciones y conjuntos', [
    ['<', '>', sy('leq', 'Menor o igual'), sy('geq', 'Mayor o igual'), sy('neq', 'Distinto'), sy('approx', 'Aproximado'), sy('equiv', 'Equivalente'), sy('cong', 'Congruente'), sy('sim', 'Semejante')],
    [sy('in', 'Pertenece'), sy('notin', 'No pertenece'), sy('subset', 'Incluido'), sy('cup', 'Unión'), sy('cap', 'Intersección'), sy('emptyset', 'Vacío'), sy('forall', 'Para todo'), sy('exists', 'Existe'), sy('neg', 'No')],
    [sy('wedge', 'Y'), sy('vee', 'O'), sy('Rightarrow', 'Implica'), sy('Leftrightarrow', 'Si y solo si'), sy('to', 'Tiende a'), sy('rightleftharpoons', 'Equilibrio'), sy('angle', 'Ángulo'), sy('perp', 'Perpendicular'), sy('parallel', 'Paralelo')],
    [sy('pm', 'Más menos'), sy('cdot', 'Punto'), sy('infty', 'Infinito'), sy('triangle', 'Triángulo'), 'del', 'enter']]],
  gri: ['αβ', 'Letras griegas', [...LAY.gri[2].slice(0, 3).map(r => r.map(x => [x, '\\' + G[x], G[x]])), END2]]};

const ICO = {shift: '<path d="M12 4.500 4.500 12.500H8.500V19h7v-6.500h4z"/>', del: '<path d="M9 5.500h9.500a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9L3.500 12zM11.500 9.500l5 5m0-5-5 5"/>', left: '<path d="M14.500 5.500 8 12l6.500 6.500"/>', right: '<path d="M9.500 5.500 16 12l-6.500 6.500"/>', hide: '<rect x="3.500" y="4.500" width="17" height="9.500" rx="2.500"/><path d="M7 8h.01M10.300 8h.01M13.700 8h.01M17 8h.01M8.500 11h7M9.500 17.500 12 20l2.500-2.500"/>', enter: '<path d="M19 6v5.500a2 2 0 0 1-2 2H5.500M9.500 9l-4.500 4.500L9.500 18"/>'}, NAME = {shift: 'Mayúsculas', del: 'Borrar', space: 'Espacio', acute: 'Tilde', left: 'Mover a la izquierda', right: 'Mover a la derecha', hide: 'Ocultar teclado'};
let box, el = null, lay = 'abc', up = 0, tilde = false, hold, timer, tap = 0, watch; // up: 0 minúsculas, 1 la siguiente, 2 fijas
const kind = () => el.matches('math-field') ? 'math' : el.matches('.ed') ? 'rich' : el.type === 'email' ? 'mail' : /^(decimal|numeric)$/.test(el.dataset.im) || el.type === 'number' ? 'pad' : 'text';
const multi = () => el.matches('textarea, .ed'), fields = () => [...(el.closest('dialog, .view, form') || document).querySelectorAll(FIELD)].filter(x => !x.disabled && !x.readOnly && x.checkVisibility()), after = () => { const l = fields(); return l[l.indexOf(el) + 1]; };
const enter = () => { const h = el.enterKeyHint; return kind() === 'math' ? $('[data-ok]', el.closest('dialog')).textContent : multi() ? '' : h === 'search' ? 'Buscar' : h === 'send' ? 'Enviar' : h !== 'done' && after() ? 'Sigue' : 'Listo'; };

function key(k) {
  const math = kind() === 'math'; if (k.see) return `<button type="button" tabindex="-1" class="tx" data-p="${esc(k.put)}" aria-label="${k.name}">${window.katex ? window.katex.renderToString(k.see, {throwOnError: false, output: 'html'}) : esc(k.name)}</button>`;
  if (k === 'enter') { const t = enter(); return `<button type="button" tabindex="-1" class="go-k" data-a="enter" aria-label="${t || 'Nueva línea'}">${t || icon(ICO.enter)}</button>`; }
  if (NAME[k]) return `<button type="button" tabindex="-1" class="sp-k ${k}" data-a="${k}" aria-label="${NAME[k]}"${k === 'shift' || k === 'acute' ? ' aria-pressed="false"' : ''}>${k === 'space' ? 'espacio' : k === 'acute' ? '´' : icon(ICO[k])}</button>`;
  const [see, put, name] = Array.isArray(k) ? k : [k, k]; return `<button type="button" tabindex="-1" data-p="${esc(put)}"${name ? ` aria-label="${name}"` : ''}${!math && ACC[k] ? ` data-l="${ACC[k]}"` : ''}><span>${esc(see)}</span></button>`;
}
function render() {
  const k = kind(), T = k === 'math' ? MATH : LAY, small = phone() && k === 'rich'; if (!small && !T[lay]) lay = Object.keys(T)[0];
  const rows = small && !T[lay] ? [] : k === 'pad' ? PAD : k === 'mail' && lay === 'abc' ? MAIL : el.dataset.im === 'url' && lay === 'abc' ? URL : lay === 'abc' && el.getAttribute('autocapitalize') === 'characters' ? [c('1234567890'), ...T.abc[2]] : T[lay][2], tabs = k === 'pad' ? [] : Object.entries(T).filter(([x]) => !small || !/^(abc|num)$/.test(x));
  box.className = `tk k-${k}`; box.innerHTML = `<div class="tk-b"><div role="group" aria-label="Tipo de teclas">${k === 'rich' ? `<button type="button" tabindex="-1" class="fo" data-a="formula">Fórmula</button>` : ''}${tabs.map(([x, [s, n]]) => `<button type="button" tabindex="-1" data-t="${x}" aria-pressed="${x === lay}" aria-label="${n}">${s}</button>`).join('')}${k === 'rich' ? '<button type="button" tabindex="-1" data-a="bold" aria-label="Negrita"><b>N</b></button><button type="button" tabindex="-1" data-a="underline" aria-label="Subrayado"><u>S</u></button>' : ''}${k !== 'math' && !small && navigator.clipboard?.readText ? '<button type="button" tabindex="-1" class="wd" data-a="paste">Pegar</button>' : ''}</div>${['left', 'right', 'hide'].map(x => `<button type="button" tabindex="-1" data-a="${x}" aria-label="${NAME[x]}">${icon(ICO[x])}</button>`).join('')}</div>${rows.length ? `<div class="tk-k ${k === 'pad' ? 'pad' : ''}">${k === 'pad' ? rows.flat().map(key).join('') : rows.map(r => `<div>${r.map(key).join('')}</div>`).join('')}</div>` : ''}`;
  const t = $('.tk-b > div', box); t.classList.toggle('more', t.scrollWidth > t.clientWidth + 1); $('[aria-pressed="true"]', t)?.scrollIntoView({block: 'nearest', inline: 'nearest'}); look(); size();
}
function look() { box.classList.toggle('up', up > 0); box.classList.toggle('lock', up > 1); $('.shift', box)?.setAttribute('aria-pressed', up > 0); $('.acute', box)?.setAttribute('aria-pressed', tilde); if (lay === 'abc') box.querySelectorAll('.tk-k [data-p] > span').forEach(s => { const x = s.parentElement.dataset.p; s.textContent = up ? x.toUpperCase() : x; }); }
function size() { const h = box.offsetHeight; document.documentElement.style.setProperty('--kb', h + 'px'); }
// Mayúscula sola al empezar una oración, como en cualquier teclado
function auto() {
  if (up === 2 || lay !== 'abc' || kind() === 'math') return; let t = null; if (el.matches('textarea') || el.type === 'text' && !el.dataset.im && !el.hasAttribute('autocapitalize')) t = el.value.slice(0, el.selectionStart); else if (el.matches('.ed')) { const s = getSelection(); if (s.rangeCount) { const r = s.getRangeAt(0).cloneRange(); r.setStart(el, 0); t = r.toString().replace(/\u200b/g, ''); } }
  const n = el.getAttribute('autocapitalize') === 'characters' ? 2 : t != null && /(^|[.!?¿¡\n]\s*)$/.test(t) && !/\d\.$/.test(t) ? 1 : 0; if (n !== up) { up = n; look(); }
}

/* ---------- escribir ---------- */
const cmd = (x, v) => el.matches('math-field') ? el.executeCommand(x) : document.execCommand(x, false, v);
function put(t) { if (el.matches('math-field')) el.insert(t, {focus: true, feedback: false}); else cmd('insertText', t); }
function type(b) {
  let t = b.dataset.p; if (lay === 'abc' && up) t = t.toUpperCase(); if (tilde) { const a = ACC[t.toLowerCase()]; if (a) t = t === t.toLowerCase() ? a : a.toUpperCase(); tilde = false; look(); }
  put(t); if (up === 1) { up = 0; look(); } auto();
}
const erase = () => { cmd(el.matches('math-field') ? 'deleteBackward' : 'delete'); auto(); }, move = d => { if (el.matches('math-field')) cmd(d < 0 ? 'moveToPreviousChar' : 'moveToNextChar'); else getSelection().modify('move', d < 0 ? 'left' : 'right', 'character'); };
const ACT = {
  shift: () => { const t = Date.now(); up = t - tap < 350 ? 2 : up ? 0 : 1; tap = t; look(); }, acute: () => { tilde = !tilde; look(); }, space: () => { put(kind() === 'math' ? '\\ ' : ' '); auto(); }, del: erase, left: () => move(-1), right: () => move(1), hide: () => { const x = el; close(); x.blur(); },
  paste: async () => { try { put(await navigator.clipboard.readText()); } catch { /* sin permiso: queda el pegar del teléfono, manteniendo el dedo en el campo */ } }, bold: () => cmd('bold'), underline: () => cmd('underline'), formula: () => el.dispatchEvent(new Event('formula', {bubbles: true})),
  enter() {
    const x = el, h = x.enterKeyHint; if (kind() === 'math') return $('[data-ok]', x.closest('dialog')).click(); if (multi()) { cmd(x.matches('.ed') ? 'insertLineBreak' : 'insertText', '\n'); return auto(); }
    if (/^(search|send)$/.test(h) && x.form) { const ok = x.form.checkValidity(); x.form.requestSubmit(); if (ok) x.blur(); return; } const n = h !== 'done' && after(); n ? n.focus() : x.blur();
  }};
function press(b) { // al bajar el dedo, sin esperar a que suba
  vibrate(6); const {p, l, a} = b.dataset; clearTimeout(hold); clearInterval(timer); b.classList.add('dn');
  if (p != null) { const was = up; type(b); if (l) hold = setTimeout(() => { cmd('delete'); put(was ? l.toUpperCase() : l); b.classList.add('lg'); vibrate(10); }, 380); } // mantener una vocal le pone tilde
  else { ACT[a](); if (/^(del|left|right)$/.test(a)) hold = setTimeout(() => { timer = setInterval(() => el ? ACT[a]() : clearInterval(timer), 55); }, 380); }
}
function free() { clearTimeout(hold); clearInterval(timer); box.querySelectorAll('.dn').forEach(b => b.classList.remove('dn', 'lg')); }
function build() {
  box = document.createElement('div'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Teclado'); let done = null;
  box.addEventListener('pointerdown', e => { e.preventDefault(); const b = e.target.closest('button'); if (!b || e.button || b.closest('.tk-b > div') || /^(enter|hide)$/.test(b.dataset.a)) return; // estas cierran el teclado: van al soltar, o el toque caería en lo de abajo
    done = b; press(b); }); box.addEventListener('mousedown', e => e.preventDefault()); // el campo no pierde el foco
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => box.isConnected && free()); box.addEventListener('contextmenu', e => e.preventDefault());
  box.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'), was = done; done = null; if (!b || was) return; if (b.dataset.t) { const small = phone() && kind() === 'rich'; lay = small && lay === b.dataset.t ? '' : b.dataset.t; vibrate(6); render(); auto(); } else { press(b); free(); } }); // y para lectores de pantalla
}

/* ---------- abrir y cerrar ---------- */
function open(x) {
  if (!box) build(); const same = el === x && box.isConnected; el = x; const host = x.closest('dialog') || document.body; if (box.parentElement !== host) host.append(box); document.body.classList.add('tk-on'); if (same) return;
  watch?.destroy(); if (window.CloseWatcher) { watch = new CloseWatcher(); watch.onclose = () => el && ACT.hide(); } // el botón atrás del teléfono cierra primero el teclado
  up = 0; tilde = false; const k = kind(); lay = k === 'rich' && phone() ? '' : k === 'math' || x.type === 'tel' ? 'num' : 'abc'; render(); auto(); x.scrollIntoView({block: 'nearest', behavior: 'instant'});
}
function close() { if (!el) return; el = null; watch?.destroy(); free(); box.remove(); document.body.classList.remove('tk-on'); document.documentElement.style.removeProperty('--kb'); }
const guard = r => { for (const x of [...(r.matches?.(TEXT + ', .ed') ? [r] : []), ...r.querySelectorAll(TEXT + ', .ed')]) { x.dataset.im ??= (x.getAttribute('inputmode') || '').replace('none', ''); const p = phone(), v = p ? x.dataset.im : 'none'; v ? x.setAttribute('inputmode', v) : x.removeAttribute('inputmode'); p ? x.removeAttribute('virtualkeyboardpolicy') : x.setAttribute('virtualkeyboardpolicy', 'manual'); } }; // «none» y «manual»: el del móvil no se abre
export function setup() {
  let down = false; const later = () => setTimeout(check); // al abrir o cerrar se mueve la pantalla: solo cuando el toque ya terminó, o caería en otra cosa
  const check = () => { if (down) return; const a = document.activeElement; if (a?.matches(FIELD) && !a.readOnly && (!phone() || a.matches('.ed, math-field'))) open(a); else close(); };
  guard(document); new MutationObserver(l => { for (const r of l) for (const n of r.addedNodes) if (n.nodeType === 1) guard(n); if (el && !el.isConnected) check(); }).observe(document.body, {childList: true, subtree: true});
  document.addEventListener('focusin', e => { guard(e.target); later(); }, true); /* recién creado y ya con el foco: el observador todavía no pasó */ document.addEventListener('focusout', later); document.addEventListener('pointerdown', () => { down = true; }, true); for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, () => { down = false; later(); }, true); document.addEventListener('close', later, true); addEventListener('resize', () => el && size()); document.addEventListener('selectionchange', () => el && auto());
}
