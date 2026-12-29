// Una pregunta creada por alguien: cómo se guarda, se valida, se dibuja y viaja en un enlace. Sin DOM: también lo usa functions/api/[[path]].js.
// {c: curso, b: bloques, o: alternativas, k: índice de la clave}. Bloques: {t:'p', x: texto} {t:'l', x: [I, II…]} {t:'t', x: [[celdas]]} {t:'g', x: imagen}
// El texto lleva \(fórmulas\), ____ (espacio en blanco) y [b] [i] [u].
export const CURSOS = ['Aritmética', 'Álgebra', 'Geometría', 'Trigonometría', 'Física', 'Química', 'Razonamiento Matemático', 'Razonamiento Verbal', 'Lenguaje', 'Literatura', 'Inglés', 'Psicología', 'Historia', 'Geografía', 'Economía', 'Filosofía', 'Otro'];
export const MAX = {b: 30, p: 6000, l: 30, t: 30, col: 12, g: 5, img: 260000};
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const str = (v, n = MAX.p) => typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b\ue000-\uf8ff]/g, '').trim().slice(0, n) : '', arr = (v, n) => Array.isArray(v) ? v.slice(0, n) : [];
export const image = v => typeof v === 'string' && v.length <= MAX.img && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(v) ? v : '';
export const roman = n => [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');

// Deja solo lo que la app sabe dibujar. null si no es una pregunta completa.
export function clean(q) {
  let g = 0; const b = arr(q?.b, MAX.b).map(x => {
    if (x?.t === 'p') { const t = str(x.x); return t && {t: 'p', x: t}; }
    if (x?.t === 'l') { const l = arr(x.x, MAX.l).map(y => str(y)).filter(Boolean); return l.length && {t: 'l', x: l}; }
    if (x?.t === 't') { const r = arr(x.x, MAX.t).map(y => arr(y, MAX.col).map(z => str(z, 600))), w = Math.max(0, ...r.map(y => y.length)); return r.some(y => y.some(Boolean)) && {t: 't', x: r.map(y => [...y, ...Array(w - y.length).fill('')])}; }
    if (x?.t === 'g') { const i = image(x.x); return i && g++ < MAX.g && {t: 'g', x: i}; }
  }).filter(Boolean);
  const o = arr(q?.o, 5).map((x, i) => [str(x, 2000), i]).filter(x => x[0]), k = o.findIndex(x => x[1] === q.k);
  return b.length && o.length > 1 && k >= 0 ? {c: CURSOS.includes(q.c) ? q.c : 'Otro', b, o: o.map(x => x[0]), k} : null;
}
export const texts = q => [...q.b.flatMap(x => x.t === 'g' ? [] : [x.x].flat(2)), ...q.o];
export const brief = q => { const p = q.b.find(x => x.t === 'p')?.x || q.b.find(x => x.t === 'l')?.x[0] || ''; return p.replace(/\\\(([\s\S]*?)\\\)/g, ' $1 ').replace(/\\[a-zA-Z]+|\[\/?[biu]\]|[{}\\]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140) || 'Pregunta con figura'; };

const rich = s => s.split(/(\\\([\s\S]*?\\\))/).map((x, i) => i % 2 ? esc(x) : esc(x).replace(/\[(\/?)([biu])\]/g, '<$1$2>').replace(/_{3,}/g, '<span class="sx-blank"></span>').replace(/\n/g, '<br>')).join('');
// Los datos que espera el reproductor de rendir.js. q pasó antes por clean().
export function data(q) {
  const svgs = {}, h = q.b.map((x, n) => x.t === 'p' ? `<div>${rich(x.x)}</div>` : x.t === 'l' ? `<ol class="sx-items">${x.x.map((y, i) => `<li><span>${roman(i + 1)}.</span><div>${rich(y)}</div></li>`).join('')}</ol>`
    : x.t === 't' ? `<div class="px-t"><table>${x.x.map(r => `<tr>${r.map(c => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</table></div>` : (svgs['g' + n] = `<img src="${x.x}" alt="Figura de la pregunta">`, `[[fig:g${n}]]`)).join('');
  return {questions: [{q: h, o: q.o.map(rich)}], answers: ['ABCDE'[q.k]], svgs, sectionOf: () => [q.c === 'Otro' ? '' : q.c]};
}

/* ---------- enlace: la pregunta completa va dentro, sin servidor ---------- */
const pipe = async (b, S) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(S)).arrayBuffer());
export async function pack(q) { const b = await pipe(new TextEncoder().encode(JSON.stringify(q)), new CompressionStream('deflate-raw')); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
export async function unpack(s) { try { return clean(JSON.parse(new TextDecoder().decode(await pipe(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), new DecompressionStream('deflate-raw'))))); } catch { return null; } }
