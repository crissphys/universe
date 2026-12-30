// FormuVerse: los cursos y el lector de sus fichas. Cada curso es un archivo con texto (una marca por línea) y sus figuras.
// ## grupo · # id :: título :: palabras · w: hipótesis · f: nombre :: fórmula :: condición · v: símbolo :: significado :: unidad
// t: título :: columnas, -: fila · d: demostración :: enunciado, 1: paso · h: historia · o: ojo
// e: pregunta que se explica con una escena animada, 1: paso · p: por qué pensarlo así. Sus dibujos están en esc-<curso>.js
export const CURSOS = [['aritmetica', 'Aritmética'], ['algebra', 'Álgebra'], ['geometria', 'Geometría'], ['trigonometria', 'Trigonometría'], ['fisica', 'Física'], ['quimica', 'Química'], ['economia', 'Economía'], ['razonamiento', 'Razonamiento Matemático']];
// Un texto en renglones: cada idea en su línea y la igualdad que la cierra, en la suya. Devuelve [['t', texto] | ['f', fórmula]].
const UNIDAD = /\$([^$]+)\$ (°C|[kcdmMn]?(?:J|m|g|mol|L|N|Pa|V|A|C|W|eV|Hz|T|s|K|u|atm)(?:[/·](?:[kcm]?(?:mol|L|g|m|s|K|C|N)))?)(?=[.;]|$)/g;
export function renglones(s) {
  const out = [], rel = f => /=|\\(le|ge|ne|equiv|approx|to|iff|sim|parallel|perp|propto|Rightarrow|cong)(?![a-z])|[<>]/.test(f), lines = [['']];
  // la unidad que cierra una igualdad baja con ella a su línea
  s = s.replace(UNIDAD, (m, f, u) => rel(f) ? `$${f}\\ \\text{${u.replace('·', '}\\cdot\\text{')}}$` : m);
  // corta el punto fuera de las fórmulas, y los dos puntos solo si sigue una igualdad o una fórmula sola
  s.split('$').forEach((x, i, p) => { if (i % 2) return lines.at(-1).push(x, ''); x.split(p[i + 1] && (rel(p[i + 1]) || /^\s*[.,]?\s*$/.test(p[i + 2])) ? /(?<=\.)\s+|(?<=:)\s+$/ : /(?<=\.)\s+/).forEach((y, j) => { if (j) lines.push(['']); const l = lines.at(-1); l[l.length - 1] += y; }); });
  for (const l of lines) {
    const all = [...l], end = [], last = () => l.length > 2 && /^\s*[,;]?\s*[yeo]?\s*[.,;:]?\s*$/.test(l.at(-1)) && rel(l.at(-2));
    while (last()) { l.pop(); end.unshift(l.pop()); }
    if (/^\s*[yeo]\s*$/.test(l.at(-1)) && l.length > 1) { l.splice(0, l.length, ...all); end.length = 0; }
    if (l.length === 3 && !l[0].trim() && /^[.,]?$/.test(l[2].trim())) { out.push(['f', l[1]]); continue; }
    const t = l.map((x, i) => i % 2 ? `$${x}$` : x).join('').replace(end.length ? /[\s,;]+(y\s*)?$/ : /\s+$/, '').trim(); if (/[^\s.,;:]/.test(t)) out.push(['t', t]); out.push(...end.map(f => ['f', f]));
  }
  return out;
}
const cache = {};
export const curso = k => cache[k] ||= import(`./${k}.js`).then(m => ({k, n: CURSOS.find(c => c[0] === k)[1], l: leer(m.texto), figs: m.figs, dib: m.dib || {}, esc: m.esc || {}})).catch(e => { delete cache[k]; throw e; });
export function leer(texto) {
  const l = []; let g = '', x, tab, dem;
  for (const row of texto.split('\n')) {
    if (!row.trim()) continue; const [, m, s] = row.match(/^(##|#|[wfvtdhoep1-]:)\s+(.*)$/) || []; if (!m) throw new Error('línea sin marca: ' + row); const c = s.split(' :: ').map(v => v.trim());
    if (m === '##') g = s; else if (m === '#') l.push(x = {id: c[0], t: c[1], k: c[2] || '', g, f: [], v: [], tb: [], d: [], e: []});
    else if (m === 'w:') x.w = s; else if (m === 'h:') x.h = s; else if (m === 'o:') x.o = s; else if (m === 'p:') x.p = s; else if (m === 'f:') x.f.push(c); else if (m === 'v:') x.v.push(c);
    else if (m === 't:') x.tb.push(tab = {t: c[0], c: c.slice(1), r: []}); else if (m === '-:') tab.r.push(c); else if (m === 'e:') x.e.push(dem = {t: s, s: []}); else if (m === 'd:') x.d.push(dem = {t: c[0], q: c[1], s: []}); else dem.s.push(s);
  }
  return l;
}
