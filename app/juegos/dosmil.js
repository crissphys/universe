// 2048: desliza y las fichas iguales se suman. Se puede deshacer.
import {G, guarda, son, gol, vibrate0} from './comun.js';
export function empuja(t, d) { // t: 16 números; d: 0 izquierda, 1 arriba, 2 derecha, 3 abajo. Devuelve {t, p: puntos, m: [[de, a, se unió]]}
  const o = Array(16).fill(0), m = []; let p = 0; for (let i = 0; i < 4; i++) { const f = k => { const q = d > 1 ? 3 - k : k; return d % 2 ? q * 4 + i : i * 4 + q; }; let w = 0, u = false; for (let k = 0; k < 4; k++) { const v = t[f(k)]; if (!v) continue; if (w && !u && o[f(w - 1)] === v) { o[f(w - 1)] = 2 * v; p += 2 * v; u = true; m.push([f(k), f(w - 1), 1]); } else { o[f(w)] = v; u = false; m.push([f(k), f(w), 0]); w++; } } } return {t: o, p, m};
}
export const puede = t => [0, 1, 2, 3].some(d => empuja(t, d).t.some((v, i) => v !== t[i]));
const COL = {2: '#2b2b33', 4: '#3a3a46', 8: '#ffb829', 16: '#ff8f3f', 32: '#ff6b4a', 64: '#ff8abf', 128: '#b9a0ff', 256: '#78a4ff', 512: '#4fd8ea', 1024: '#3ddc97', 2048: '#d4f34a'};
export default function (box, P) {
  const g = G.dosmil?.t ? G.dosmil : null; let t = g?.t || Array(16).fill(0), p = g?.pt || 0, gano = Math.max(...t) >= 2048; const hist = []; box.innerHTML = '<div class="dm" tabindex="0" role="application" aria-label="Tablero de 2048"></div>'; const T = box.firstElementChild; let el = Array(16).fill(null);
  const pon = () => { const l = t.flatMap((v, i) => v ? [] : [i]); const i = l[Math.floor(Math.random() * l.length)]; t[i] = Math.random() < .9 ? 2 : 4; return i; }, pos = (b, i) => { b.style.transform = `translate(${i % 4 * 100}%, ${Math.floor(i / 4) * 100}%)`; }, ficha = (v, i, c = '') => { const b = document.createElement('div'); b.className = 'dm-f ' + c; b.innerHTML = `<b style="background:${COL[v] || '#f6f6f7'};color:${v < 8 ? '#f6f6f7' : '#08080a'}" class="n${String(v).length}">${v}</b>`; pos(b, i); T.append(b); return b; };
  const todo = () => { T.innerHTML = '<i></i>'.repeat(16); el = t.map((v, i) => v ? ficha(v, i) : null); hud(); }, hud = () => { P.hud(p, `Récord ${Math.max(p, G.dosmil?.mejor || 0).toLocaleString('es-PE')}`); guarda('dosmil', {t: puede(t) ? t : null, pt: p}); };
  function va(d) {
    if (!P.vive()) return; const r = empuja(t, d); if (!r.t.some((v, i) => v !== t[i])) return; hist.push([t, p]); if (hist.length > 30) hist.shift(); const viejo = el; el = Array(16).fill(null); let une = 0; for (const [a, b, u] of r.m) { const x = viejo[a]; pos(x, b); if (u) { une = Math.max(une, r.t[b]); const y = el[b]; setTimeout(() => { x.remove(); y?.remove(); }, 110); el[b] = ficha(r.t[b], b, 'un'); } else el[b] = x; }
    t = r.t; p += r.p; const i = pon(); el[i] = ficha(t[i], i, 'nu'); une ? (son(200 + 60 * Math.log2(une), .1), vibrate0(8)) : son(180, .04); hud(); if (!gano && une >= 2048) { gano = true; gol(); P.hud(p, 'Llegaste a 2048'); } if (!puede(t)) setTimeout(() => P.fin({ok: false, p}), 350);
  }
  if (!g) { t = Array(16).fill(0); pon(); pon(); } todo(); let d = null; box.onpointerdown = e => { d = [e.clientX, e.clientY]; }; box.onpointermove = e => { if (!d) return; const x = e.clientX - d[0], y = e.clientY - d[1]; if (Math.max(Math.abs(x), Math.abs(y)) < 26) return; d = null; va(Math.abs(x) > Math.abs(y) ? x > 0 ? 2 : 0 : y > 0 ? 3 : 1); }; box.onpointerup = box.onpointercancel = () => { d = null; };
  T.onkeydown = e => { const k = ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'].indexOf(e.key); if (k >= 0) { e.preventDefault(); va(k); } }; T.focus({preventScroll: true}); P.nuevo = () => guarda('dosmil', {t: null, pt: 0});
  return {deshacer() { const h = hist.pop(); if (!h || !P.vive()) return; [t, p] = h; son(200, .06); todo(); }};
}
