// Ajedrez: reglas de chess.js, motor Lozza y una nota para cada jugada.
import {Chess} from '../lib/chess.js';
import {json, calm} from '../util.js';
import {piensa, cierra} from './motor.js';
import {NOTAS, huella, entrega, valora} from './valora.js';
const P = {p: '<circle cx="22.500" cy="13.500" r="6"/><path d="M16 21.500h13c.8 0 1.200 1 .6 1.600l-3 2.400c.6 4.500 2.900 7.500 6.900 10 1.300.8 2 2 2 4H9.500c0-2 .7-3.200 2-4 4-2.500 6.300-5.500 6.900-10l-3-2.400c-.6-.6-.2-1.600.6-1.600z"/>', r: '<path d="M10.500 8h6v3.500h3V8h6v3.500h3V8h6v8.500L31 20v10.500l3.500 3.500v5.500h-24V34l3.500-3.500V20l-3.500-3.500z"/><path d="M14 20h17M14 30.500h17" fill="none"/>', n: '<path d="M12.500 39.500c0-7.500 2.700-10.300 6.800-14.100 1-1 1.500-2.300 1.200-3.600-2 1.700-4 2.300-6.200 3.300-1.600.8-2.300 2.700-4.300 2.500C7.600 27.300 6 25 6.700 22.700c.8-3 3.200-5.300 4.600-8.200C12.700 11 14.800 8.800 18 7.600L18.700 3l4.700 4.200C31.800 8 37 15 37 25c0 6-1 9.500-1 14.500z"/><circle cx="17.500" cy="14.500" r="1.300" class="o"/><path d="M27 12c3.500 3.500 4.600 8 4.500 14" fill="none"/>', b: '<circle cx="22.500" cy="6.800" r="2.900"/><path d="M22.500 10c-5.500 3.800-8.700 8.300-8.700 13 0 3 1.300 5.200 3.400 7h10.600c2.100-1.800 3.400-4 3.400-7 0-4.700-3.200-9.200-8.700-13z"/><path d="M16 30h13l1.200 4.500c2.300.6 4.800 2 4.800 5H10c0-3 2.500-4.400 4.800-5z"/><path d="M22.500 16v8M18.500 20h8" fill="none"/>', q: '<path d="m7.500 14.500 4.700 14h20.600l4.700-14-6.700 7.200-2-11.200-6.300 9.500-6.300-9.500-2 11.200z"/><circle cx="7" cy="12.500" r="2.700"/><circle cx="16" cy="8.500" r="2.700"/><circle cx="29" cy="8.500" r="2.700"/><circle cx="38" cy="12.500" r="2.700"/><path d="M12.200 28.500c0 2.500 1.300 3.500 1.300 5.500-1.800 1-2.500 3-2.500 5.500h23c0-2.500-.7-4.500-2.500-5.500 0-2 1.300-3 1.300-5.500z"/>', k: '<path d="M22.500 3.500v9M18.500 7h8" fill="none" class="g"/><path d="M22.500 12c-2.600 0-4.200 2-4.200 4.400-5.900-3.300-12.300-.4-12.300 5.300 0 4.300 4.200 6.500 6.800 9.800v8h19.400v-8c2.600-3.300 6.800-5.500 6.800-9.800 0-5.700-6.400-8.600-12.300-5.300 0-2.400-1.600-4.400-4.200-4.400z"/><path d="M12.800 31.500h19.400M22.500 17v9" fill="none"/>'};
export const pieza = (t, c) => `<svg viewBox="0 0 45 45" class="pz ${c}" aria-hidden="true">${P[t]}</svg>`;
const TXT = {impresionante: '!!', increible: '!', mediocre: '?!', error: '?', grave: '??'}, DIB = {libro: '<path d="M12 7.500C10.300 6.300 8 6 5.500 6v11c2.500 0 4.800.3 6.500 1.500C13.700 17.300 16 17 18.500 17V6c-2.500 0-4.800.3-6.500 1.500zM12 7.500v11"/>', excelente: '<path d="m12 5 2.100 4.500 4.900.6-3.600 3.400.9 4.900L12 16l-4.300 2.400.9-4.900L5 10.100l4.900-.6z" fill="currentColor"/>', buena: '<path d="m6 12.500 4 4 8-8.500"/>'};
export const sello = k => `<i class="sl" style="--c:${NOTAS[k][1]}">${TXT[k] || `<svg viewBox="0 0 24 24" aria-hidden="true">${DIB[k]}</svg>`}</i>`;
const mv = u => ({from: u.slice(0, 2), to: u.slice(2, 4), ...(u[4] && {promotion: u[4]})}), NOM = {p: 'peón', n: 'caballo', b: 'alfil', r: 'torre', q: 'dama', k: 'rey'};
function estado(m) {
  const g = new Chess(); let ult; for (const u of m) ult = g.move(mv(u)); const t = g.turn() === 'w' ? 0 : 1; let fin = null;
  if (g.isCheckmate()) fin = {g: 1 - t, por: 'Jaque mate'}; else if (g.isStalemate()) fin = {g: null, por: 'Rey ahogado'}; else if (g.isInsufficientMaterial()) fin = {g: null, por: 'No quedan piezas para dar mate'}; else if (g.isThreefoldRepetition()) fin = {g: null, por: 'La posición se repitió tres veces'}; else if (g.isDraw()) fin = {g: null, por: 'Cincuenta jugadas sin capturas ni peones'};
  return {g, ult, turno: t, fin, aviso: !fin && g.inCheck() ? 'Jaque' : ''};
}
const IR = {facil: 'depth 1', medio: 'depth 3', dificil: 'depth 7', maestro: 'movetime 1300'}, LOCO = {facil: .4, medio: .12, dificil: 0, maestro: 0};
export default {id: 'ajedrez', nombre: 'Ajedrez', tonos: ['#f6f6f7', '#b9a0ff'], lados: ['Blancas', 'Negras'], niveles: ['facil', 'medio', 'dificil', 'maestro'], elige: true, estado, cierra,
  valido: (m, u) => { try { return /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(u) && !!estado([...m, u]); } catch { return false; } },
  async ia(m, st, nivel, vive) {
    const l = st.g.moves({verbose: true}); if (Math.random() < LOCO[nivel]) return l[Math.floor(Math.random() * l.length)].lan;
    const r = await piensa(m, IR[nivel], m.length < 8 ? 3 : 1, vive); if (!r) return null; const bs = r.l.filter(x => x.cp >= r.l[0].cp - 25); return m.length < 8 && bs.length ? bs[Math.floor(Math.random() * bs.length)].m : r.m;
  },
  // Una nota por jugada; ver(i, nota) cuando esté lista
  notas(ver) {
    let gen = 0, l = [], mira = []; const una = (m, vive) => { const k = m.length; if (mira[k]?.k !== m.join()) { const f = estado(m), v = f.fin ? Promise.resolve({cp: f.fin.g == null ? 0 : -3000}) : piensa(m, 'movetime 320', 2, vive); mira[k] = {k: m.join(), v}; v.then(x => { if (!x) mira.length = Math.min(mira.length, k); }, () => {}); } return mira[k].v; };
    return {get l() { return l; }, corta(n) { gen++; l.length = Math.min(l.length, n); }, async mira(m) {
      const my = gen, vive = () => my === gen; if (!m.length) return void una(m, vive); const i = m.length - 1, a0 = m.slice(0, i); let libro = []; try { libro = L.s ||= new Set((await json('/assets/app/datos/aperturas.json')).split(' ')); } catch { libro = new Set(); } if (!vive()) return;
      const st = estado(a0), legal = st.g.moves().length, x = st.g.move(mv(m[i])), deLibro = libro.has(huella(st.g.fen())), regala = entrega(st.g, x); const [a, b] = await Promise.all([una(a0, vive), una(m, vive)]); if (!vive() || !a || !b) return; l[i] = valora(a, b, {uci: m[i], libro: deLibro, unica: legal === 1, regala}); ver(i, l[i]);
    }};
  },
  tablero(el, mueve) {
    el.classList.add('tb', 'aj'); let s, o, sel = null; const xy = c => { const f = c.charCodeAt(0) - 97, r = +c[1] - 1; return o.abajo ? [7 - f, r] : [f, 7 - r]; }, en = (x, y) => o.abajo ? 'abcdefgh'[7 - x] + (y + 1) : 'abcdefgh'[x] + (8 - y), pos = c => { const [x, y] = xy(c); return `left:${x * 12.5}%;top:${y * 12.5}%`; };
    const mia = c => { const p = s.g.get(c); return p && o.puede && p.color === s.g.turn(); };
    function pinta(anima) {
      const u = s.ult, q = sel ? s.g.moves({square: sel, verbose: true}) : [], h = u ? s.g.history({verbose: true}) : [], n = h.length; let t = '';
      if (u) t += `<i class="cu" style="${pos(u.from)}"></i><i class="cu" style="${pos(u.to)}"></i>`; if (sel) t += `<i class="cs" style="${pos(sel)}"></i>`; if (s.g.inCheck()) { const k = s.g.findPiece({type: 'k', color: s.g.turn()})[0]; t += `<i class="cj" style="${pos(k)}"></i>`; }
      for (const f of s.g.board()) for (const p of f) if (p) t += `<button type="button" class="ca${o.cara && (p.color === 'b') !== !!o.abajo ? ' g' : ''}" data-c="${p.square}" style="${pos(p.square)}" aria-label="${NOM[p.type]} ${p.color === 'w' ? 'blanco' : 'negro'} en ${p.square}">${pieza(p.type, p.color)}</button>`;
      for (const c of new Set(q.map(x => x.to))) t += `<button type="button" class="cm${s.g.get(c) ? ' x' : ''}" data-c="${c}" style="${pos(c)}" aria-label="Mover a ${c}"></button>`;
      for (const i of [n - 2, n - 1]) if (i >= 0 && o.notas?.[i] && !(i === n - 2 && h[i].to === h[n - 1].to)) t += `<span class="cn" style="${pos(h[i].to)}">${sello(o.notas[i])}</span>`;
      el.innerHTML = t; if (anima && u && !calm.matches) { const va = (a, b) => { const [x, y] = xy(a), [X, Y] = xy(b), z = el.querySelector(`.ca[data-c="${b}"]`), w = el.clientWidth / 8; z?.animate({translate: [`${(x - X) * w}px ${(y - Y) * w}px`, '0 0']}, {duration: 190, easing: 'cubic-bezier(.23,1,.32,1)'}); }; va(u.from, u.to); if (u.isKingsideCastle()) va('h' + u.to[1], 'f' + u.to[1]); if (u.isQueensideCastle()) va('a' + u.to[1], 'd' + u.to[1]); }
    }
    function ir(a, b, suelta) {
      const l = s.g.moves({square: a, verbose: true}).filter(x => x.to === b); if (!l.length) return false; sel = null; if (!l[0].promotion) { mueve(a + b, suelta); return true; }
      pinta(); el.insertAdjacentHTML('beforeend', `<div class="pr${o.cara && s.turno !== o.abajo ? ' g' : ''}" role="group" aria-label="Elige la pieza">${['q', 'r', 'b', 'n'].map(p => `<button type="button" data-p="${p}" aria-label="${NOM[p]}">${pieza(p, s.g.turn())}</button>`).join('')}</div>`); el.querySelector('.pr').onclick = e => { const p = e.target.closest('[data-p]'); if (p) mueve(a + b + p.dataset.p); }; return true;
    }
    let d = null; const cas = e => { const b = el.getBoundingClientRect(), x = Math.floor((e.clientX - b.left) / b.width * 8), y = Math.floor((e.clientY - b.top) / b.height * 8); return x < 0 || y < 0 || x > 7 || y > 7 ? null : en(x, y); };
    el.onpointerdown = e => { if (!o.puede || d || e.target.closest('.pr')) return; const c = cas(e); if (!c) return; if (sel && sel !== c && ir(sel, c)) return; if (!mia(c)) { if (sel) { sel = null; pinta(); } return; } const ya = sel === c; sel = c; pinta(); d = {c, ya, id: e.pointerId, x: e.clientX, y: e.clientY, z: el.querySelector(`.ca[data-c="${c}"]`)}; el.setPointerCapture(e.pointerId); };
    el.onpointermove = e => { if (!d || e.pointerId !== d.id) return; const x = e.clientX - d.x, y = e.clientY - d.y; if (!d.v && Math.hypot(x, y) < 8) return; d.v = 1; d.z.classList.add('lev'); d.z.style.translate = `${x}px ${y}px`; };
    el.onpointerup = el.onpointercancel = e => { if (!d || e.pointerId !== d.id) return; const {c, v, ya} = d; d = null; if (v) { const b = cas(e); if (e.type === 'pointercancel' || !b || !ir(c, b, true)) pinta(); } else if (ya) { sel = null; pinta(); } };
    el.onclick = e => { const c = e.detail === 0 && e.target.closest('[data-c]')?.dataset.c; if (!c || !o.puede) return; if (sel && ir(sel, c)) return; sel = mia(c) ? c : null; pinta(); el.querySelector(`[data-c="${c}"]`)?.focus(); }; // teclado y lector de pantalla
    return (st, op, anima) => { if (st !== s) sel = null; s = st; o = op; if (d) d = null; pinta(anima); };
  }};
const L = {};
