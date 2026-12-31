export const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const FAC = {FAUA: 'Arquitectura, Urbanismo y Artes', FC: 'Ciencias', FIA: 'Ingeniería Ambiental', FIC: 'Ingeniería Civil', FIEECS: 'Ingeniería Económica, Estadística y Ciencias Sociales', FIEE: 'Ingeniería Eléctrica y Electrónica', FIGMM: 'Ingeniería Geológica, Minera y Metalúrgica', FIIS: 'Ingeniería Industrial y de Sistemas', FIM: 'Ingeniería Mecánica', FIP: 'Ingeniería de Petróleo, Gas Natural y Petroquímica', FIQT: 'Ingeniería Química y Textil'};

export const CORTO = {FAUA: 'Arquitectura', FC: 'Ciencias', FIA: 'Ambiental', FIC: 'Civil', FIEECS: 'Económica', FIEE: 'Eléctrica', FIGMM: 'Minas', FIIS: 'Industrial', FIM: 'Mecánica', FIP: 'Petróleo', FIQT: 'Química y Textil'};
// La malla como figura: diez columnas, un cuadro por curso. hechos: los aprobados
export const figura = (m, hechos = []) => `<span class="m-f${hechos.length ? ' con' : ''}" aria-hidden="true">${m.c.map((l, i) => `<i style="--i:${i}">${l.map(n => hechos.includes(n) ? '<b class="ok"></b>' : '<b></b>').join('')}</i>`).join('')}</span>`;
// La carrera de quien dijo «Soy estudiante UNI»: {car: 'N1', cic: 3}
export const MIA = 'universe_uni';
export const ciclo = (m, hechos) => Math.min(10, 1 + m.c.findIndex((l, i) => i === 9 || !l.every(n => hechos.includes(n))));
