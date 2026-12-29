// Gráficas de la app: devuelven HTML. Un solo color de acento para «tú»; el resto en grises. Al tocar una marca se lee su dato (data-t).
const n1 = (v, d = 1) => v.toLocaleString('es-PE', {maximumFractionDigits: d});
const cap = t => `<figcaption class="cap" aria-live="polite">${t}</figcaption>`;

// series: [{name, vals, me}], vals con null donde no hay dato
export function line(series, labels, {min = 0, max, note = ''}) {
  const W = 320, H = 170, L = 30, R = 12, T = 12, B = 26, x = i => L + i * (W - L - R) / Math.max(1, labels.length - 1), y = v => T + (1 - (v - min) / (max - min)) * (H - T - B);
  const ticks = [min, (min + max) / 2, max].map(v => `<path class="gl" d="M${L} ${y(v)}H${W - R}"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${n1(v)}</text>`).join('');
  const path = s => { let d = '', up = false; s.vals.forEach((v, i) => { if (v == null) { up = false; return; } d += `${up ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`; up = true; }); return `<g class="${s.me ? 'me' : s.vs ? 'vs' : 'ctx'}"><path pathLength="1" d="${d}"/>${s.vals.map((v, i) => v == null ? '' : `<circle cx="${x(i)}" cy="${y(v)}" r="${s.me ? 4.5 : 4}"/>`).join('')}</g>`; };
  const w = (W - L - R) / Math.max(1, labels.length - 1);
  return `<figure class="chart"><p class="lg">${series.map(s => `<span class="${s.me ? 'me' : s.vs ? 'vs' : 'ctx'}"><i></i>${s.name}</span>`).join('')}</p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${labels.map((l, i) => `${l}: ${series.map(s => `${s.name} ${s.vals[i] == null ? 'sin dato' : n1(s.vals[i])}`).join(', ')}`).join('. ')}">${ticks}${[...series].sort((a, b) => !!a.me - !!b.me).map(path).join('')}${labels.map((l, i) => `<text x="${x(i)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'}">${l}</text><rect x="${x(i) - w / 2}" y="0" width="${w}" height="${H}" fill="transparent" data-t="${l}: ${series.map(s => `${s.name} ${s.vals[i] == null ? 'sin dato' : n1(s.vals[i], 2)}`).join(', ')}"/>`).join('')}</svg>${cap(note)}</figure>`;
}
export function hist(vals, mine, {step, unit = 'estudiantes', note = ''}) {
  const lo = Math.floor(Math.min(...vals) / step) * step, n = Math.floor((Math.max(...vals) - lo) / step) + 1, c = Array(n).fill(0); vals.forEach(v => c[Math.floor((v - lo) / step)]++);
  const at = mine == null ? -1 : Math.floor((mine - lo) / step), r = i => `${n1(lo + i * step)} a ${n1(lo + (i + 1) * step)}`;
  return columns(c.map((v, i) => ({v, t: `De ${r(i)} puntos: ${v} ${unit}`})), at, [n1(lo), n1(lo + n * step)], note);
}
// list: [{v, t}] una columna por tramo; at = la tuya
export function columns(list, at, ends, note = '') {
  const top = Math.max(1, ...list.map(x => x.v));
  return `<figure class="chart"><div class="hist" role="img" aria-label="${list.map(x => x.t).join('. ')}">${list.map((x, i) => `<button type="button" tabindex="-1" class="${i === at ? 'me' : ''}" style="--v:${x.v / top}" data-t="${x.t}"><i></i></button>`).join('')}</div><p class="ax"><span>${ends[0]}</span><span>${ends[1]}</span></p>${cap(note)}</figure>`;
}
// rows: [{l, v, t, me, mark}] barras horizontales; mark = raya de comparación
export const bars = (rows, max) => `<ul class="bars">${rows.map(r => `<li class="${r.me ? 'me' : ''}"><span>${r.l}</span><em>${r.t}</em><i style="--v:${Math.max(0, Math.min(1, (r.v ?? 0) / max))}"></i>${r.mark == null ? '' : `<u style="--v:${r.mark / max}"></u>`}</li>`).join('')}</ul>`;
// rows: [{l, lo, hi}] del último al primer ingresante; you = tu nota
export const ranges = (rows, {min, max, you, d = 2}) => { const p = v => (v - min) / (max - min); return `<ul class="ranges">${rows.map(r => `<li><span>${r.l}</span><div><i style="--a:${p(r.lo)};--w:${p(r.hi) - p(r.lo)}"></i>${you == null ? '' : `<u style="--a:${Math.max(0, Math.min(1, p(you)))}"></u>`}</div><em>${n1(r.lo, d)} a ${n1(r.hi, d)}</em></li>`).join('')}</ul>`; };
document.addEventListener('click', e => { const m = e.target.closest('[data-t]'); if (m) { const f = m.closest('.chart'); f.querySelector('.cap').textContent = m.dataset.t; f.querySelectorAll('.hot').forEach(x => x.classList.remove('hot')); m.classList.add('hot'); } });
