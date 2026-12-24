// Figuras de Matemática (Admisión UNI 2025-1), dibujadas en SVG con los datos del cuadernillo.
import { GRAY, svg, path, thin, dash, circle, rect, dot, text, it, arrow, tip } from '../figkit.js?v=1';

const centre = (x, y, k) => rect(x, y, 48, 34) + text(x + 24, y + 23, k, { o: 19 });
const curve = Array.from({ length: 41 }, (_, i) => { const y = -90 + i * 4.5; return [170 + 84 * Math.sin(y * Math.PI / 180), 132 - y * .98].map(v => v.toFixed(1)).join(' '); });

export default {
  m11: svg(360, 236, 'Circuito de cuatro centros: la calle 1 va del centro 1 al 2, la calle 2 del 2 al 3, la calle 3 del 3 al 4 y la calle 4 del 4 al 1.',
    centre(56, 36, 1) + centre(246, 36, 2) + centre(246, 160, 3) + centre(56, 160, 4) + path('M104 53H246M270 70V160M246 177H104M80 160V70') + tip(182, 53, 0, 11) + tip(270, 121, Math.PI / 2, 11) + tip(168, 177, Math.PI, 11) + tip(80, 109, -Math.PI / 2, 11) +
    [[80, 26], [270, 26], [80, 214], [270, 214]].map(([x, y]) => text(x, y, 'centro')).join('') + text(175, 42, 'calle 1') + text(280, 119, 'calle 2', { a: 'start' }) + text(175, 198, 'calle 3') + text(90, 119, 'calle 4', { a: 'start' })),
  m27: svg(390, 240, 'Dos semiesferas apoyadas en un mismo plano. La mayor tiene diámetro AB y radio R; la menor tiene por diámetro el radio de la mayor que llega a B y su radio es r. P está sobre la menor y se une con A y con B.',
    path('M35 176A160 160 0 0 1 355 176') + path('M35 176A160 32 0 0 0 355 176') + dash('M35 176A160 32 0 0 1 355 176') + path('M195 176A80 80 0 0 1 355 176') + '<ellipse cx="275" cy="176" rx="80" ry="16" fill="none" stroke="currentColor" stroke-width="1.7"/>' + dash('M35 176H355') +
    path('M35 176L215.5 122.5L355 176') + path('M195 176L152 206.8', 'stroke-width="1.6"') + path('M275 176L302 191', 'stroke-width="1.6"') + dot(35, 176) + dot(355, 176) + dot(195, 176) + dot(275, 176) + dot(215.5, 122.5) + it(20, 182, 'A', { o: 18 }) + it(371, 182, 'B', { o: 18 }) + it(206, 113, 'P', { o: 18 }) + it(162, 192, 'R') + it(294, 172, 'r', { o: 16 }) +
    thin('M103 63q14 6 22 20M112 56q14 6 22 20M100 74q12 -12 26 -17M108 83q12 -12 26 -17M299 113q8 4 12 12M306 108q8 4 12 12M297 121q8 -7 17 -10M301 128q8 -7 17 -10')),
  m37: svg(330, 280, 'Región sombreada entre la recta vertical x = −1, la horizontal y = π/2 y la curva x = sen y, que va de (−1, −π/2) a (1, π/2) pasando por el origen.',
    `<path d="M86 43.8L86 220.2L${curve.join('L')}Z" fill="${GRAY}" stroke="none"/>` + path(`M${curve.join('L')}`) + arrow(24, 132, 306, 132, 1.6) + arrow(170, 268, 170, 12, 1.6) + dash('M86 43.8H254M86 43.8V220.2H170M254 43.8V132') + [[254, 43.8], [86, 220.2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" style="fill:#fff" stroke="currentColor" stroke-width="1.6"/>`).join('') +
    text(74, 150, '−1') + text(254, 152, 1) + it(300, 152, 'X') + it(156, 22, 'Y') + text(188, 24, 'π', { o: 15 }) + thin('M181 27h14') + text(188, 41, 2, { o: 14 }) + text(176, 225, '−', { a: 'start' }) + text(194, 217, 'π', { o: 15 }) + thin('M187 220h14') + text(194, 234, 2, { o: 14 }))
};
