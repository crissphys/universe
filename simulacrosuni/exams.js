// Lista de pruebas y calificación. La usan /simulacrosuni/sim.js y la API (functions/api), que recalcula la nota
// de cada intento guardado en una cuenta; así el puntaje del ranking no depende de lo que mande el navegador.

export const H3 = 180;

// Calificación impresa en la carátula de la 5.ª PC: [correcta, blanco, incorrecta] para matemática y ciencias y para humanidades
// (filosofía y psicología). Solo los ciclos cuya carátula se leyó; los demás se cuentan como correctas.
const PC_NEW = [[3.31, .35, 0], [1.73, .35, 0]], PC_OLD = [[5, .5, 0], [2, .5, 0]];
const PC_RULE = {'2026-2': PC_NEW, '2026-1': PC_NEW, '2025-2': PC_NEW, '2025-1': PC_OLD, '2024-2': PC_OLD, '2024-1': PC_OLD, '2023-1': PC_OLD, '2017-2': PC_OLD, '2011-2': PC_OLD};
function pcScoring(id, light = ['Filosofía', 'Psicología']) {
  const r = PC_RULE[id];
  return r && {def: r[0], sec: Object.fromEntries(light.map(c => [c, r[1]])), floor: 0};
}
export const EXAMS = [
  {
    id: 'uni-2026-2', kind: 'Examen de admisión', title: 'Admisión UNI 2026-2', short: 'UNI 2026-2', date: '',
    data: '/simulacrosuni/data/uni-2026-2/', total: 1800, goal: 'uni',
    tests: [
      {id: 'aptitud-humanidades', name: 'Aptitud Académica y Humanidades', order: '1.ª prueba', count: 100, minutes: H3, scoring: {max: 600, by: [[100, 6]]},
        stats: {src: '/admission-2026-2-exam1-summary.js', global: 'UNIVERSE_ADMISSION_2026_2'}},
      {id: 'matematica', name: 'Matemática', order: '2.ª prueba', count: 40, minutes: H3, scoring: {max: 600, by: [[40, 15]]},
        stats: {src: '/admission-2026-2-exam2-summary.js', global: 'UNIVERSE_ADMISSION_2026_2_EXAM2'}},
      {id: 'fisica-quimica', name: 'Física y Química', order: '3.ª prueba', count: 40, minutes: H3, scoring: {max: 600, by: [[40, 15]]},
        stats: {src: '/admission-2026-2-exam3-summary.js', global: 'UNIVERSE_ADMISSION_2026_2_EXAM3'}}
    ]
  },
  // 600 por prueba (reglamento R. R. 1993-2025-UNI, arts. 54 y 57): +6 y −1,20 en Aptitud; +15 y −3 en Matemática y en Física y Química.
  {
    id: 'uni-2026-1', kind: 'Examen de admisión', title: 'Admisión UNI 2026-1', short: 'UNI 2026-1', date: '',
    data: '/simulacrosuni/data/uni-2026-1/', total: 1800,
    tests: [
      {id: 'aptitud-humanidades', name: 'Aptitud Académica y Humanidades', order: '1.ª prueba', count: 100, minutes: H3, scoring: {max: 600, by: [[100, 6]]}},
      {id: 'matematica', name: 'Matemática', order: '2.ª prueba', count: 40, minutes: H3, scoring: {max: 600, by: [[40, 15]]}},
      {id: 'fisica-quimica', name: 'Física y Química', order: '3.ª prueba', count: 40, minutes: H3, scoring: {max: 600, by: [[40, 15]]}}
    ]
  },
  {
    id: 'uni-2025-2', kind: 'Examen de admisión', title: 'Admisión UNI 2025-2', short: 'UNI 2025-2', date: '',
    data: '/simulacrosuni/data/uni-2025-2/', total: 1800,
    tests: [
      {id: 'aptitud-humanidades', name: 'Aptitud Académica y Humanidades', order: '1.ª prueba', count: 100, minutes: H3, scoring: {max: 600, by: [[100, 6]]}},
      {id: 'matematica', name: 'Matemática', order: '2.ª prueba', count: 40, minutes: H3, scoring: {max: 600, by: [[40, 15]]}},
      {id: 'fisica-quimica', name: 'Física y Química', order: '3.ª prueba', count: 40, minutes: H3, scoring: {max: 600, by: [[40, 15]]}}
    ]
  },
  // Hasta 2025-1 el total era 1845 (la UNI publicó 1630,200 = 17,671): Aptitud 75 × 8 y Humanidades 25 × 5,8; Matemática 40 × 15; Física 20 × 16 y Química 20 × 9; incorrecta −1/5.
  {
    id: 'uni-2025-1', kind: 'Examen de admisión', title: 'Admisión UNI 2025-1', short: 'UNI 2025-1', date: '',
    data: '/simulacrosuni/data/uni-2025-1/', total: 1845,
    tests: [
      {id: 'aptitud-humanidades', name: 'Aptitud Académica y Humanidades', order: '1.ª prueba', count: 100, minutes: H3, scoring: {max: 745, by: [[75, 8], [100, 5.8]]}},
      {id: 'matematica', name: 'Matemática', order: '2.ª prueba', count: 40, minutes: H3, scoring: {max: 600, by: [[40, 15]]}},
      {id: 'fisica-quimica', name: 'Física y Química', order: '3.ª prueba', count: 40, minutes: H3, scoring: {max: 500, by: [[20, 16], [40, 9]]}}
    ]
  },
  {
    id: 'uni-2024-2', kind: 'Examen de admisión', title: 'Admisión UNI 2024-2', short: 'UNI 2024-2', date: '',
    data: '/simulacrosuni/data/uni-2024-2/', total: 1845,
    tests: [
      {id: 'aptitud-humanidades', name: 'Aptitud Académica y Humanidades', order: '1.ª prueba', count: 100, minutes: H3, scoring: {max: 745, by: [[75, 8], [100, 5.8]]}},
      {id: 'matematica', name: 'Matemática', order: '2.ª prueba', count: 40, minutes: H3, scoring: {max: 600, by: [[40, 15]]}},
      {id: 'fisica-quimica', name: 'Física y Química', order: '3.ª prueba', count: 40, minutes: H3, scoring: {max: 500, by: [[20, 16], [40, 9]]}}
    ]
  },
  {
    id: 'uni-2026-2-s1', kind: 'Simulacro UNI', tag: 'UNI · presencial', title: '1.er simulacro UNI 2026-2', short: '1.er simulacro 2026-2', date: '',
    data: '/simulacrosuni/data/uni-2026-2-s1/',
    tests: [{id: 'simulacro', name: '1.er simulacro presencial de admisión 2026-2', order: 'Prueba única', count: 60, minutes: H3}]
  },
  {
    id: 'uni-2026-2-s2', kind: 'Simulacro UNI', tag: 'UNI · presencial', title: '2.º simulacro UNI 2026-2', short: '2.º simulacro 2026-2', date: '',
    data: '/simulacrosuni/data/uni-2026-2-s2/',
    tests: [{id: 'simulacro', name: '2.º simulacro presencial de admisión 2026-2', order: 'Prueba única', count: 60, minutes: H3}]
  },
  {
    id: 'ien-2027', kind: 'Simulacro', tag: 'IEN · 18 oct. 2026', title: 'Simulacro IEN 2027', short: 'IEN 2027', date: '18 oct. 2026',
    data: '/simulacrosuni/data/ien-2027/',
    tests: [{id: 'simulacro', name: 'Simulacro IEN · Admisión 2027', order: 'Prueba única', count: 60, minutes: H3,
      scoring: {max: 600, by: [[20, 7.5], [28, 6.25], [60, 12.5]]}, goal: '2026-1', rank: 'sim-2027'}]
  },
  {
    id: 'cepreuni-2026-2', kind: 'Simulacro', tag: 'CEPRE-UNI', title: 'Simulacro CEPRE-UNI 2026-2', short: 'CEPRE-UNI 2026-2', date: '',
    data: '/simulacrosuni/data/cepreuni-2026-2/',
    tests: [{id: 'simulacro', name: 'Simulacro CEPRE-UNI 2026-2', order: 'Prueba única', count: 60, minutes: H3}]
  },
  // Ingreso Escolar Nacional: examen real de cada año, en el orden del cuadernillo. Sin puntaje: de la Prueba 1 no hay
  // carátula con su calificación (solo de la Prueba 2), así que se cuentan correctas.
  {
    id: 'ien', kind: 'Examen de admisión', title: 'Ingreso Escolar Nacional', short: 'IEN', byYear: true,
    data: '/simulacrosuni/data/ien/',
    tests: ['2026-1', '2025-1', '2024-1'].map(id => ({id, name: `IEN ${id}`, order: id, count: 60, minutes: H3}))
  },
  // Primera PC del Intensivo 2027-1: mismos problemas en dos órdenes, con avance y clave por tipo.
  {
    id: 'intensivo-2027-1', kind: 'CEPRE-UNI', tag: 'CEPRE-UNI · Intensivo', title: 'Intensivo CEPREUNI 2027-1', short: 'Intensivo 2027-1', date: '20 dic. 2026',
    data: '/simulacrosuni/data/intensivo-2027-1/',
    tests: ['P', 'Q'].map(type => ({
      id: `pc1-${type.toLowerCase()}`, name: `1.ª práctica calificada · Tipo ${type}`, order: '20 dic. 2026', type,
      count: 52, minutes: H3,
      scoring: {def: PC_NEW[0], sec: Object.fromEntries(['Razonamiento matemático', 'Razonamiento verbal', 'Lenguaje', 'Economía', 'Historia'].map(c => [c, PC_NEW[1]])), floor: 0}
    }))
  },
  {
    // Las dos PC de 2026-1 traen su calificación; el parcial y el final solo cuentan correctas.
    id: 'intensivo-2026-1', kind: 'CEPRE-UNI', tag: 'CEPRE-UNI · Intensivo', title: 'Intensivo CEPREUNI 2026-1', short: 'Intensivo 2026-1', date: '',
    data: '/simulacrosuni/data/intensivo-2026-1/',
    tests: [
      {id: 'pc1', name: '1.ª práctica calificada', order: '21 dic. 2025', count: 52, minutes: H3, scoring: pcScoring('2026-1', ['Razonamiento matemático', 'Razonamiento verbal', 'Lenguaje'])},
      {id: 'par', name: 'Examen parcial', order: 'Ciclo intensivo', count: 60, minutes: H3},
      {id: 'pc2', name: '2.ª práctica calificada', order: '25 ene. 2026', count: 52, minutes: H3, scoring: pcScoring('2026-1', ['Razonamiento matemático', 'Historia', 'Economía'])},
      {id: 'fin', name: 'Examen final', order: 'Ciclo intensivo', count: 60, minutes: H3}
    ]
  },
  // 5.ª práctica calificada: una prueba por ciclo, con las preguntas de ese ciclo en el orden del cuadernillo.
  {
    id: 'pc5', kind: 'CEPRE-UNI', title: '5.ª práctica calificada', short: 'CEPRE-UNI', byYear: true,
    data: '/simulacrosuni/data/pc5/',
    tests: [
      ['2026-2', 52], ['2026-1', 52], ['2025-2', 52], ['2025-1', 52], ['2024-2', 52], ['2024-1', 52], ['2023-2', 52], ['2023-1', 52],
      ['2022-2', 35], ['2022-1', 35], ['2020-2', 52], ['2020-1', 52], ['2019-2', 52], ['2019-1', 52], ['2018-2', 45], ['2018-1', 45],
      ['2017-2', 52], ['2017-1', 52], ['2016-2', 52], ['2016-1', 45], ['2015-2', 45], ['2015-1', 52], ['2014-2', 52], ['2014-1', 44],
      ['2013-2', 52], ['2012-2', 52], ['2012-1', 52], ['2011-2', 52], ['2011-1', 52], ['2010-2', 51], ['2010-1', 35], ['2009-2', 35],
      ['2009-1', 36], ['2008-2', 42], ['2008-1', 42], ['2007-2', 42], ['2007-1', 42], ['2006-2', 42], ['2006-1', 42]
    ].map(([id, count]) => ({id, name: `5.ª PC ${id}`, order: id, count, minutes: H3, scoring: pcScoring(id), goal: PC_RULE[id] && `cepre:${id}`}))
  },
  // 6.ª práctica calificada: igual que la 5.ª. Con puntaje solo los ciclos cuya regla se conoce por su carátula y que tenían estos
  // ocho cursos con la escala nueva; el resto cuenta correctas.
  {
    id: 'pc6', kind: 'CEPRE-UNI', title: '6.ª práctica calificada', short: 'CEPRE-UNI', byYear: true,
    data: '/simulacrosuni/data/pc6/',
    tests: [
      ['2026-2', 52], ['2026-1', 52], ['2025-2', 52], ['2025-1', 52], ['2024-2', 52], ['2024-1', 45], ['2023-2', 52], ['2023-1', 52],
      ['2022-2', 35], ['2022-1', 35], ['2021-2', 34], ['2020-2', 50], ['2019-2', 49], ['2019-1', 52], ['2018-2', 45], ['2018-1', 52],
      ['2017-2', 50], ['2017-1', 52], ['2016-2', 50], ['2016-1', 50], ['2015-2', 52], ['2015-1', 52], ['2014-2', 52], ['2014-1', 43],
      ['2013-2', 45], ['2007-1', 42]
    ].map(([id, count]) => {
      const scoring = PC_RULE[id] === PC_NEW ? pcScoring(id, ['Lenguaje', 'Inglés']) : undefined;
      return {id, name: `6.ª PC ${id}`, order: id, count, minutes: H3, scoring, goal: scoring && `cepre:${id}`};
    })
  }
];

