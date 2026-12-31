// Figuras de FormuVerse: se describen con puntos y órdenes cortas y se dibujan en SVG. Prueba: tools/test-app-formu.mjs
// Orden: «seg A B ~ #a @2» = segmento AB, punteado, color a, aparece en el paso 2. Un punto puede ir escrito como 3,4.
const rad = Math.PI / 180;
export const pol = (r, g, O = [0, 0]) => [O[0] + r * Math.cos(g * rad), O[1] + r * Math.sin(g * rad)];
export const lerp = (A, B, t = .5) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
export const dist = (A, B) => Math.hypot(A[0] - B[0], A[1] - B[1]);
export const foot = (P, A, B) => { const t = ((P[0] - A[0]) * (B[0] - A[0]) + (P[1] - A[1]) * (B[1] - A[1])) / dist(A, B) ** 2; return lerp(A, B, t); };
export const cross = (A, B, C, D) => { const d = (B[0] - A[0]) * (D[1] - C[1]) - (B[1] - A[1]) * (D[0] - C[0]); return lerp(A, B, ((C[0] - A[0]) * (D[1] - C[1]) - (C[1] - A[1]) * (D[0] - C[0])) / d); };
export const incenter = (A, B, C) => { const a = dist(B, C), b = dist(A, C), c = dist(A, B), s = a + b + c; return [0, 1].map(i => (a * A[i] + b * B[i] + c * C[i]) / s); };
export const circum = (A, B, C) => { const m = lerp(A, B), n = lerp(B, C); return cross(m, [m[0] - (B[1] - A[1]), m[1] + B[0] - A[0]], n, [n[0] - (C[1] - B[1]), n[1] + C[0] - B[0]]); };

