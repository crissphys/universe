// Demostraciones largas: cada igualdad se comprueba con números, cada línea compila y cada dibujo existe. node tools/test-pasos.mjs
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
globalThis.katex = createRequire(import.meta.url)('../assets/katex/katex.min.js');
const {HAY, TEMAS, leer, paso} = await import('../formulas/pasos.js'), {curso} = await import('../formulas/mas.js'), {draw} = await import('../assets/app/figura.js');
let bad = 0, n = [0, 0, 0, 0]; const err = (...a) => { bad++; console.log('ERROR', ...a); };
// Una expresión en TeX a su valor. Las unidades valen su medida en radianes, así 54° = 60^g también se comprueba.
const G = Math.PI / 180, C = Math.PI / 200, NOM = {pi: Math.PI}, FUN = {sen: Math.sin, cos: Math.cos, tan: Math.tan, cot: x => 1 / Math.tan(x), sec: x => 1 / Math.cos(x), csc: x => 1 / Math.sin(x), abs: Math.abs, arcsen: Math.asin, arccos: Math.acos, arctan: Math.atan, arccot: x => Math.PI / 2 - Math.atan(x), arcsec: x => Math.acos(1 / x), arccsc: x => Math.asin(1 / x), vers: x => 1 - Math.cos(x), cov: x => 1 - Math.sin(x), exsec: x => 1 / Math.cos(x) - 1, re: x => x, im: () => 0, bar: x => x, arg: x => x < 0 ? Math.PI : 0};
// Las cuentas, con números reales o con complejos [real, imaginaria]. Se usan los complejos si una letra vale {re, im}
const RE = {n: x => x, mas: (a, b) => a + b, por: (a, b) => a * b, entre: (a, b) => a / b, a: (a, b) => a ** b, raiz: (a, n) => a ** (1 / n), f: (k, x, e) => FUN[k](x) ** e};
const CO = {
  n: x => Array.isArray(x) ? x : typeof x === 'object' ? [x.re, x.im] : [x, 0], mas: ([a, b], [c, d]) => [a + c, b + d], por: ([a, b], [c, d]) => [a * c - b * d, a * d + b * c], entre: (a, [c, d]) => CO.por(a, [c / (c * c + d * d), -d / (c * c + d * d)]),
  a: (z, [c, d]) => { if (!d && Number.isInteger(c)) { let r = [1, 0]; for (let k = 0; k < Math.abs(c); k++) r = CO.por(r, z); return c < 0 ? CO.entre([1, 0], r) : r; } if (z[1] || z[0] <= 0) throw new Error('potencia de un complejo'); const l = Math.log(z[0]), m = Math.exp(c * l); return [m * Math.cos(d * l), m * Math.sin(d * l)]; },
  raiz: (z, n) => { if (Math.abs(z[1]) > 1e-12 || z[0] < 0) throw new Error('raíz de un complejo'); return [z[0] ** (1 / n), 0]; },
  f: (k, [a, b], [e]) => { const r = {re: [a, 0], im: [b, 0], bar: [a, -b], abs: [Math.hypot(a, b), 0], arg: [Math.atan2(b, a), 0]}[k]; if (!r && Math.abs(b) > 1e-12) throw new Error(k + ' de un complejo'); return CO.a(r || [FUN[k](a), 0], [e, 0]); },
};
const lejos = (a, b) => Array.isArray(a) ? Math.hypot(a[0] - b[0], a[1] - b[1]) : Math.abs(a - b), largo = a => Array.isArray(a) ? Math.hypot(...a) : Math.abs(a);
export function valor(t, v = {}) {
  const O = Object.values(v).some(a => a && typeof a === 'object' && 're' in a) ? CO : RE;
  // 37^\circ=... en «=:» da el valor exacto de un ángulo que se redondea
  t = t.replace(/((?:\\theta|[A-Za-z])(?:_[a-z])?)'/g, (m, a) => a + "'" in v ? `(${v[a + "'"]})` : m); // x', v_a': otra letra, no minutos
  t = t.replace(/\\text\{(arcsec|arccsc|vers|cov|exsec) ?\}/g, '\\$1 ').replace(/\d+\^\\circ/g, a => a in v ? `(${v[a]})` : a).replace(/(\d+\^\\circ)(\d+')/g, '($1+$2)');
  t = t.replace(/\\text\{(Re|Im)\}/g, (_, a) => '\\' + a.toLowerCase() + ' ');
  t = t.replace(/\\angle ([A-Z]{3})/g, '«$1»').replace(/\|([^|]*)\|/g, '\\abs($1)').replace(/(?<![A-Za-z\\])[A-Z]{2}(?![A-Za-z])/g, a => a in v ? `«${a}»` : a).replace(/\\(sen|cos) n\\(pi|theta|phi)/g, '\\$1(n\\$2)').replace(/\\(ca|cb|cc|ct|cancel)(?![a-zA-Z])/g, '').replace(/(\d)\\,(?=\d{3})/g, '$1').replace(/(\d)\{,\}(\d)/g, '$1.$2').replace(/\^\\circ/g, '@d').replace(/\^\{g\}/g, '@g').replace(/\^\{m\}/g, '@m').replace(/\^\{s\}/g, '@s').replace(/''/g, '@q').replace(/'/g, '@p').replace(/\\text\{rad\}/g, '').replace(/\\text\{([^}]*)\}/g, (_, a) => `«${a}»`).replace(/(\\[a-zA-Z]+|[A-Z]+|[a-z])_([a-zA-Z\d])/g, '«$1_$2»').replace(/\\pm/g, '+').replace(/\\mp/g, '-').replace(/\\left|\\right|\\[ ,;]/g, ' ').replace(/^\s*\+/, '');
  const T = t.match(/«[^»]*»|\\[a-zA-Z]+|@\w|\d+(?:\.\d+)?|\S/g) || []; let i = 0;
  const U = {'@d': G, '@g': C, '@p': G / 60, '@q': G / 3600, '@m': C / 100, '@s': C / 1e4}, val = x => { if (!(x in v)) throw new Error('letra sin valor: ' + x); return O.n(v[x]); };
  const arg = () => { if (T[i] === '{') { i++; const r = suma(); i++; return r; } const x = T[i]; if (/^\d/.test(x)) { if (x.length > 1) T[i] = x.slice(1); else i++; return O.n(+x[0]); } return atomo(); };
  const atomo = () => {
    const x = T[i++]; let r; if (x === undefined) throw new Error('falta algo'); if (x === '\\sum') { const k = T[i + 2], y = v[k]; i += 4; const a = suma(); i += 2; const b = arg(), j = i, l = T.slice(); r = 0; for (v[k] = a; v[k] <= b; v[k]++) { T.splice(0, T.length, ...l); i = j; r += prod(); } v[k] = y; return r; } if (x === '{') { if (T[i] === '}') { i++; r = 1; } else { r = suma(); if (T[i++] !== '}') throw new Error('llave'); } } else if (x === '(') { r = suma(); if (T[i++] !== ')') throw new Error('paréntesis'); }
    else if (/^\d/.test(x)) r = O.n(+x); else if (x === '\\frac') { const a = arg(); r = O.entre(a, arg()); } else if (x === '\\sqrt') { let m = 2; if (T[i] === '[') { i++; m = suma(); if (O === CO) m = m[0]; i++; } r = O.raiz(arg(), m); } else if (FUN[x.slice(1)]) { let e = O.n(1); if (T[i] === '^') { i++; e = arg(); } const j = i; let w = atomo(); if (/^\d/.test(T[j]) && T[i - 1][0] !== '@' && /^(?:[a-zA-Z]|\\(?:theta|alpha|beta|phi))$/.test(T[i] || '')) do w = O.por(w, atomo()); while (/^\\theta$/.test(T[i] || '')); r = O.f(x.slice(1), w, e); } else if (NOM[x.slice(1)]) r = O.n(NOM[x.slice(1)]); else if (/^@/.test(x)) return O.n(U[x]); else r = val(x.replace(/[«»]/g, ''));
    for (;;) { if (T[i] === '^') { i++; r = O.a(r, arg()); } else if (/^@/.test(T[i])) r = O.por(r, O.n(U[T[i++]])); else return r; }
  };
  const prod = () => { let r, neg = false; while (T[i] === '-') { i++; neg = !neg; } r = atomo(); for (;;) { const x = T[i]; if (x === '\\cdot') { i++; r = O.por(r, atomo()); } else if (x === '\\div') { i++; r = O.entre(r, atomo()); } else if (x === undefined || /^[+\-})\]]$/.test(x)) return neg ? O.por(O.n(-1), r) : r; else r = O.por(r, atomo()); } };
  const suma = () => { let r = prod(); while (T[i] === '+' || T[i] === '-') r = T[i++] === '+' ? O.mas(r, prod()) : O.mas(r, O.por(O.n(-1), prod())); return r; };
  const r = suma(); if (i < T.length) throw new Error('sobra ' + T[i]); return r;
}
// «P=(x, y)» no se evalúa: sus coordenadas se comprueban en otra línea. De «a=b, k entero» se evalúa la igualdad
// RT es cualquiera de las seis razones y co-RT su cofunción: se prueban todas, con + y con -, salvo el signo
const PAR = [['sen', 'cos'], ['cos', 'sen'], ['tan', 'cot'], ['cot', 'tan'], ['sec', 'csc'], ['csc', 'sec']];
const iguales = (t, todo, at, caso) => t.replace(/\\ \\ (\\left)?\(\|.*?(?=\\qquad|$)/g, '').split(/\\q?quad/).forEach((q, i) => {
  // x=[1, 2]: un valor para cada parte de la línea o, desde el paso «Primer caso» y el «Segundo caso», uno para cada caso
  let v = Object.fromEntries(Object.entries(todo).map(([k, a]) => [k, Array.isArray(a) ? a[(caso ?? i) % a.length] : a]));
  q = q.replace(/(\\sum_\{\w)=/g, '$1:');
  if (/\\c?dots/.test(q)) return; // «y así»: se comprueba con los casos escritos
  if (/\\(Rightarrow|iff)/.test(q)) return q.split(/\\(?:Rightarrow|iff)/).forEach(p => p.includes('tiene') || iguales(p.replace(/^(\\ )*\{(.*)\}$/, '$2'), v, at));
  if (/\\[pm]{2}(?![a-z])/.test(q) && 'a_' in v) { // signos de abajo: se cambian todos a la vez; a_ es el valor de a en ese caso
    const {a_, ...w} = v; iguales(q.replace(/\\pm/g, '-').replace(/\\mp/g, '+'), {...w, a: a_}, at); v = w;
  }
  if (q.includes('{RT}')) return PAR.forEach(([a, b]) => ['+', '-'].forEach(s => { const [x, y] = q.replace(/\\text\{co-RT\}/g, '\\' + b).replace(/\\text\{RT\}/g, '\\' + a).replace(/=\\pm/, '=').replace(/\\pm/g, s).split('=').map(p => valor(p, v)); n[1]++; if (Math.abs(q.includes('=\\pm') ? Math.abs(x) - Math.abs(y) : x - y) > 1e-9) err(at, 'no es igual', a, s, q); }));
   const z = q.split(/,\\[ ,]/)[0]; if (z !== q) { if (/=(\\left)?[([]/.test(z)) return; q = z; }  if (/vmatrix|_i/.test(q)) return; q = q.replace(/,\s*$/, ''); 
  // Límite en 0: se prueba con un valor muy chico. Las desigualdades se prueban una por una
  let tol = 1e-9, w = v; q = q.replace(/\\lim_\{(?:\\ct)?(\\?\w+)\\to0\}/, (_, a) => { w = {...v, [a]: 1e-3}; tol = 1e-6; return ''; });
  if (/[<>]|\\[lg]e(?![a-z])/.test(q)) { if (/\\text|\\in/.test(q)) return; const p = q.split(/(=|<|>|\\[lg]e(?![a-z]))/); try { for (let i = 1; i < p.length; i += 2) { const [a, b] = [p[i - 1], p[i + 1]].map(q => [valor(q, w)].flat()[0]), e = 1e-12; n[1]++; if (!{'=': Math.abs(a - b) < 1e-9, '<': a < b - e, '>': a > b + e, '\\le': a <= b + e, '\\ge': a >= b - e}[p[i]]) err(at, 'no cumple', q, a, b); } } catch (e) { err(at, e.message, q); } return; }
  const l = q.split('='); if (l.length < 2 || /\\in/.test(q)) return; let x; try { x = l.map(p => valor(p, w)); } catch (e) { return err(at, e.message, q); } n[1] += x.length - 1; if (x.some(y => !(lejos(y, x[0]) <= tol * Math.max(1, largo(x[0]))))) err(at, 'no es igual', q, x); });
// la prueba se prueba: si acepta algo falso, no sirve
{ const v = {i: {re: 0, im: 1}, e: Math.E, z: {re: 3, im: 4}}; for (const [t, ok] of [['i^2=-1', 1], ['i^2=1', 0], ['e^{i\\pi}=-1', 1], ['|z|=5', 1], ['z\\,\\bar z=25', 1], ['\\text{Im}(z)=3', 0], ['\\frac1i=-i', 1], ['\\sqrt[3]{8}=2', 1]]) { const [a, b] = t.split('=').map(x => valor(x, v)); if (lejos(a, b) < 1e-9 !== !!ok) err('comprobador', t); } }
for (const [t, ok] of [['\\frac{54}9=6', 1], ['\\frac{54}9=7', 0], ['54^\\circ=60^{g}', 1], ["1^\\circ=50'", 0], ['2\\sen(30^\\circ)=1', 1], ['\\sen2\\cdot3=\\sen6', 0]]) { const [a, b] = t.split('=').map(x => valor(x)); if (Math.abs(a - b) < 1e-9 !== !!ok) err('comprobador', t); }
for (const q of ['\\sen\\theta>\\theta', '1<\\cos\\theta', '2\\le1', '\\lim_{\\theta\\to0}\\frac{\\sen\\theta}\\theta=2']) { const b = bad, c = console.log; console.log = () => {}; iguales(q, {'\\theta': .5}, ''); console.log = c; if (bad === b) err('comprobador', q); else bad = b; }
const usa = new Set, cursos = {};
const solo = process.argv[2]; // un tema, para probarlo rápido mientras se escribe
for (const me of HAY) {
  if (solo && !me.endsWith('/' + solo)) continue;
  const [k, id] = me.split('/'), {texto, figs} = await import(`../formulas/pasos/${me}.js`), l = leer(texto), c = cursos[k] ||= await curso(k), x = c.l.find(x => x.id === id);
  if (l.length < x.f.length || figs.length !== l.length) err(me, 'faltan demostraciones', l.length, figs.length, 'de', x.f.length); if (new Set(l.orden).size !== l.length || l.orden.length !== l.length) err(me, 'número repetido'); if (/[–—]/.test(texto)) err(me, 'raya');
  Array.from(l, (d, j) => {
    const f = d?.f || x.f[j], at = `${me} ${j}`; if (!d || !f) return err(at, 'sin demostración'); n[0]++; n[2] += d.s.length; const v = Object.fromEntries(Object.entries(d.n || {}).map(([a, b]) => [a, new Function('pi', 'return ' + b)(Math.PI)]));
    iguales(f[1], v, at + ' fórmula'); let caso; d.s.forEach(([t, ...e], i) => { caso = t.startsWith('Primer caso') ? 0 : t.startsWith('Segundo caso') ? 1 : t.startsWith('Comprobamos') ? undefined : caso; if (!/[.:]$/.test(t)) err(at, 'paso sin cerrar', t); if (/\d\.\d/.test(t)) err(at, 'punto decimal', t); if (/\[[^\]]*\$[^\]]*\]\(/.test(t)) err(at, 'fórmula dentro del subrayado', t); e.forEach(q => iguales(q, v, `${at} paso ${i + 1}`, caso)); for (const [, a] of t.matchAll(/\]\((\w+)\)/g)) TEMAS[a] ? usa.add(a) : err(at, 'tema que no existe', a); });
    const h = paso(d, f, j, j + 1, l.length); if (/katex-error|undefined/.test(h)) err(at, 'no compila', h.match(/title="([^"]*)"/)?.[1]);
    const F = figs[j], altos = new Set; if (F.pasos.length !== d.s.length) err(at, 'dibujos', F.pasos.length, 'pasos', d.s.length); for (let p = 1; p <= d.s.length; p++) for (let u = 0; u <= 1; u += 1 / 24) { try { const s = draw(F(p, u), 99, at); n[3]++; if (/NaN|undefined|Infinity/.test(s)) err(at, 'dibujo roto', p, u); altos.add(draw(F(p, u), -1)); } catch (e) { err(at, 'dibujo', p, u, e.message); break; } } if (altos.size > 1) err(at, 'cambia de alto', ...altos);
  });
}
for (const [k, {a, s}] of Object.entries(TEMAS)) { if (!solo && !usa.has(k)) err('tema sin usar', k); if (a) { const [q, id, f] = a.split('/'); if (!(cursos[q] ||= await curso(q)).l.find(x => x.id === id)?.f[f.slice(1)]) err('tema', k, 'no lleva a ninguna fórmula'); } if (s.some(t => t.split('$').length % 2 === 0)) err('tema', k, '$'); }
const pz = readFileSync(new URL('../formulas/formulas.js', import.meta.url), 'utf8').match(/piezas\.js\?v=\d+/)[0]; if (!readFileSync(new URL('../formulas/pasos.js', import.meta.url), 'utf8').includes(pz)) err('pasos.js y formulas.js piden otra versión de piezas.js');
console.log(`${n[0]} demostraciones, ${n[2]} pasos, ${n[1]} igualdades comprobadas con números, ${n[3]} cuadros; ${bad} errores`); process.exitCode = bad ? 1 : 0;