// ─── Buscador ───
// Se busca por inicio de palabra (" " + palabra; "ien" no debe dar "razonamiento"). Texto de cada prueba (en /simulacrosuni y en el buscador del inicio), con las formas en que se suele escribir.
const ALIAS = [
  [/CEPRE/, 'cepreuni'], [/^1\.ª pr|^1\.er/, '1pc pc1 1ra 1er primera primer pc'], [/^2\.ª pr|^2\.º/, '2pc pc2 2da 2do segunda segundo pc'],
  [/^5\.ª PC/, '5pc pc5 5ta quinta pc'], [/^6\.ª PC/, '6pc pc6 6ta sexta pc'], [/^IEN/, 'examen'], [/^Aptitud/, 'razonamiento matematico verbal']
];
export const searchText = (e, t) => {
  const s = [e.kind, e.title, e.short, e.tag, t.name, t.order].filter(Boolean).join(' ');
  return ` simulacro ${s} ${ALIAS.filter(([re]) => re.test(t.name) || re.test(s)).map(a => a[1]).join(' ')}`;
};
export const deskText = (g, x) => ` simulacro ${g.kind} ${g.title} ${x.title} ${x.course} ${x.date} final desarrollo`;
export const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// ─── Calificación ───
// Las preguntas anuladas (`void`) no suman ni restan y no cuentan en el total.
// Puntos [correcta, blanco, incorrecta] de cada pregunta: por número (`by`: [última, correcta, blanco?, incorrecta?]) o por curso
// (`sec`: curso → [correcta, blanco, incorrecta], `def` para el resto). Sin blanco ni incorrecta: blanco 0 e incorrecta −1/5.
export const worth = (t, i, d) => {
  const S = t.scoring;
  if (!S) return null;
  const [c, b = 0, w = -c / 5] = S.by ? S.by.find(([last]) => i < last).slice(1) : S.sec[d.sectionOf(i)[0]] || S.def;
  return {c, b, w};
};
export const round2 = v => Math.round(v * 100) / 100;
export function grade(d, t, r) {
  const rows = new Map();
  let right = 0, wrong = 0, blank = 0, voided = 0, raw = 0, top = 0;
  d.questions.forEach((q, i) => {
    const s = d.sectionOf(i);
    if (!rows.has(s[0])) rows.set(s[0], {name: s[0], right: 0, wrong: 0, blank: 0, n: 0, score: 0});
    if (q.void) { voided++; return; }
    const row = rows.get(s[0]), a = r.answers[i], v = worth(t, i, d) || {c: 1, b: 0, w: 0};
    row.n++; top += v.c;
    const p = !a ? v.b : a === d.answers[i] ? v.c : v.w;
    if (!a) { blank++; row.blank++; } else if (a === d.answers[i]) { right++; row.right++; } else { wrong++; row.wrong++; }
    row.score += p; raw += p;
  });
  // UNI, Art. 83 del reglamento: un puntaje menor que 1 se califica con 1 (`floor`).
  return {right, wrong, blank, voided, valid: d.questions.length - voided, max: t.scoring?.max ?? round2(top),
    score: t.scoring ? Math.max(t.scoring.floor ?? 1, round2(raw)) : right,
    rows: [...rows.values()].filter(x => x.n).map(x => ({...x, score: round2(x.score)}))};
}
// Nota sobre 20 con tres decimales truncados, como la publica la UNI.
export const nota = (score, max) => Math.floor(score / max * 20 * 1000 + 1e-6) / 1000;