const esc = s => s.replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]));
// «v_0^2», «x_{máx}»: letras sueltas en cursiva matemática, palabras en la letra de la app
function rich(t) {
  t = t.replace(/'/g, '′');
  let h = '', back = 0; for (const [, k, a, b] of t.matchAll(/([_^])?(?:\{([^}]*)\}|([\s\S]\u0304?))/g)) {
    const s = a ?? b, d = k === '_' ? 3.5 : k === '^' ? -5 : 0, runs = k || a != null ? [s] : [s];
    h += runs.map(x => `<tspan${d - back ? ` dy="${d - back}"` : ''}${k ? ' class="sb"' : ''}>${esc(x)}</tspan>`).join(''); back = d;
  }
  return h.replace(/<\/tspan><tspan>/g, '').replace(/>([^<]+)</g, (_, s) => '>' + s.replace(/(&\w+;|[A-Za-z]\u2060|(?<=[a-záéíóúñ]{2} |, )[aeoy](?= )|(?<=\/)[a-z]\b|S(?=\/)|(?<=\d )[A-Za-z]\b|[A-Z](?= $))|(?!\b(?:mg|at|kx|ab|bc|ac|ad|ax|bx|bi|hf|mv)\b(?![áéíóúñ]))([A-Za-zÁÉÍÓÚÑáéíóúñü]{2,})|(\b(?:mg|at|kx|ab|bc|ac|ad|ax|bx|bi|hf|mv)\b(?![áéíóúñ])|[A-Za-zα-ωΔ]\u0304?)/g, (m, e, w, l) => e || (w ? `<tspan class="wd">${w}</tspan>` : /[Δ]/.test(l) ? l : `<tspan class="it">${l}</tspan>`)) + '<').replace(/\u2060/g, '').replace(/′/g, '<tspan dx="2.5">′</tspan>');
}
const N = v => +v.toFixed(1);
// Cada letrero busca el sitio libre más cercano: no tapa líneas, puntos ni otros letreros, no sale del dibujo y no cruza al otro lado de un trazo.
// Cuenta también los trazos de los pasos que aún no se ven, así ningún letrero salta al avanzar.
function place(s, W, H) {
  if (!/<text(?![^>]*class="[^"]*fx)/.test(s)) return m => m.replace(/ data-w="[^"]*"/, ''); // todas las letras están fijas
  const pts = [], seg = [], line = q => { for (let i = 1; i < q.length; i++) { const [a, b] = [q[i - 1], q[i]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5)); seg.push([a, b]); for (let j = 0; j <= n; j++) pts.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]); } };
  const oval = (x, y, a, b, u = 0, v = 2 * Math.PI) => line(Array.from({length: 49}, (_, i) => [x + a * Math.cos(u + (v - u) * i / 48), y + b * Math.sin(u + (v - u) * i / 48)]));
  for (const [, c, d] of s.matchAll(/<path(?: class="([^"]*)")? d="([^"]*)"/g)) { if ((c || '').includes('fl')) continue; const e = d.match(/^M([-\d.]+) ([-\d.]+)A([-\d.]+) ([-\d.]+) 0 0 (\d) ([-\d.]+)/); if (e) { const [x, y, a, b, k] = e.slice(1).map(Number); oval(x + a, y, a, b, Math.PI, k ? 2 * Math.PI : 0); } else for (const m of d.split('M').slice(1)) { const q = m.replace('Z', '').split('L').map(t => t.trim().split(' ').map(Number)); line(/Z/.test(m) ? [...q, q[0]] : q); } }
  for (const [, c, x, y, a, b] of s.matchAll(/<ellipse(?: class="([^"]*)")? cx="([^"]*)" cy="([^"]*)" rx="([^"]*)" ry="([^"]*)"/g)) if (!(c || '').includes('fl')) oval(+x, +y, +a, +b);
  const balls = [...s.matchAll(/<circle class="([^"]*)" cx="([^"]*)" cy="([^"]*)" r="([^"]*)"/g)].map(m => m.slice(2).map(Number)), done = [], map = new Map(), free = pts.filter(([a, b]) => !balls.some(([x, y, r]) => r > 5 && Math.hypot(a - x, b - y) < r));
  const cross = (p, q) => { const f = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return seg.reduce((n, [a, b]) => n + (f(p, q, a) * f(p, q, b) < 0 && f(a, b, p) * f(a, b, q) < 0), 0); };
  let near; const cost = (x, y, w, h = 7) => { let c = 0; for (const [a, b] of near) if (Math.abs(a - x) < w + 1 && Math.abs(b - y) < h + 1) c += 8; for (const [a, b, v, k] of done) { const u = w + v + 1 - Math.abs(a - x), t = h + k + 1 - Math.abs(b - y); if (u > 0 && t > 0) c += 20 + u * t; } for (const [a, b, r] of balls) { const u = Math.max(0, Math.abs(a - x) - w), t = Math.max(0, Math.abs(b - y) - h); if (Math.hypot(u, t) < r + 1 && !(r > 5 && Math.hypot(a - x, b - y) < 3)) c += 25; } return c + (x - w < 2 || x + w > W - 2 || y - h < 1 || y + h > H - 1 ? 60 : 0); };
  for (const m of s.match(/<text[\s\S]*?<\/text>/g) || []) {
    if (map.has(m)) continue; const [, w, x, y, c] = m.match(/data-w="([^"]*)" x="([^"]*)" y="([^"]*)" class="([^"]*)"/).map((v, i) => i && i < 4 ? +v : v), Y = y - 4.5, z = /st/.test(c) ? w : /en/.test(c) ? -w : 0;
    if (/^fx/.test(c.trim())) { done.push([x + z, Y, w, 7]); map.set(m, [x, y]); continue; } // «let»: letrero fijo, pegado a su átomo
    const X = x + z; near = free.filter(q => Math.abs(q[0] - X) < w + 36 && Math.abs(q[1] - Y) < 43); let best = [X, Y], k = cost(X, Y, w); if (k) for (const r of [2, 4, 6, 9, 12, 15, 19, 23, 28, 34]) { if (r >= k) break; for (let g = 0; g < 16; g++) { const a = X + r * Math.cos(g * Math.PI / 8), b = Y + r * Math.sin(g * Math.PI / 8); let v = cost(a, b, w) + r; if (v < k && (v += 14 * cross([X, Y], [a, b])) < k) { k = v; best = [a, b]; } } }
    done.push([...best, w, 7]); map.set(m, [best[0] - z, best[1] + 4.5]);
  }
  return m => { const [x, y] = map.get(m); return m.replace(/ data-w="[^"]*" x="[^"]*" y="[^"]*"/, ` x="${N(x)}" y="${N(y)}"`); };
}

// spec: {p: puntos, d: órdenes separadas por ;, f: funciones para «curve», box: [x0, y0, x1, y1], xy: escalas distintas, h: alto máximo}
export function draw(spec, step = 99, title = '') {
  const {p = {}, f = {}} = spec, W = 320, HM = spec.h || 220, PAD = spec.pad ?? (/\bdim /.test(spec.d) ? 38 : 26), orders = spec.d.split(';').map(s => s.trim()).filter(Boolean).map(s => {
    const o = {a: [], at: 0, end: 99, c: ''}; for (const t of s.match(/"[^"]*"|\S+/g)) { if (/^@\d/.test(t)) { const [a, b] = t.slice(1).split('-'); o.at = +a; if (b) o.end = +b; } else if (/^#\w$/.test(t)) o.c += ' k' + t[1]; else if (t === '~') o.c += ' da'; else if (t === '!') o.c += ' tn'; else if (t === '-') o.flip = true; else o.a.push(t[0] === '"' ? t.slice(1, -1) : t); }
    o.k = o.a.shift(); return o;
  });
  const pt = n => { if (Array.isArray(n)) return n; const q = p[n] || (/^-?[\d.]+(e-?\d+)?,-?[\d.]+(e-?\d+)?$/.test(n) ? n.split(',').map(Number) : null); if (!q || !q.every(Number.isFinite)) throw new Error('punto ' + n); return q; };
  const fn = n => { if (!f[n]) throw new Error('función ' + n); return f[n]; }, sample = (g, a, b, n = 90) => Array.from({length: n + 1}, (_, i) => { const x = a + (b - a) * i / n; return [x, g(x)]; }).filter(q => Number.isFinite(q[1]));
  let all = Object.values(p).map(q => q); for (const o of orders) {
    if (/^(circ|disc)$/.test(o.k)) { const O = pt(o.a[0]), r = +o.a[1]; all.push([O[0] - r, O[1] - r], [O[0] + r, O[1] + r]); }
    if (/^(ell|elb)$/.test(o.k)) { const O = pt(o.a[0]); all.push([O[0] - +o.a[1], O[1] - +o.a[2]], [O[0] + +o.a[1], O[1] + +o.a[2]]); }
    if (/^(arc|sec)$/.test(o.k)) { const O = pt(o.a[0]), [r, a, b] = o.a.slice(1).map(Number); for (let i = 0; i <= 12; i++) all.push(pol(r, a + (b - a) * i / 12, O)); }
    if (o.k === 'curve' && !spec.box) all.push(...sample(fn(o.a[0]), +o.a[1], +o.a[2]));
  }
  const [x0, y0, x1, y1] = spec.box || [Math.min(...all.map(q => q[0])), Math.min(...all.map(q => q[1])), Math.max(...all.map(q => q[0])), Math.max(...all.map(q => q[1]))], dx = x1 - x0 || 1, dy = y1 - y0 || 1;
  const k = Math.min((W - 2 * PAD) / dx, (HM - 2 * PAD) / dy), kx = spec.xy ? (W - 2 * PAD) / dx : k, ky = spec.xy ? (HM - 2 * PAD) / dy : k, H = Math.max(70, dy * ky + 2 * PAD), ox = (W - dx * kx) / 2, oy = (H - dy * ky) / 2;
  if (step < 0) return Math.round(H); // solo el alto, sin dibujar
  const X = q => { const [x, y] = pt(q); return [ox + (x - x0) * kx, H - oy - (y - y0) * ky]; }, L = l => l.map((q, i) => `${i ? 'L' : 'M'}${N(q[0])} ${N(q[1])}`).join('');
  const main = Object.values(p).length ? Object.values(p) : all, C = X([main.reduce((s, q) => s + q[0], 0) / main.length, main.reduce((s, q) => s + q[1], 0) / main.length]);
  const wide = t => { let w = 0; for (const [, k, a, b] of t.replace(/\u2060/g, '').matchAll(/([_^])?(?:\{([^}]*)\}|([\s\S]))/g)) for (const c of a ?? b) w += (/[ijlt.,;:'′|()\s]/.test(c) ? 4.4 : /[mwMW]/.test(c) ? 12.5 : /[A-Z=+√ωΔΣ≈]/.test(c) ? 10.4 : 8.3) * (k ? .72 : 1); return w / 2; }, text = (x, y, t, c = '') => `<text data-w="${N(wide(t) + 1)}" x="${N(/st|en/.test(c) ? x : Math.max(wide(t) + 3, Math.min(W - 3 - wide(t), x)))}" y="${N(Math.max(10, Math.min(H - 8, y)) + 4.5)}" class="${c}">${rich(t)}</text>`;
  const norm = (a, b, flip) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let n = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if ((m[0] - C[0]) * n[0] + (m[1] - C[1]) * n[1] < -.01 || (Math.abs((m[0] - C[0]) * n[0] + (m[1] - C[1]) * n[1]) <= .01 && n[1] > 0)) n = [-n[0], -n[1]]; return flip ? [-n[0], -n[1]] : n; };
  const beside = (a, b, t, flip, c) => { const n = norm(a, b, flip), w = 9 + Math.abs(n[0]) * Math.min(26, t.replace(/[_^{}]/g, '').length * 3.6); return text((a[0] + b[0]) / 2 + n[0] * w, (a[1] + b[1]) / 2 + n[1] * (w > 14 ? 12 : 13), t, c); };
  const head = (a, b, z = 8) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), q = s => [b[0] - z * Math.cos(g + s), b[1] - z * Math.sin(g + s)]; return `<path class="hd" d="${L([b, q(.42), q(-.42)])}Z"/>`; };
  const along = (a, b, t, n = 0) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + (b[0] - a[0]) * t - (b[1] - a[1]) / d * n, a[1] + (b[1] - a[1]) * t + (b[0] - a[0]) / d * n]; };
  const path = d => `<path d="${d}"/>`, DIR = {n: [0, -13], s: [0, 14], e: [13, 0], w: [-13, 0], c: [0, 0], ne: [11, -10], nw: [-11, -10], se: [11, 11], sw: [-11, 11]};
  const K = {
    seg: ([a, b, t], o) => path(L([X(a), X(b)])) + (t ? beside(X(a), X(b), t, o.flip) : ''),
    line: (l) => path(L(l.map(X))), poly: l => path(L(l.map(X)) + 'Z'), fill: l => `<path class="fl" d="${L(l.map(X))}Z"/>`,
    vec: ([a, b, t], o) => { const A = X(a), B = X(b), s = along(A, B, 1 - 5 / Math.max(6, Math.hypot(B[0] - A[0], B[1] - A[1]))); return path(L([A, s])) + head(A, B) + (t ? beside(A, B, t, o.flip) : ''); },
    lab: ([a, b, t], o) => beside(X(a), X(b), t, o.flip),
    dim: ([a, b, t, off = 18], o) => { const A = X(a), B = X(b), n = norm(A, B, o.flip), m = q => [q[0] + n[0] * +off, q[1] + n[1] * +off], P = m(A), Q = m(B); return `<g class="tn">${path(L([P, Q]) + L([along(P, Q, 0, -4), along(P, Q, 0, 4)]) + L([along(P, Q, 1, -4), along(P, Q, 1, 4)]))}</g>` + text((P[0] + Q[0]) / 2 + n[0] * 12, (P[1] + Q[1]) / 2 + n[1] * 11, t); },
    pts: l => l.map(s => { const [n, t = n, d] = s.split(':'), q = X(n), v = [q[0] - C[0], q[1] - C[1]], z = Math.hypot(...v) || 1, w = d ? DIR[d] : [v[0] / z * 13, v[1] / z * 13]; return text(q[0] + w[0] + (Math.abs(w[0]) > 4 ? Math.sign(w[0]) * Math.max(0, wide(t) - 8) : 0), q[1] + w[1], t.replace(/^([A-Z])(\d)$/, '$1_$2') || n, 'pn'); }).join(''),
    dot: l => l.map(n => { const q = X(n); return `<circle class="dt" cx="${N(q[0])}" cy="${N(q[1])}" r="3.2"/>`; }).join(''),
    ball: ([a, r = 7]) => { const q = X(a); return `<circle class="fl sd" cx="${N(q[0])}" cy="${N(q[1])}" r="${r}"/>`; },
    txt: ([a, t, d = 'c']) => { const q = X(a), w = DIR[d], n = t.replace(/[_^{}]/g, '').length; return text(q[0] + w[0] + (w[0] && !w[1] ? Math.sign(w[0]) * Math.max(0, n - 2) * 3 : 0), q[1] + w[1], t); },
    let: ([a, t, d = '']) => { const q = X(a); return text(q[0], q[1], t, 'fx ' + d); },
    circ: ([o, r]) => { const q = X(o); return `<ellipse cx="${N(q[0])}" cy="${N(q[1])}" rx="${N(r * kx)}" ry="${N(r * ky)}"/>`; },
    disc: ([o, r]) => { const q = X(o); return `<ellipse class="fl" cx="${N(q[0])}" cy="${N(q[1])}" rx="${N(r * kx)}" ry="${N(r * ky)}"/>`; },
    ell: ([o, a, b]) => { const q = X(o); return `<ellipse cx="${N(q[0])}" cy="${N(q[1])}" rx="${N(a * kx)}" ry="${N(b * ky)}"/>`; },
    elb: ([o, a, b]) => { const q = X(o), l = [q[0] - a * kx, q[1]], r = [q[0] + a * kx, q[1]], s = `A${N(a * kx)} ${N(b * ky)} 0 0`; return path(`${L([l])}${s} 0 ${N(r[0])} ${N(r[1])}`) + `<path class="da tn" d="${L([l])}${s} 1 ${N(r[0])} ${N(r[1])}"/>`; },
    arc: ([o, r, a, b, t]) => { const l = Array.from({length: 41}, (_, i) => X(pol(+r, +a + (b - a) * i / 40, pt(o)))), m = X(pol(+r, (+a + +b) / 2, pt(o))), O = X(o), z = Math.hypot(m[0] - O[0], m[1] - O[1]) || 1; return path(L(l)) + (t ? text(m[0] + (m[0] - O[0]) / z * 13, m[1] + (m[1] - O[1]) / z * 13, t) : ''); },
    sec: ([o, r, a, b]) => `<path class="fl" d="${L([X(o), ...Array.from({length: 41}, (_, i) => X(pol(+r, +a + (b - a) * i / 40, pt(o))))])}Z"/>`,
    ang: ([a, b, c, t = '', r = 20]) => { const B = X(b), g = q => Math.atan2(q[1] - B[1], q[0] - B[0]), s = g(X(a)); let e = g(X(c)) - s; while (e > Math.PI) e -= 2 * Math.PI; while (e < -Math.PI) e += 2 * Math.PI; const l = Array.from({length: 21}, (_, i) => [B[0] + r * Math.cos(s + e * i / 20), B[1] + r * Math.sin(s + e * i / 20)]), z = +r + 10 + Math.max(0, .5 - Math.abs(e)) * 26 + t.length; return `<path class="fl" d="${L([B, ...l])}Z"/>` + path(L(l)) + (t ? text(B[0] + z * Math.cos(s + e / 2), B[1] + z * Math.sin(s + e / 2), t) : ''); },
    right: ([a, b, c]) => { const B = X(b), A = X(a), D = X(c), u = along(B, A, 9 / (Math.hypot(A[0] - B[0], A[1] - B[1]) || 1)), v = along(B, D, 9 / (Math.hypot(D[0] - B[0], D[1] - B[1]) || 1)); return `<g class="tn">${path(L([u, [u[0] + v[0] - B[0], u[1] + v[1] - B[1]], v]))}</g>`; },
    tick: ([a, b, n = 1]) => { const A = X(a), B = X(b), z = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return path(Array.from({length: +n}, (_, i) => { const t = .5 + (i - (n - 1) / 2) * 5 / z; return L([along(A, B, t, -4.5), along(A, B, t, 4.5)]); }).join('')); },
    curve: ([g, a, b], o) => { const q = sample(fn(g), +a, +b).map(X); let d = '', up = false; q.forEach((v, i) => { const ok = v[1] > -40 && v[1] < H + 40 && (!i || Math.abs(v[1] - q[i - 1][1]) < H * .8); d += (up && ok ? 'L' : 'M') + N(v[0]) + ' ' + N(v[1]); up = ok; }); return `<g class="cv">${path(d)}</g>`; },
    area: ([g, a, b]) => `<path class="fl" d="${L([X([+a, 0]), ...sample(fn(g), +a, +b).map(X), X([+b, 0])])}Z"/>`,
    axes: ([x = 'x', y = 'y']) => { const O = X([Math.max(x0, Math.min(x1, 0)), Math.max(y0, Math.min(y1, 0))]), a = [8, O[1]], b = [W - 8, O[1]], c = [O[0], H - 6], d = [O[0], 6]; return `<g class="ax">${path(L([a, b]) + L([c, d]))}${head(a, b, 6)}${head(c, d, 6)}</g>${text(W - 12, O[1] + (O[1] > H - 24 ? -11 : 12), x, 'sm en')}${text(O[0] + 12, 12, y, 'sm st')}`; },
    ground: ([a, b]) => { const A = X(a), B = X(b), n = Math.max(3, Math.round(Math.hypot(B[0] - A[0], B[1] - A[1]) / 9)); return path(L([A, B])) + `<g class="tn">${path(Array.from({length: n}, (_, i) => L([along(A, B, (i + .8) / n), along(A, B, (i + .1) / n, 6)])).join(''))}</g>`; },
    spring: ([a, b, t], o) => { const A = X(a), B = X(b), n = 9; return path(L([A, along(A, B, .1), ...Array.from({length: n}, (_, i) => along(A, B, .1 + .8 * (i + .5) / n, i % 2 ? 6 : -6)), along(A, B, .9), B])) + (t ? beside(A, B, t, o.flip) : ''); },
    res: ([a, b, t], o) => { const A = X(a), B = X(b), z = Math.min(.4, 17 / Math.hypot(B[0] - A[0], B[1] - A[1])), n = 6; return path(L([A, along(A, B, .5 - z), ...Array.from({length: n}, (_, i) => along(A, B, .5 - z + 2 * z * (i + .5) / n, i % 2 ? 6 : -6)), along(A, B, .5 + z), B])) + (t ? off(A, B, t, 18, o.flip) : ''); },
    cap: ([a, b, t], o) => { const A = X(a), B = X(b), z = 4 / Math.hypot(B[0] - A[0], B[1] - A[1]); return path(L([A, along(A, B, .5 - z)]) + L([along(A, B, .5 + z), B]) + L([along(A, B, .5 - z, -11), along(A, B, .5 - z, 11)]) + L([along(A, B, .5 + z, -11), along(A, B, .5 + z, 11)])) + (t ? off(A, B, t, 22, o.flip) : ''); },
    bat: ([a, b, t], o) => { const A = X(a), B = X(b), z = 3.5 / Math.hypot(B[0] - A[0], B[1] - A[1]); return path(L([A, along(A, B, .5 - z)]) + L([along(A, B, .5 + z), B]) + L([along(A, B, .5 - z, -6), along(A, B, .5 - z, 6)]) + L([along(A, B, .5 + z, -12), along(A, B, .5 + z, 12)])) + (t ? off(A, B, t, 24, o.flip) : ''); },
  };
  const off = (A, B, t, d, flip) => { const n = norm(A, B, flip); return text((A[0] + B[0]) / 2 + n[0] * d, (A[1] + B[1]) / 2 + n[1] * d, t); };
  const body = orders.map(o => { if (!K[o.k]) throw new Error('orden ' + o.k); if (o.end < step) return ''; const tone = o.c.match(/k[abct]/)?.[0]; return `<g class="${(o.k + o.c + (o.at && o.at === step ? ' nw' : '')).trim()}">${tone ? K[o.k](o.a, o).replace(/(<text[^>]* class="(?:fx )?)/g, `$1${tone} `) : K[o.k](o.a, o)}</g>`; }); // el letrero lleva el color de su trazo
  // primero las áreas, luego las líneas y encima los textos
  const put = place(body.join(''), W, H), s = body.filter((_, i) => orders[i].at <= step).join(''), texts = []; const lines = s.replace(/<text[\s\S]*?<\/text>/g, m => { texts.push(put(m)); return ''; });
  return `<svg class="fg" viewBox="0 0 ${W} ${Math.round(H)}" role="img" aria-label="${esc(title).replace(/"/g, '&quot;')}">${lines}<g class="tx ha">${texts.join('')}</g><g class="tx">${texts.join('')}</g></svg>`;
}
