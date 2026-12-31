// El círculo trigonométrico del bloque FormuVerse: gira solo mientras se ve y se puede arrastrar.
(() => {
  const svg = document.getElementById('fv-g'); if (!svg) return; const $ = i => document.getElementById(i), R = 104, CX = 132, CY = 140, X0 = 292, L = 268, TAU = Math.PI * 2, calm = matchMedia('(prefers-reduced-motion: reduce)');
  let a = .9, libre = !calm.matches, ve = false, raf = 0, antes = 0, espera = 0; const f = n => n.toFixed(1), num = n => (Math.abs(n) < .005 ? 0 : n).toFixed(2).replace('-', '\u2212').replace('.', ',');
  function dibuja() {
    const c = Math.cos(a), s = Math.sin(a), x = CX + R * c, y = CY - R * s, k = X0 + a / TAU * L; let d = ''; for (let i = 0; i <= 96; i++) { const t = i / 96 * TAU; d += `${i ? 'L' : 'M'}${f(X0 + i / 96 * L)} ${f(CY - R * Math.sin(t))}`; }
    $('fv-w').getAttribute('d') || $('fv-w').setAttribute('d', d); let e = `M${X0} ${CY}`; const n = Math.max(1, Math.ceil(a / TAU * 96)); for (let i = 1; i <= n; i++) { const t = a * i / n; e += `L${f(X0 + t / TAU * L)} ${f(CY - R * Math.sin(t))}`; } $('fv-v').setAttribute('d', e);
    $('fv-r').setAttribute('d', `M${CX} ${CY}L${f(x)} ${f(y)}`); $('fv-c').setAttribute('d', `M${CX} ${CY}H${f(x)}`); $('fv-s').setAttribute('d', `M${f(x)} ${CY}V${f(y)}`); $('fv-l').setAttribute('d', `M${f(x)} ${f(y)}H${f(k)}`);
    $('fv-a').setAttribute('d', `M${CX + 26} ${CY}A26 26 0 ${a > Math.PI ? 1 : 0} 0 ${f(CX + 26 * c)} ${f(CY - 26 * s)}`); for (const [i, p, q] of [['fv-p', x, y], ['fv-q', k, y]]) { $(i).setAttribute('cx', f(p)); $(i).setAttribute('cy', f(q)); }
    const g = Math.round(a * 180 / Math.PI); $('fv-t').textContent = g + '°'; $('fv-sen').textContent = num(s); $('fv-cos').textContent = num(c); svg.setAttribute('aria-valuenow', g); svg.setAttribute('aria-valuetext', `${g} grados, seno ${num(s)}, coseno ${num(c)}`);
  }
  const pon = v => { a = (v % TAU + TAU) % TAU; dibuja(); }, corre = t => { raf = 0; if (!ve || !libre) return; if (antes) pon(a + Math.min(50, t - antes) * .00055); antes = t; raf = requestAnimationFrame(corre); }, sigue = () => { antes = 0; if (!raf && ve && libre) raf = requestAnimationFrame(corre); };
  const toca = () => { libre = false; clearTimeout(espera); }, suelta = () => { clearTimeout(espera); if (!calm.matches) espera = setTimeout(() => { libre = true; sigue(); }, 2500); };
  const lleva = e => { const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 580, y = (e.clientY - r.top) / r.height * 280; pon(x > 262 ? Math.min(.9999, Math.max(0, (x - X0) / L)) * TAU : Math.atan2(CY - y, x - CX)); };
  svg.addEventListener('pointerdown', e => { toca(); svg.setPointerCapture(e.pointerId); lleva(e); }); svg.addEventListener('pointermove', e => { if (svg.hasPointerCapture(e.pointerId)) lleva(e); }); for (const n of ['pointerup', 'pointercancel']) svg.addEventListener(n, suelta);
  svg.addEventListener('keydown', e => { const d = {ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5}[e.key]; if (!d) return; e.preventDefault(); toca(); pon(a + d * Math.PI / 180); suelta(); });
  new IntersectionObserver(l => { ve = l[0].isIntersecting; sigue(); }).observe(svg); dibuja();
})();
