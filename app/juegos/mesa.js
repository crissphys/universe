// Michi y cuatro en línea. Los tableros son listas: 0 vacío, 1 y 2 los jugadores.
import {calm} from '../util.js';
const LM = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const linea = (t, L) => L.find(l => t[l[0]] && l.every(i => t[i] === t[l[0]]));
const arma = (n, pon, L) => m => { const t = Array(n).fill(0); let ult; m.forEach((u, i) => { ult = pon(t, +u); t[ult] = i % 2 + 1; }); const l = linea(t, L); return {t, ult, linea: l, turno: m.length % 2, fin: l ? {g: t[l[0]] - 1, por: ''} : m.length === n ? {g: null, por: 'No quedan casillas'} : null}; };
const uno = l => l[Math.floor(Math.random() * l.length)], libres = t => t.flatMap((v, i) => v ? [] : [i]);
export function mejorMichi(t, j) { // todas las respuestas que no empeoran el resultado
  const val = (t, q) => { const l = linea(t, LM); if (l) return -10; const f = libres(t); if (!f.length) return 0; let b = -99; for (const i of f) { t[i] = q; b = Math.max(b, -val(t, 3 - q)); t[i] = 0; } return b * .9; }; let b = -99, l = []; for (const i of libres(t)) { t[i] = j; const v = -val(t, 3 - j); t[i] = 0; if (v > b + 1e-9) { b = v; l = [i]; } else if (Math.abs(v - b) < 1e-9) l.push(i); } return l;
}
const F = {o: c => `<circle cx="50" cy="50" r="29" stroke="${c}"/>`, x: c => `<path d="M24 24l52 52M76 24 24 76" stroke="${c}"/>`};
const TM = ['#ff6b4a', '#4fd8ea'];
export const michi = {id: 'michi', nombre: 'Michi', tonos: TM, lados: ['Equis', 'Círculos'], nombra: m => m.map(u => `Casilla ${+u + 1}`), estado: arma(9, (t, i) => i, LM), valido: (m, u) => /^[0-8]$/.test(u) && !m.includes(u),
  async ia(m, s, n) { const f = libres(s.t); if (Math.random() < {facil: .65, medio: .25, dificil: 0}[n]) return String(uno(f)); return String(uno(mejorMichi([...s.t], s.turno + 1))); },
  tablero(el, mueve) { el.classList.add('tb', 'mi'); let o; el.onclick = e => { const b = e.target.closest('[data-i]'); if (b && o.puede && !b.dataset.v) mueve(b.dataset.i); };
    return (s, op, anima) => { o = op; el.innerHTML = s.t.map((v, i) => `<button type="button" data-i="${i}"${v ? ` data-v="${v}"` : ''} class="${s.linea?.includes(i) ? 'gn' : ''}${s.fin && !s.linea?.includes(i) ? ' ap' : ''}${anima && i === s.ult ? ' nu' : ''}" aria-label="Casilla ${i + 1}, ${['libre', 'equis', 'círculo'][v]}">${v ? `<svg viewBox="0 0 100 100" aria-hidden="true">${F[v === 1 ? 'x' : 'o'](TM[v - 1])}</svg>` : ''}</button>`).join(''); }; }};

const LC = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) for (const [a, b] of [[0, 1], [1, 0], [1, 1], [1, -1]]) if (r + 3 * a < 6 && c + 3 * b < 7 && c + 3 * b >= 0) LC.push([0, 1, 2, 3].map(k => (r + k * a) * 7 + c + k * b));
const EN = Array.from({length: 42}, (_, i) => LC.filter(l => l.includes(i))), cae = (t, c) => { for (let r = 5; r >= 0; r--) if (!t[r * 7 + c]) return r * 7 + c; return -1; }, ORD = [3, 2, 4, 1, 5, 0, 6];
const nota = (t, j) => { let s = 0; for (const l of LC) { let a = 0, b = 0; for (const i of l) if (t[i] === j) a++; else if (t[i]) b++; if (!b) s += [0, 1, 6, 30][a]; else if (!a) s -= [0, 1, 6, 30][b]; } return s; };
// Alfa-beta: mira p jugadas y devuelve [valor, columna]
export function cuatroMira(t, j, p, a = -1e6, b = 1e6) {
  let col = -1, hay = false; for (const c of ORD) { const i = cae(t, c); if (i < 0) continue; hay = true; t[i] = j; let v = EN[i].some(l => l.every(k => t[k] === j)) ? 1e5 + p : p <= 1 ? nota(t, j) : -cuatroMira(t, 3 - j, p - 1, -b, -a)[0]; t[i] = 0; if (v > a || col < 0) { if (v > a) a = v; col = c; } if (a >= b) break; } return hay ? [a, col] : [0, -1];
}
export const cuatro = {id: 'cuatro', nombre: 'Cuatro en línea', tonos: ['#ffb829', '#78a4ff'], lados: ['Amarillas', 'Azules'], nombra: m => m.map(u => `Columna ${+u + 1}`), estado: arma(42, cae, LC), valido: (m, u) => /^[0-6]$/.test(u) && m.filter(x => x === u).length < 6,
  async ia(m, s, n) { await new Promise(r => setTimeout(r, 30)); if (!m.length) return '3'; const f = ORD.filter(c => cae(s.t, c) >= 0); if (Math.random() < ({novato: .75, facil: .45}[n] || 0)) return String(uno(f)); return String(cuatroMira([...s.t], s.turno + 1, {novato: 1, facil: 1, medio: 3, dificil: 5, experto: 6, maestro: 8}[n])[1]); },
  tablero(el, mueve) { el.classList.add('tb', 'cu4'); let o, s; el.onclick = e => { const b = e.target.closest('[data-c]'); if (b && o.puede && cae(s.t, +b.dataset.c) >= 0) mueve(b.dataset.c); };
    return (st, op, anima) => { s = st; o = op; el.innerHTML = Array.from({length: 7}, (_, c) => `<button type="button" data-c="${c}" aria-label="Columna ${c + 1}">${Array.from({length: 6}, (_, r) => { const i = r * 7 + c, v = s.t[i]; return `<i class="${v ? 'f' + v : ''}${s.linea?.includes(i) ? ' gn' : ''}${s.fin && v && !s.linea?.includes(i) ? ' ap' : ''}${i === s.ult ? ' ul' : ''}"></i>`; }).join('')}</button>`).join('');
      if (anima && s.ult != null && !calm.matches) { const z = el.children[s.ult % 7].children[Math.floor(s.ult / 7)], h = z.offsetTop + z.offsetHeight; z.animate({translate: [`0 -${h}px`, '0 0']}, {duration: 150 + 45 * Math.floor(s.ult / 7), easing: 'cubic-bezier(.4,0,.9,.6)'}); } }; }};
