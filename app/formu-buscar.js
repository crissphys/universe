// Buscador de FormuVerse: temas, fórmulas (por su nombre o escritas), conceptos, demostraciones, tablas y letras. Prueba: tools/test-app-formu-buscar.mjs
import {index, search} from './buscar.js';
import {LEYES} from './datos/formu/leyes.js';
export const CLASES = [['tema', 'Temas'], ['formula', 'Fórmulas'], ['concepto', 'Conceptos'], ['demo', 'Demostraciones'], ['tabla', 'Tablas'], ['letra', 'Letras']];
const GRIEGO = {alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', varepsilon: 'ε', epsilon: 'ε', theta: 'θ', lambda: 'λ', mu: 'μ', nu: 'ν', pi: 'π', rho: 'ρ', sigma: 'σ', omega: 'ω', Omega: 'Ω', phi: 'φ', varphi: 'φ', Phi: 'Φ', eta: 'η', sum: 'Σ', pm: '±', le: '≤', ge: '≥', ne: '≠', approx: '≈', cdot: '', times: '', left: '', right: '', dots: '', circ: '°', to: '→', Rightarrow: '→'};
const sinTex = s => String(s || '').replace(/\$[^$]*\$/g, ' ');
// Una fórmula en una sola línea y sin adornos, para que «PV=nRT», «E=mc²» o «1/2mv^2» coincidan con su LaTeX.
export function plano(s) {
  s = s.replace(/\\(?:text|mathrm|operatorname|vec|bar|hat|overline|ce)\s*(?=\{)/g, '').replace(/\\([a-zA-Z]+)/g, (m, w) => /^[dt]?frac$/.test(w) ? '\\frac' : w === 'sqrt' ? '√' : w in GRIEGO ? GRIEGO[w] : w).replace(/\\[^a-zA-Z]/g, '').normalize('NFKD').replace(/[\u0300-\u036f\s]/g, '').replace(/⁄/g, '/').replace(/[−–]/g, '-').replace(/[∑]/g, 'Σ').replace(/∆/g, 'Δ');
  for (let p; p !== s;) { p = s; s = s.replace(/\\frac(\{[^{}]*\}|[^{}\\])(\{[^{}]*\}|[^{}\\])/g, (m, a, b) => `(${a.replace(/[{}]/g, '')}/${b.replace(/[{}]/g, '')})`).replace(/([_^√])\{([^{}]*)\}/g, '$1$2').replace(/(^|[^c}\w])\{([^{}]*)\}/g, '$1$2'); }
  return s.replace(/\\frac|[\\{}()[\]^_*·×|]/g, '').toLowerCase().replace(/sin|seno/g, 'sen').replace(/cos(eno)/g, 'cos').replace(/raiz(de)?/g, '√').replace(/t(g)/g, 'tan').replace(/(^|[^a-z])pi/g, '$1π');
}
export function indice(cursos) {
  const l = [], ya = new Set();
  for (const c of cursos) for (const x of c.l) {
    const add = (clase, a, t, d, o) => l.push({clase, a, t: sinTex(t), c: c.n, m: clase === 'tema' ? x.g : x.t, d, k2: c.k, x, ...o});
    add('tema', '', x.t, [x.k, x.h].map(sinTex).join(' '));
    x.f.forEach(([n, f, cond], j) => { const e = LEYES[`${x.id}/${j}`]; add('formula', 'f' + j, e?.[0] || n, sinTex(`${n} ${cond || ''} ${e?.[1] || ''}`), {n: e?.[0] || n, f, p: f.split('\\qquad').map(plano)}); });
    x.e.forEach((e, j) => add('concepto', 'e' + j, e.t, '', {n: e.t})); x.d.forEach((e, j) => add('demo', 'd' + j, e.t, '', {n: e.t}));
    x.tb.forEach((b, j) => add('tabla', 't' + j, b.t, sinTex([...b.c, ...b.r.flat()].join(' ')), {n: b.t}));
    for (const [s, n, u] of x.v) { const id = plano(s) + n.toLowerCase(); if (!ya.has(id)) { ya.add(id); add('letra', 'v', n, s.replace(/[^a-zA-Z]+/g, ' '), {n, f: s, u, p: [plano(s)]}); } }
  }
  return {l, ix: index(l, {temas: [], cursos: {}})};
}
// Con signos de cuenta se busca la fórmula escrita; si no, las palabras. Lo escrito que no es palabra (nrt) se prueba también como fórmula.
export function buscar({l, ix}, q) {
  q = q.trim(); const p = plano(q), raro = /[=+^/*√±≤≥<>²³½πΔ∆Σ∑]|[a-z)]\d|\d[a-z(]/i.test(q), corto = p.length < 3 && !/\s/.test(q);
  const va = i => f => i.clase === 'letra' ? f === p : f.includes(p), largo = i => Math.min(...i.p.filter(va(i)).map(f => f.length)), como = () => l.filter(i => i.p?.some(va(i))).sort((a, b) => largo(a) - largo(b));
  if (!p) return []; if (raro && p.length > 1) { const r = como(); if (r.length) return r; }
  const w = search(ix, q); if (corto) return [...new Set([...l.filter(i => i.clase === 'letra' && i.p[0] === p), ...(/[^\w\s]/.test(p) ? como() : []), ...w])];
  return w.some(i => i.clase === 'formula') || /\s/.test(q) ? w : [...new Set([...w, ...como()])];
}
