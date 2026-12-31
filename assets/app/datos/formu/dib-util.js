// Ayudas de los dibujos por fórmula (dib-*.js): caja del dibujo, curvas por puntos y formas que se repiten.
import {pol} from '../../figura.js';
export const {sin, cos, sqrt, PI, abs, exp, log} = Math, D = (box, d, o) => ({p: {}, h: 170, box, d, ...o}), G = (box, d, f = {}, o) => D(box, d, {f, xy: true, ...o}); // G: escalas distintas en x e y, para gráficas
export const z = q => q.map(v => +v.toFixed(3)).join(), each = (n, f, s = '; ') => Array.from({length: n}, (_, i) => f(i)).join(s);
export const run = (f, a, b, n = 48) => each(n + 1, i => z(f(a + (b - a) * i / n)), ' '), arc = (r, a, b, o = [0, 0]) => run(t => pol(r, t, o), a, b);
export const caja = (x, y, w, h, m = '') => { const q = `${z([x, y])} ${z([x + w, y])} ${z([x + w, y + h])} ${z([x, y + h])}`; return `poly ${q} ${m}; fill ${q} ${m}`; };
// Discos que chocan entre sí y con las paredes, con choque elástico según su masa. Se calcula una vez por clave y se lee en cualquier instante u, de 0 a 1.
// l: [cantidad, radio, masa, rapidez][] en unidades del dibujo. h(u): alto de la caja, por si un émbolo se mueve. e(u): energía respecto de la inicial. fuera: {i: u} sale en ese instante. ini: posiciones de partida.
const HECHOS = {};
export function choques(clave, {w, h, l, s = 7, e, fuera = {}, ini, semilla = 7, g = 0}) {
  if (HECHOS[clave]) return HECHOS[clave];
  let z = semilla; const azar = () => (z = (z * 16807) % 2147483647) / 2147483647, alto = typeof h === 'function' ? h : () => h, P = l.flatMap(([n, r, m, v], k) => Array.from({length: n}, () => ({k, r, m, v}))), H0 = alto(0);
  P.forEach((p, i) => { let q, n = 0, sep = 1.15; do { q = ini?.[i] || [p.r + azar() * (w - 2 * p.r), p.r + azar() * (H0 - 2 * p.r)]; if (++n % 300 === 0) sep *= .9; } while (!ini?.[i] && P.slice(0, i).some(o => Math.hypot(o.x - q[0], o.y - q[1]) < (o.r + p.r) * sep)); [p.x, p.y] = q; const a = azar() * 2 * PI; p.u = p.v * cos(a); p.t = p.v * sin(a); });
  const ener = () => P.reduce((t, p) => t + p.m * (p.u ** 2 + p.t ** 2), 0), E0 = ener() || 1, N = Math.round(s * 240), cada = 10, fotos = [], golpes = [];
  for (let j = 0; j <= N; j++) {
    const u = j / N, dt = 1 / 240, H = alto(u), vivos = P.filter((_, i) => !(u >= fuera[i])); if (j % cada === 0) fotos.push(P.map(p => [p.x, p.y]));
    for (const p of vivos) {
      p.t -= g * dt; p.x += p.u * dt; p.y += p.t * dt;
      if (p.x < p.r && p.u < 0 || p.x > w - p.r && p.u > 0) { p.u = -p.u; golpes.push([u, p.x < w / 2 ? 0 : w, p.y]); } if (p.y < p.r && p.t < 0 || p.y > H - p.r && p.t > 0) { p.t = -p.t; golpes.push([u, p.x, p.y < H / 2 ? 0 : H]); }
      p.x = Math.max(p.r, Math.min(w - p.r, p.x)); p.y = Math.max(p.r, Math.min(H - p.r, p.y));
    }
    for (let a = 0; a < vivos.length; a++) for (let b = a + 1; b < vivos.length; b++) {
      const p = vivos[a], q = vivos[b], X = q.x - p.x, Y = q.y - p.y, D = p.r + q.r, c = X * X + Y * Y; if (c >= D * D) continue; const d = sqrt(c) || .001;
      const nx = X / d, ny = Y / d, v = (p.u - q.u) * nx + (p.t - q.t) * ny, M = p.m + q.m, ex = (D - d) / M; p.x -= nx * ex * q.m; p.y -= ny * ex * q.m; q.x += nx * ex * p.m; q.y += ny * ex * p.m;
      if (v > 0) { const I = 2 * v / M; p.u -= I * q.m * nx; p.t -= I * q.m * ny; q.u += I * p.m * nx; q.t += I * p.m * ny; }
    }
    const f = sqrt(E0 * (e ? e(u) : 1) / (ener() || 1)); for (const p of P) { p.u *= f; p.t *= f; } // la temperatura manda la energía media; cada choque la reparte
  }
  const n = fotos.length - 1; return HECHOS[clave] = {P, golpes, en: u => { const x = Math.max(0, Math.min(n, u * n)), i = Math.min(n - 1, Math.floor(x)), f = x - i; return fotos[i].map((q, k) => [q[0] + (fotos[i + 1][k][0] - q[0]) * f, q[1] + (fotos[i + 1][k][1] - q[1]) * f]); }};
}
