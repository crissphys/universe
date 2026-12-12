// Exámenes de desarrollo (sin claves): los corrige una IA con la solución de referencia y el puntaje impreso, sobre 20.
import s2027_1 from './2027-1.js';
import e2025_2 from './2025-2.js';
import e2025_1 from './2025-1.js';
import e2024_2 from './2024-2.js';

export const GROUP = {id: 'fc-calculo', kind: 'Exámenes finales UNI · FC', title: 'Cálculo Diferencial', short: 'Cálculo Diferencial FC'};
export const FINALS = [s2027_1, e2025_2, e2025_1, e2024_2];
// Unidades que se califican: cada parte con puntaje propio, o la pregunta entera si el examen solo da el puntaje de la pregunta.
export const units = exam => exam.questions.flatMap(q => q.pts ? [{id: 'q' + q.n, n: q.n, max: q.pts, q, parts: q.parts}] : q.parts.map(p => ({id: p.id, n: q.n, max: p.pts, q, parts: [p]})));
