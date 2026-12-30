// Piezas comunes para dibujar en SVG las figuras de los exámenes (UNI 2026-1 y 2025-2). El eje y va hacia abajo.
const n = v => +v.toFixed(1);
export const G = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
export const GRAY = '#c9ccd3';
// h: alto, o el cuadro completo «x y ancho alto» cuando algo sale por la izquierda o por arriba
export const svg = (w, h, label, body, disp = w) => `<svg viewBox="${typeof h === 'string' ? h : `0 0 ${w} ${h}`}" style="--w:${disp}px" role="img" aria-label="${label}">${body}</svg>`;
export const path = (d, a = '') => `<path d="${d}" ${G} ${a}/>`;
export const thin = (d, a = '') => path(d, `stroke-width="1.3" ${a}`);
export const dash = d => thin(d, 'stroke-dasharray="5 4"');
export const poly = (p, a = '') => `<path d="M${p.map(q => q.map(n).join(' ')).join('L')}Z" fill="none" stroke="currentColor" stroke-linejoin="round" ${a}/>`;
export const circle = (x, y, r, a = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="none" stroke="currentColor" ${a}/>`;
export const rect = (x, y, w, h, a = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="none" stroke="currentColor" stroke-linejoin="round" ${a}/>`;
export const dot = (x, y, r = 3.5) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="currentColor" stroke="none"/>`;
// Rótulo centrado en x: o = tamaño; i = cursiva; b = negrita; a = alineación.
export const text = (x, y, s, { o = 16, i = 0, b = 0, a = 'middle' } = {}) => `<text x="${n(x)}" y="${n(y)}" font-size="${o}" text-anchor="${a}" fill="currentColor" stroke="none"${i ? ' font-style="italic"' : ''}${b ? ' font-weight="700"' : ''}>${s}</text>`;
export const it = (x, y, s, k = {}) => text(x, y, s, { i: 1, ...k });
export const sub = (s, k) => `${s}<tspan font-size="68%" dy="4">${k}</tspan>`;
// Vector: letra con flecha encima.
export const vec = (x, y, s, o = 18) => it(x, y, s, { o }) + arrow(x - o * .32, y - o * .92, x + o * .5, y - o * .92, 1.2, 5);
export const tip = (x, y, ang, h = 9) => { // punta de flecha en (x, y) apuntando al ángulo ang (rad)
  const p = d => `${n(x - h * Math.cos(ang + d))} ${n(y - h * Math.sin(ang + d))}`;
  return `<path d="M${n(x)} ${n(y)}L${p(.38)}L${p(-.38)}Z" fill="currentColor" stroke="none"/>`;
};
export const arrow = (x1, y1, x2, y2, w = 1.6, h = 9) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return path(`M${n(x1)} ${n(y1)}L${n(x2 - h * .7 * Math.cos(a))} ${n(y2 - h * .7 * Math.sin(a))}`, `stroke-width="${w}"`) + tip(x2, y2, a, h);
};
export const axes = (x, y, x2, y2, w = 1.6) => arrow(x, y + 8, x, y2, w) + arrow(x - 8, y, x2, y, w);
// Arco de ángulo con centro (x, y) entre los ángulos a y b en grados, medidos en sentido antihorario desde el eje X.
export const arc = (x, y, r, a, b, k = 'stroke-width="1.3"') => {
  const p = t => `${n(x + r * Math.cos(t * Math.PI / 180))} ${n(y - r * Math.sin(t * Math.PI / 180))}`;
  return path(`M${p(a)}A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 0 : 1} ${p(b)}`, k);
};
export const at = (x, y, r, a) => [x + r * Math.cos(a * Math.PI / 180), y - r * Math.sin(a * Math.PI / 180)];
// Marca de ángulo recto en p, con lados hacia u y v.
export const square = (p, u, v, s = 9) => {
  const d = q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l * s, (q[1] - p[1]) / l * s]; }, a = d(u), b = d(v);
  return thin(`M${n(p[0] + a[0])} ${n(p[1] + a[1])}l${n(b[0])} ${n(b[1])}l${n(-a[0])} ${n(-a[1])}`);
};
// Barra rayada: líneas a 45° recortadas al rectángulo.
export const hatched = (x, y, w, h, step = 6) => {
  let d = '';
  for (let k = step; k < w + h; k += step) { const x0 = Math.max(0, k - h), x1 = Math.min(w, k); d += `M${n(x + x0)} ${n(y + h - (k - x0))}L${n(x + x1)} ${n(y + h - (k - x1))}`; }
  return thin(d) + rect(x, y, w, h, 'stroke-width="1.6"');
};
// Suelo rayado bajo la línea (x1, y)-(x2, y).
export const ground = (x1, x2, y) => { let d = ''; for (let x = x1 + 8; x <= x2; x += 9) d += `M${x} ${y}l-7 8`; return path(`M${x1} ${y}H${x2}`) + thin(d); };
// Diagrama circular: parts = [porcentaje, líneas de rótulo]; empieza arriba (o en a0) y sigue en sentido horario.
export const pie = (cx, cy, r, parts, { o = 14, k = .62, a0 = 90 } = {}) => {
  let a = a0, s = circle(cx, cy, r);
  for (const [p, ls, kk = k] of parts) {
    const e = at(cx, cy, r, a); s += path(`M${cx} ${cy}L${n(e[0])} ${n(e[1])}`, 'stroke-width="1.6"');
    const m = at(cx, cy, r * kk, a - p * 1.8); ls.forEach((l, i) => { s += text(m[0], m[1] + 5 + (i - (ls.length - 1) / 2) * (o + 2), l, { o }); });
    a -= p * 3.6;
  }
  return s;
};
// Cuadrícula de tres en raya con celdas de lado c; cells = {posición 0–8: 'O' | 'X' | ':)'}.
export const grid3 = (x, y, c, cells) => {
  let s = path(`M${x + c} ${y}v${3 * c}M${x + 2 * c} ${y}v${3 * c}M${x} ${y + c}h${3 * c}M${x} ${y + 2 * c}h${3 * c}`, 'stroke-width="1.5"');
  for (const [k, v] of Object.entries(cells)) {
    const X = x + (k % 3 + .5) * c, Y = y + (Math.floor(k / 3) + .5) * c, r = c * .3;
    if (v === 'X') s += path(`M${n(X - r)} ${n(Y - r)}L${n(X + r)} ${n(Y + r)}M${n(X + r)} ${n(Y - r)}L${n(X - r)} ${n(Y + r)}`);
    else s += circle(X, Y, r * 1.1);
    if (v === ':)') s += dot(X - r * .4, Y - r * .3, 1.6) + dot(X + r * .4, Y - r * .3, 1.6) + thin(`M${n(X - r * .55)} ${n(Y + r * .25)}Q${n(X)} ${n(Y + r * .95)} ${n(X + r * .55)} ${n(Y + r * .25)}`);
  }
  return s;
};
// Alternativas A–E en dos filas: draw(i, x, y) dibuja en una celda de w × h.
export const options = (w, h, label, draw, { gap = 34, cols = 3 } = {}) => {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const row = Math.floor(i / cols), x = (i % cols) * (w + gap) + 26, y = row * (h + 22) + 4;
    s += text(x - 14, y + h / 2 + 6, `${'ABCDE'[i]})`, { o: 17 }) + draw(i, x + 4, y);
  }
  return svg(cols * (w + gap) + 10, Math.ceil(5 / cols) * (h + 22), label, s);
};
