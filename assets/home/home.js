/* UNIverse · Inicio v4: idioma, cuenta, titular, buscador y módulos en vivo de cada pilar. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- textos: es (Latinoamérica), en, de, pt; los demás idiomas salen del español con assets/theme/theme.js ---------- */
  var LANGS = ['es', 'en', 'de', 'pt', 'fr', 'it', 'ja', 'zh', 'zh-TW'];
  var ROT = {
    es: ['INGRESA A', 'DOMINA', 'CONQUISTA', 'VIVE'],
    en: ['GET INTO', 'MASTER', 'CONQUER', 'LIVE'],
    de: ['SCHAFF DIE', 'MEISTERE DIE', 'EROBERE DIE', 'ERLEBE DIE'],
    pt: ['ENTRE NA', 'DOMINE A', 'CONQUISTE A', 'VIVA A'],
    fr: ['INTÈGRE', 'MAÎTRISE', 'CONQUIERS', 'VIS'],
    it: ['ENTRA', 'PUNTA', 'ARRIVA', 'PREPARATI'],
    ja: ['合格しよう', '極めよう', '挑戦しよう', '楽しもう'],
    zh: ['考入', '征服', '挑战', '体验'],
    'zh-TW': ['考入', '征服', '挑戰', '體驗']
  };
  var EXAMPLES = {
    es: ['Álgebra Lumbreras', 'tu código CEPREUNI', 'Examen UNI 2026-2', 'Primeros Resúmenes', 'Física Cuzcano'],
    en: ['Álgebra Lumbreras', 'your CEPREUNI code', 'UNI exam 2026-2', 'Primeros Resúmenes', 'Física Cuzcano'],
    de: ['Álgebra Lumbreras', 'deinen CEPREUNI-Code', 'UNI-Prüfung 2026-2', 'Primeros Resúmenes', 'Física Cuzcano'],
    pt: ['Álgebra Lumbreras', 'seu código CEPREUNI', 'Prova UNI 2026-2', 'Primeros Resúmenes', 'Física Cuzcano'],
    fr: ['Álgebra Lumbreras', 'ton code CEPREUNI', 'Examen UNI 2026-2', 'Primeros Resúmenes', 'Física Cuzcano'],
    it: ['Álgebra Lumbreras', 'il tuo codice CEPREUNI', 'Esame UNI 2026-2', 'Primeros Resúmenes', 'Física Cuzcano'],
    ja: ['Álgebra Lumbreras', 'CEPREUNI コード', 'UNI 試験 2026-2', 'Primeros Resúmenes', 'Física Cuzcano'],
    zh: ['Álgebra Lumbreras', '你的 CEPREUNI 代码', 'UNI 考试 2026-2', 'Primeros Resúmenes', 'Física Cuzcano'],
    'zh-TW': ['Álgebra Lumbreras', '你的 CEPREUNI 代碼', 'UNI 考試 2026-2', 'Primeros Resúmenes', 'Física Cuzcano']
  };
  var T = {
    'skip': ['Saltar al contenido', 'Skip to content', 'Zum Inhalt springen', 'Pular para o conteúdo'],
    'nav.label': ['Principal', 'Main', 'Hauptnavigation', 'Principal'],
    'theme.label': ['Cambiar tema claro u oscuro', 'Toggle light or dark theme', 'Hell- oder Dunkelmodus', 'Alternar tema claro ou escuro'],
    'lang.label': ['Idioma: {x}', 'Language: {x}', 'Sprache: {x}', 'Idioma: {x}'],
    'hero.fixed': ['LA UNI', 'UNI', 'UNI', 'UNI'],
    'hero.aria': ['Ingresa a la UNI', 'Get into UNI', 'Schaff die UNI', 'Entre na UNI'],
    'hero.sub': ['Grupo preuniversitario gratuito para ingresar a la UNI', 'Free pre-university study group to get into UNI', 'Kostenlose Lerngruppe für die Aufnahme an der UNI', 'Grupo pré-universitário gratuito para entrar na UNI'],
    'search.label': ['Buscar en UNIverse', 'Search UNIverse', 'In UNIverse suchen', 'Buscar no UNIverse'],
    'search.pre': ['Busca', 'Search', 'Suche', 'Busque'],
    'search.go': ['Buscar', 'Search', 'Suchen', 'Buscar'],
    'search.results': ['Resultados', 'Results', 'Ergebnisse', 'Resultados'],
    'cepre.line': ['Tu ciclo, tu puesto y tus fechas.', 'Your cycle, your rank, your dates.', 'Dein Zyklus, dein Rang, deine Termine.', 'Seu ciclo, sua posição e suas datas.'],
    'cepre.rank': ['Ranking 2027-1', 'Ranking 2027-1', 'Rangliste 2027-1', 'Ranking 2027-1'],
    'cepre.rank.s': ['Pre, Juliaca y Básico por código o nombre', 'Pre, Juliaca and Basic by code or name', 'Pre, Juliaca und Basis nach Code oder Name', 'Pre, Juliaca e Básico por código ou nome'],
    'cepre.cycle': ['Ciclo 2027-1', '2027-1 cycle', 'Zyklus 2027-1', 'Ciclo 2027-1'],
    'cepre.cycle.s': ['Horarios, semanas y calendario', 'Timetables, weeks and calendar', 'Stundenpläne, Wochen und Kalender', 'Horários, semanas e calendário'],
    'cepre.exams': ['Exámenes CEPREUNI', 'CEPREUNI exams', 'CEPREUNI-Prüfungen', 'Provas CEPREUNI'],
    'cepre.exams.s': ['Prácticas, parciales y finales', 'Quizzes, midterms and finals', 'Übungs-, Zwischen- und Abschlussprüfungen', 'Práticas, parciais e finais'],
    'cepre.calc': ['Calculadora', 'Calculator', 'Rechner', 'Calculadora'],
    'cepre.calc.s': ['Tu ponderado y tu carrera', 'Your weighted score and major', 'Dein gewichteter Schnitt und Studiengang', 'Sua média ponderada e seu curso'],
    'cepre.adm': ['Admisión UNI', 'UNI admission', 'UNI-Zulassung', 'Admissão UNI'],
    'cepre.adm.s': ['Resultados, ingresantes y puntajes', 'Results, admitted students and scores', 'Ergebnisse, Zugelassene und Punkte', 'Resultados, aprovados e notas'],
    'cd.d': ['días', 'days', 'Tage', 'dias'],
    'cd.h': ['horas', 'hours', 'Stunden', 'horas'],
    'cd.m': ['min', 'min', 'Min.', 'min'],
    'ad': ['Publicidad', 'Advertisement', 'Anzeige', 'Publicidade'],
    'cepre.go': ['Ver el ciclo 2027-1', 'See the 2027-1 cycle', 'Zyklus 2027-1 ansehen', 'Ver o ciclo 2027-1'],
    'cd.done': ['Ya se rindió', 'Already taken', 'Bereits geschrieben', 'Já foi realizada'],
    'rk.label': ['Tu código o apellidos', 'Your code or surname', 'Dein Code oder Nachname', 'Seu código ou sobrenome'],
    'rk.go': ['Ver mi puesto', 'See my rank', 'Meinen Rang ansehen', 'Ver minha posição'],
    'rk.all': ['Ver todo el ranking', 'See the full ranking', 'Ganze Rangliste ansehen', 'Ver o ranking completo'],
    'cut.t': ['¿Te alcanza para tu carrera?', 'Is your score enough for your major?', 'Reicht es für deinen Studiengang?', 'Sua nota dá para o seu curso?'],
    'cut.c': ['Carrera', 'Major', 'Studiengang', 'Curso'],
    'cut.v': ['Tu ponderado', 'Your weighted score', 'Dein gewichteter Schnitt', 'Sua média ponderada'],
    'cut.lo': ['Último ingresante: {x}', 'Lowest admitted: {x}', 'Letzter Zugelassener: {x}', 'Último aprovado: {x}'],
    'cut.hi': ['Primero: {x}', 'Highest: {x}', 'Erster: {x}', 'Primeiro: {x}'],
    'cut.up': ['Con {v} habrías ingresado por CEPREUNI Lima en el {y}.', 'With {v} you would have been admitted through CEPREUNI Lima in {y}.', 'Mit {v} wärst du {y} über CEPREUNI Lima zugelassen worden.', 'Com {v} você teria entrado pelo CEPREUNI Lima em {y}.'],
    'cut.dn': ['En el {y} te habrían faltado {d} puntos para ingresar por CEPREUNI Lima.', 'In {y} you would have been {d} points short of admission through CEPREUNI Lima.', '{y} hätten dir {d} Punkte für die Zulassung über CEPREUNI Lima gefehlt.', 'Em {y} faltariam {d} pontos para entrar pelo CEPREUNI Lima.'],
    'cut.go': ['Calcular mi ponderado', 'Calculate my score', 'Meinen Schnitt berechnen', 'Calcular minha média'],
    'prac.name': ['Práctica', 'Practice', 'Üben', 'Prática'],
    'prac.line': ['Una pregunta real de admisión. Responde y mira cómo sale.', 'A real admission question. Answer it and see how it is solved.', 'Eine echte Aufnahmefrage. Antworte und sieh den Lösungsweg.', 'Uma questão real de admissão. Responda e veja a resolução.'],
    'qz.next': ['Otra pregunta', 'Another question', 'Nächste Frage', 'Outra questão'],
    'qz.ok': ['Correcto.', 'Correct.', 'Richtig.', 'Correto.'],
    'qz.no': ['Era la {x}.', 'It was {x}.', 'Richtig war {x}.', 'Era a {x}.'],
    'sim.s': ['El examen completo, con tiempo y clave', 'The full exam, timed and with answer key', 'Die ganze Prüfung, mit Zeit und Lösungen', 'A prova completa, com tempo e gabarito'],
    'lib.courses': ['Cursos', 'Courses', 'Fächer', 'Matérias'],
    'study.pick': ['Semana del ciclo', 'Week of the cycle', 'Woche des Zyklus', 'Semana do ciclo'],
    'c.rm': ['R. Matemático', 'Math reasoning', 'Math. Denken', 'R. Matemático'], 'c.his': ['Historia', 'History', 'Geschichte', 'História'], 'c.lit': ['Literatura', 'Literature', 'Literatur', 'Literatura'], 'c.len': ['Lenguaje', 'Language', 'Sprache', 'Linguagem'],
    'cd.today': ['hoy, 9:00', 'today, 9:00', 'heute, 9:00', 'hoje, 9:00'],
    'lib.name': ['Biblioteca', 'Library', 'Bibliothek', 'Biblioteca'],
    'lib.line': ['Elige un curso y mira qué editoriales lo tienen.', 'Pick a course and see which publishers cover it.', 'Wähle ein Fach und sieh, welche Verlage es haben.', 'Escolha uma matéria e veja quais editoras a têm.'],
    'lib.count': ['{n} libros', '{n} books', '{n} Bücher', '{n} livros'],
    'lib.shelf': ['Libros del curso', 'Books for this course', 'Bücher zu diesem Fach', 'Livros da matéria'],
    'lib.y.s1': ['1.er simulacro', '1st mock', '1. Probeprüfung', '1.º simulado'],
    'lib.y.s2': ['2.º simulacro', '2nd mock', '2. Probeprüfung', '2.º simulado'],
    'lib.all': ['Todas las editoriales', 'All publishers', 'Alle Verlage', 'Todas as editoras'],
    'lib.all.s': ['Lumbreras, Pamer, Cuzcano, Rodo y más', 'Lumbreras, Pamer, Cuzcano, Rodo and more', 'Lumbreras, Pamer, Cuzcano, Rodo und mehr', 'Lumbreras, Pamer, Cuzcano, Rodo e mais'],
    'lib.sum': ['Resúmenes', 'Summaries', 'Zusammenfassungen', 'Resumos'],
    'lib.sum.s': ['Apuntes, formularios y mapas por tema', 'Notes, formula sheets and maps by topic', 'Notizen, Formelsammlungen und Mindmaps', 'Apontamentos, formulários e mapas por tema'],
    'lib.uniexams': ['Exámenes UNI e IEN', 'UNI and IEN exams', 'UNI- und IEN-Prüfungen', 'Provas UNI e IEN'],
    'lib.uniexams.s': ['Exámenes y solucionarios desde 1980', 'Past exams and solutions since 1980', 'Prüfungen und Lösungen seit 1980', 'Provas e resoluções desde 1980'],
    'lib.exams': ['Simulacros UNI', 'UNI mock exams', 'UNI-Probeprüfungen', 'Simulados UNI'],
    'lib.exams.s': ['Admisión 2026-2 y simulacros, con tiempo y clave', '2026-2 admission exam and mocks, timed with answer key', 'Aufnahmeprüfung 2026-2 und Probeprüfungen, mit Zeit und Lösungen', 'Admissão 2026-2 e simulados, com tempo e gabarito'],
    'lib.uni': ['Editorial Universe', 'Universe editions', 'Universe-Verlag', 'Editora Universe'],
    'lib.uni.s': ['Primeros Resúmenes y solucionarios', 'Primeros Resúmenes and solution books', 'Primeros Resúmenes und Lösungsbücher', 'Primeros Resúmenes e resoluções'],
    'lib.lum.s': ['Libros rojos, azules y temas selectos', 'Red and blue books, selected topics', 'Rote und blaue Bücher, ausgewählte Themen', 'Livros vermelhos, azuis e temas seletos'],
    'lib.univ': ['Libros universitarios', 'University books', 'Universitätsbücher', 'Livros universitários'],
    'lib.univ.s': ['Para después del ingreso', 'For after admission', 'Für die Zeit nach der Zulassung', 'Para depois da aprovação'],
    'study.name': ['Estudio', 'Study', 'Lernen', 'Estudo'],
    'study.line': ['Desliza por el ciclo Pre y mira qué toca cada semana.', 'Slide through the Pre cycle and see each week’s topics.', 'Schiebe durch den Pre-Zyklus und sieh die Themen jeder Woche.', 'Deslize pelo ciclo Pre e veja os temas de cada semana.'],
    'study.week': ['Ver la semana completa', 'See the full week', 'Ganze Woche ansehen', 'Ver a semana completa'],
    'study.wk': ['Semana {n}', 'Week {n}', 'Woche {n}', 'Semana {n}'],
    'study.plan': ['Planificador', 'Planner', 'Planer', 'Planejador'],
    'study.plan.s': ['CEPREUNI, admisión o tu academia', 'CEPREUNI, admission or your academy', 'CEPREUNI, Zulassung oder deine Akademie', 'CEPREUNI, admissão ou sua academia'],
    'plan.next': ['Siguiente: {c}, {d} {h}', 'Next: {c}, {d} {h}', 'Als Nächstes: {c}, {d} {h}', 'Próximo: {c}, {d} {h}'],
    'plan.now': ['Ahora: {c}, hasta las {h}', 'Now: {c}, until {h}', 'Jetzt: {c}, bis {h}', 'Agora: {c}, até {h}'],
    'plan.late': ['{n} pendientes', '{n} pending', '{n} offen', '{n} pendentes'],
    'plan.today': ['hoy', 'today', 'heute', 'hoje'], 'plan.tom': ['mañana', 'tomorrow', 'morgen', 'amanhã'],
    'study.syl': ['Temario', 'Syllabus', 'Themenplan', 'Temário'],
    'study.syl.s': ['Temas de admisión y CEPREUNI', 'Admission and CEPREUNI topics', 'Themen für Zulassung und CEPREUNI', 'Temas de admissão e CEPREUNI'],
    'reto.name': ['Retos', 'Challenges', 'Duelle', 'Desafios'], 'reto.s': ['Reta a tus amigos', 'Challenge your friends', 'Fordere Freunde heraus', 'Desafie seus amigos'], 'reto.l': ['Reta a tus amigos con preguntas de examen', 'Challenge friends with exam questions', 'Fordere Freunde mit Prüfungsfragen heraus', 'Desafie amigos com questões de prova'],
    'pd.name': ['Diaria', 'Daily', 'Täglich', 'Diária'], 'pd.s': ['10 preguntas al día', '10 questions a day', '10 Fragen am Tag', '10 questões por dia'], 'pd.l': ['Práctica diaria', 'Daily practice', 'Tägliche Übung', 'Prática diária'],
    'fv.line': ['Cada fórmula con su dibujo y su demostración', 'Every formula with its drawing and proof', 'Jede Formel mit Zeichnung und Beweis', 'Cada fórmula com seu desenho e sua demonstração'],
    'fv.go': ['Explorar fórmulas', 'Explore formulas', 'Formeln entdecken', 'Explorar fórmulas'],
    'fv.g': ['Ángulo del círculo trigonométrico', 'Unit circle angle', 'Winkel am Einheitskreis', 'Ângulo do círculo trigonométrico'],
    'games.line': ['Contra el bot, un amigo o un rival por internet.', 'Against the bot, a friend or an online rival.', 'Gegen den Bot, Freunde oder online.', 'Contra o bot, um amigo ou um rival online.'],
    'games.all': ['Todos los juegos', 'All games', 'Alle Spiele', 'Todos os jogos'],
    'study.form': ['Fórmulas', 'Formulas', 'Formeln', 'Fórmulas'],
    'study.form.s': ['Matemática, Física y Química con demostración', 'Math, Physics and Chemistry with proofs', 'Mathe, Physik und Chemie mit Beweisen', 'Matemática, Física e Química com demonstração'],
    'study.mallas': ['Mallas UNI', 'UNI curricula', 'UNI-Studienpläne', 'Currículos UNI'],
    'study.mallas.s': ['Los cursos de cada carrera, por ciclo', 'Every degree’s courses, by term', 'Kurse jedes Studiengangs, nach Semester', 'Disciplinas de cada curso, por ciclo'],
    'study.uni': ['Mi ciclo en la UNI', 'My UNI term', 'Mein UNI-Semester', 'Meu ciclo na UNI'],
    'study.uni.s': ['Tus clases y tu estudio en una semana', 'Classes and study in one week', 'Kurse und Lernen in einer Woche', 'Aulas e estudo em uma semana'],
    'study.games': ['Juegos', 'Games', 'Spiele', 'Jogos'],
    'study.games.s': ['Ajedrez con bot, 2048 y nueve más', 'Chess vs. a bot, 2048 and nine more', 'Schach gegen Bot, 2048 und neun weitere', 'Xadrez com bot, 2048 e mais nove'],
    'r.form': ['Buscar “{x}” en fórmulas', 'Search “{x}” in formulas', '„{x}“ in Formeln suchen', 'Buscar “{x}” em fórmulas'],
    'study.room': ['Guía de aulas', 'Classroom guide', 'Raumführer', 'Guia de salas'],
    'study.room.s': ['Docentes, salones y horarios', 'Teachers, rooms and timetables', 'Lehrkräfte, Räume und Zeiten', 'Professores, salas e horários'],
    'study.info': ['Información CEPREUNI', 'CEPREUNI information', 'CEPREUNI-Infos', 'Informações CEPREUNI'],
    'study.info.s': ['Normas, estrategia y consejos', 'Rules, strategy and tips', 'Regeln, Strategie und Tipps', 'Normas, estratégia e dicas'],
    'c.alg': ['Álgebra', 'Algebra', 'Algebra', 'Álgebra'], 'c.ari': ['Aritmética', 'Arithmetic', 'Arithmetik', 'Aritmética'],
    'c.geo': ['Geometría', 'Geometry', 'Geometrie', 'Geometria'], 'c.tri': ['Trigonometría', 'Trigonometry', 'Trigonometrie', 'Trigonometria'],
    'c.fis': ['Física', 'Physics', 'Physik', 'Física'], 'c.qui': ['Química', 'Chemistry', 'Chemie', 'Química'],
    'foot.about': ['Comunidad educativa independiente.<br>Curiosidad, conocimiento y propósito.', 'An independent learning community.<br>Curiosity, knowledge and purpose.', 'Eine unabhängige Lerngemeinschaft.<br>Neugier, Wissen und Sinn.', 'Comunidade educativa independente.<br>Curiosidade, conhecimento e propósito.'],
    'foot.report': ['Reportar un error', 'Report an error', 'Fehler melden', 'Reportar um erro'],
    'foot.plat': ['Plataforma', 'Platform', 'Plattform', 'Plataforma'],
    'foot.legal': ['© 2026 UNIverseToStudy · Aprende. Practica. Avanza.', '© 2026 UNIverseToStudy · Learn. Practice. Move forward.', '© 2026 UNIverseToStudy · Lernen. Üben. Vorankommen.', '© 2026 UNIverseToStudy · Aprenda. Pratique. Avance.'],
    'acct.in': ['Ingresar', 'Sign in', 'Anmelden', 'Entrar'],
    'acct.open': ['Mi cuenta: {x}', 'My account: {x}', 'Mein Konto: {x}', 'Minha conta: {x}'],
    'acct.signin': ['Ingresar con Google', 'Sign in with Google', 'Mit Google anmelden', 'Entrar com Google'],
    'ev.p': ['{n}.ª práctica', 'Quiz {n}', '{n}. Übungsprüfung', '{n}.ª prática'],
    'ev.x': ['{n}.º parcial', 'Midterm {n}', '{n}. Zwischenprüfung', '{n}.ª parcial'],
    'ev.f': ['Examen final', 'Final exam', 'Abschlussprüfung', 'Prova final'],
    'r.popular': ['Lo más visitado', 'Most visited', 'Am häufigsten besucht', 'Mais visitados'],
    'r.pages': ['Páginas', 'Pages', 'Seiten', 'Páginas'],
    'r.books': ['Libros', 'Books', 'Bücher', 'Livros'],
    'r.exams': ['Exámenes CEPREUNI', 'CEPREUNI exams', 'CEPREUNI-Prüfungen', 'Exames CEPREUNI'],
    'r.sims': ['Simulacros', 'Mock exams', 'Probeprüfungen', 'Simulados'],
    'r.rank': ['Ranking CEPREUNI', 'CEPREUNI ranking', 'CEPREUNI-Rangliste', 'Ranking CEPREUNI'],
    'r.code': ['Ver el puesto de {x}', 'See the rank of {x}', 'Rang von {x} ansehen', 'Ver a posição de {x}'],
    'r.name': ['Buscar «{x}» en el ranking', 'Find “{x}” in the ranking', '„{x}“ in der Rangliste suchen', 'Buscar “{x}” no ranking'],
    'r.none': ['Sin resultados para «{x}».', 'No results for “{x}”.', 'Keine Ergebnisse für „{x}“.', 'Sem resultados para “{x}”.'],
    'r.loading': ['Cargando libros…', 'Loading books…', 'Bücher werden geladen…', 'Carregando livros…']
  };
  var LOCALE = { es: 'es-PE', en: 'en-US', de: 'de-DE', pt: 'pt-BR', fr: 'fr-FR', it: 'it-IT', ja: 'ja-JP', zh: 'zh-CN', 'zh-TW': 'zh-TW' };
  var NAMES = { es: 'Español (Latinoamérica)', en: 'English', de: 'Deutsch', pt: 'Português', fr: 'Français', it: 'Italiano', ja: '日本語', zh: '简体中文', 'zh-TW': '繁體中文' };
  var lang = LANGS.indexOf(root.dataset.lang) >= 0 ? root.dataset.lang : 'es';
  function t(key, vars) {
    var row = T[key]; var s = row ? row[LANGS.indexOf(lang)] || row[0] : key;
    if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }

  /* ---------- banderas como código de colores (sin imágenes) ---------- */
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var ES_TZ = { 'America/Lima': 'PE', 'America/Bogota': 'CO', 'America/Guayaquil': 'EC', 'America/Caracas': 'VE', 'America/Santiago': 'CL', 'America/La_Paz': 'BO', 'America/Asuncion': 'PY', 'Europe/Madrid': 'ES', 'America/Mexico_City': 'MX', 'America/Monterrey': 'MX', 'America/Merida': 'MX', 'America/Cancun': 'MX', 'America/Chihuahua': 'MX', 'America/Tijuana': 'MX', 'America/Hermosillo': 'MX', 'America/Mazatlan': 'MX' };
  var region = { es: ES_TZ[tz] || (/^America\/Argentina/.test(tz) ? 'AR' : 'PE'), en: 'US', de: 'DE', pt: tz === 'Europe/Lisbon' ? 'PT' : 'BR', fr: 'FR', it: 'IT', ja: 'JP', zh: 'CN', 'zh-TW': 'TW' };
  function bands(dir, cols, weights) {
    var total = (weights || cols.map(function () { return 1; })).reduce(function (a, b) { return a + b; }, 0), at = 0, out = '';
    cols.forEach(function (c, i) {
      var size = (weights ? weights[i] : 1) / total * (dir === 'h' ? 14 : 20);
      out += dir === 'h' ? '<rect x="0" y="' + at + '" width="20" height="' + (size + .02) + '" fill="' + c + '"/>' : '<rect x="' + at + '" y="0" width="' + (size + .02) + '" height="14" fill="' + c + '"/>';
      at += size;
    });
    return out;
  }
  var FLAG = {
    PE: bands('v', ['#D91023', '#fff', '#D91023']),
    MX: bands('v', ['#006847', '#fff', '#CE1126']),
    CO: bands('h', ['#FCD116', '#003893', '#CE1126'], [2, 1, 1]),
    EC: bands('h', ['#FFDD00', '#034EA2', '#ED1C24'], [2, 1, 1]),
    VE: bands('h', ['#FFCC00', '#00247D', '#CF142B']),
    AR: bands('h', ['#74ACDF', '#fff', '#74ACDF']) + '<circle cx="10" cy="7" r="1.5" fill="#F6B40E"/>',
    CL: '<rect width="20" height="14" fill="#D52B1E"/><rect width="20" height="7" fill="#fff"/><rect width="7" height="7" fill="#0039A6"/><circle cx="3.5" cy="3.5" r="1.2" fill="#fff"/>',
    BO: bands('h', ['#D52B1E', '#F9E300', '#007934']),
    PY: bands('h', ['#D52B1E', '#fff', '#0038A8']),
    ES: bands('h', ['#AA151B', '#F1BF00', '#AA151B'], [1, 2, 1]),
    US: bands('h', ['#B22234', '#fff', '#B22234', '#fff', '#B22234', '#fff', '#B22234']) + '<rect width="9" height="8" fill="#3C3B6E"/>',
    DE: bands('h', ['#000', '#DD0000', '#FFCE00']),
    BR: '<rect width="20" height="14" fill="#009C3B"/><path d="M10 1.6 18.2 7 10 12.4 1.8 7Z" fill="#FFDF00"/><circle cx="10" cy="7" r="3.1" fill="#002776"/>',
    PT: bands('v', ['#006600', '#FF0000'], [2, 3]) + '<circle cx="8" cy="7" r="2.2" fill="#FFDF00"/>',
    FR: bands('v', ['#0055A4', '#fff', '#EF4135']),
    IT: bands('v', ['#009246', '#fff', '#CE2B37']),
    JP: '<rect width="20" height="14" fill="#fff"/><circle cx="10" cy="7" r="4.2" fill="#BC002D"/>',
    CN: '<rect width="20" height="14" fill="#DE2910"/><path d="m5 2 .9 2.8-2.4-1.7h3L4.1 4.8Z" fill="#FFDE00"/>',
    TW: '<rect width="20" height="14" fill="#FE0000"/><rect width="10" height="7" fill="#000095"/><circle cx="5" cy="3.5" r="1.7" fill="#fff"/>'
  };
  var flag = function (l) { return '<svg viewBox="0 0 20 14" aria-hidden="true">' + FLAG[region[l]] + '</svg>'; };

  /* ---------- aplicar idioma ---------- */
  function apply() {
    $$('[data-i18n]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'), { x: NAMES[lang] })); });
    $('#hero-title').setAttribute('aria-label', t('hero.aria'));
    $('#rot').innerHTML = ROT[lang].map(function (w, i) { return '<span' + (i === 0 ? ' class="on"' : '') + '>' + w + '</span>'; }).join('');
    rotIndex = 0;
    $('#lang-flag').innerHTML = flag(lang);
    $('#lang-code').textContent = { zh: '简', 'zh-TW': '繁' }[lang] || lang.toUpperCase();
    $('#lang-menu').innerHTML = LANGS.map(function (l) {
      return '<li role="none"><button type="button" role="menuitemradio" lang="' + ({ es: 'es-419', zh: 'zh-Hans', 'zh-TW': 'zh-Hant' }[l] || l) + '" aria-checked="' + (l === lang) + '" data-lang="' + l + '" tabindex="-1"><span class="flag">' + flag(l) + '</span>' + NAMES[l] + '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></button></li>';
    }).join('');
    paintAccount(user);
    modules();
    delete root.dataset.pending;
  }

  /* ---------- titular: el verbo cambia cada 2,6 s ---------- */
  var rotIndex = 0, rotTimer = 0;
  function rotate() {
    var spans = $$('#rot > span'); if (spans.length < 2 || document.hidden) return;
    var cur = spans[rotIndex], next = spans[(rotIndex + 1) % spans.length];
    spans.forEach(function (s) { s.classList.remove('out'); });
    cur.classList.remove('on'); cur.classList.add('out');
    next.classList.add('on');
    rotIndex = (rotIndex + 1) % spans.length;
  }
  function startRotation() { if (!rotTimer) rotTimer = setInterval(rotate, 2600); }

  /* ---------- menú de idioma ---------- */
  var btn = $('#lang-btn'), menu = $('#lang-menu');
  function items() { return $$('button', menu); }
  function openMenu(focusFirst) {
    menu.setAttribute('data-open', ''); btn.setAttribute('aria-expanded', 'true');
    var cur = items().filter(function (b) { return b.getAttribute('aria-checked') === 'true'; })[0] || items()[0];
    if (focusFirst) cur.focus();
  }
  function closeMenu(refocus) {
    if (!menu.hasAttribute('data-open')) return;
    menu.removeAttribute('data-open'); btn.setAttribute('aria-expanded', 'false');
    if (refocus) btn.focus();
  }
  btn.addEventListener('click', function (e) { menu.hasAttribute('data-open') ? closeMenu() : openMenu(e.detail === 0); });
  btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); openMenu(true); } });
  menu.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-lang]'); if (!b) return;
    store.set('universe_lang', b.getAttribute('data-lang')); location.reload();
  });
  menu.addEventListener('keydown', function (e) {
    var list = items(), i = list.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); list[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); list[list.length - 1].focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); }
    else if (e.key === 'Tab') closeMenu();
  });
  document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.lang')) closeMenu(); });

  /* ---------- cuenta: sesión de Google guardada 30 días en este navegador ---------- */
  var user = null;
  try { if (store.get('universe_auth_token')) user = JSON.parse(store.get('universe_google_user') || 'null'); } catch (e) { user = null; }
  var PERSON = '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 19.5c1.3-3.3 4-5 7.2-5s5.9 1.7 7.2 5"/></svg>';
  function paintAccount(u) {
    var a = $('#acct'), pic = $('#acct-pic'), name = $('#acct-name');
    if (u && u.name) {
      var first = String(u.name).trim();
      a.href = '/account/cloud';
      a.setAttribute('aria-label', t('acct.open', { x: first }));
      name.textContent = first;
      var initial = esc(first.charAt(0).toUpperCase());
      if (u.avatar && /^https:\/\//.test(u.avatar)) {
        pic.innerHTML = initial + '<img alt="" referrerpolicy="no-referrer" decoding="async" src="' + esc(u.avatar) + '">';
        pic.querySelector('img').onerror = function () { this.remove(); };
      } else pic.innerHTML = initial;
    } else {
      a.href = '/account';
      a.setAttribute('aria-label', t('acct.signin'));
      name.textContent = t('acct.in');
      pic.innerHTML = PERSON;
    }
    a.setAttribute('data-ready', '');
  }
  addEventListener('universe-google-auth', function (e) { user = e.detail || null; paintAccount(user); });

  /* ---------- buscador ---------- */
  var ICON = {
    rank: '<path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/>',
    book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19"/>',
    exam: '<path d="M8 3h8l3 3v15H5V3h3m0 6h8m-8 4h8m-8 4h5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4m8-4v4"/>',
    plan: '<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8m-8 5h2m3 0h3m-8 4h2m3 0h3"/>',
    play: '<circle cx="12" cy="12" r="8.5"/><path d="m10 8.8 5 3.2-5 3.2z"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5m0-8h.01"/>'
  };
  // destinos: [ruta, clave de título, clave de detalle, icono, palabras clave, título fijo]
  var PAGES = [
    ['/ranking', 'cepre.rank', 'cepre.rank.s', 'rank', 'ranking puesto merito orden pre basico juliaca codigo nota ponderado'],
    ['/cepreuni', 'cepre.cycle', 'cepre.cycle.s', 'cal', 'cepreuni ciclo horario semana calendario cronograma fechas clases pre basico ien'],
    ['/cepreuni/examenes', 'cepre.exams', 'cepre.exams.s', 'exam', 'examenes cepreuni practica calificada pc parcial final solucionario'],
    ['/cepreuni/calculadorapre', 'cepre.calc', 'cepre.calc.s', 'calc', 'calculadora puntaje ponderado nota carrera vacante'],
    ['/admision', 'cepre.adm', 'cepre.adm.s', 'info', 'admision uni resultados ingresantes postulantes puntaje minimo maximo'],
    ['/examenesuni', 'lib.uniexams', 'lib.uniexams.s', 'exam', 'examenes uni ien admision solucionario pasados lumbreras trilce saco oliveros pitagoras claves respuestas simulacro compilacion'],
    ['/simulacrosuni', 'lib.exams', 'lib.exams.s', 'exam', 'simulacros uni examen admision 2026 simulacro ien cepre prueba cronometro clave matematica fisica quimica'],
    ['/simulacrosuni/retos/', 'reto.name', 'reto.l', 'exam', 'retos reto retar desafio amigos preguntas codigo competir duelo'],
    ['/practica/', 'pd.l', 'pd.s', 'exam', 'practica diaria preguntas hoy racha repaso falladas aritmetica algebra geometria trigonometria fisica quimica'],
    ['/biblioteca', 'lib.all', 'lib.all.s', 'book', 'biblioteca libros editoriales lumbreras pamer cuzcano rodo san marcos trilce'],
    ['/resumenes', 'lib.sum', 'lib.sum.s', 'book', 'resumenes resumen apuntes formulario formularios mapas chuletas fisica quimica biologia economia'],
    ['/biblioteca/universe', 'lib.uni', 'lib.uni.s', 'book', 'universe primeros resumenes solucionarios editorial'],
    ['/biblioteca/lumbreras', null, 'lib.lum.s', 'book', 'lumbreras libros rojos azules temas selectos compendio', 'Lumbreras'],
    ['/biblioteca/librosuniversitarios', 'lib.univ', 'lib.univ.s', 'book', 'universitarios calculo fisica universitaria libros carrera'],
    ['/planificador', 'study.plan', 'study.plan.s', 'plan', 'planificador plan semana tareas organizar horario estudio academia cronograma calendario rutina repaso pendientes'],
    ['/temariouni', 'study.syl', 'study.syl.s', 'plan', 'temario temas silabo contenidos admision cepreuni'],
    ['/docentes-cepreuni', 'study.room', 'study.room.s', 'info', 'docentes profesores aulas salones guia horario'],
    ['/cepreuni/informacion', 'study.info', 'study.info.s', 'info', 'informacion cepreuni normas reglamento consejos estrategia'],
    ['/formulas', 'study.form', 'study.form.s', 'calc', 'formulas formulario formuverse demostracion leyes teoremas matematica aritmetica algebra geometria trigonometria fisica quimica economia razonamiento'],
    ['/mallas', 'study.mallas', 'study.mallas.s', 'calc', 'mallas malla curricular curriculo plan de estudios cursos por ciclo carrera facultad fiis fic fim fiee fc faua figmm fiqt fip fia fieecs ingenieria'],
    ['/planificador/uni', 'study.uni', 'study.uni.s', 'calc', 'horario uni universitario planificador ciclo clases cursos cachimbo semana estudiar en la uni'],
    ['/juegos', 'study.games', 'study.games.s', 'calc', 'juegos jugar ajedrez chess michi tres en raya cuatro en linea conecta 4 2048 burbujas cristales encaja bloques cometa snake serpiente nova horda zombis orbita zuma bot amigo descanso']
  ];
  var POPULAR = [0, 5, 7, 11];
  // claro / oscuro: se guarda por equipo
  var root0 = document.documentElement, themeBtn = $('#theme-btn');
  window.setTheme = function (th, save) {
    root0.classList.add('theming'); root0.dataset.theme = th;
    setTimeout(function () { root0.classList.remove('theming'); }, 400);
    if (save) try { localStorage.setItem('universe_theme', th); } catch (e) {}
  };
  if (themeBtn) themeBtn.addEventListener('click', function () { setTheme(root0.dataset.theme === 'light' ? 'dark' : 'light', true); });

  var form = $('#search'), input = $('#q'), list = $('#q-list');
  var books = null, loading = null, sel = -1, current = [];
  function loadBooks() {
    if (!loading) loading = fetch('/biblioteca/buscar.json?v=20261104').then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { books = d.b.map(function (b) { return { f: d.f[b[0]], t: b[1], s: b[2], h: norm(b[1] + ' ' + b[2] + ' ' + b[3] + ' ' + d.f[b[0]]), id: b[4], c: b[7] }; }); if (input.value.trim()) render(); })
      .catch(function () { books = []; loading = null; });
    return loading;
  }
  // exámenes CEPREUNI uno por uno: cómo se nombra y se busca cada evaluación
  var EXAM = {
    '1pc': ['1.ª PC', '1pc pc1 1ra primera practica calificada'], '2pc': ['2.ª PC', '2pc pc2 2da segunda practica calificada'],
    '3pc': ['3.ª PC', '3pc pc3 3ra tercera practica calificada'], '4pc': ['4.ª PC', '4pc pc4 4ta cuarta practica calificada'],
    '5pc': ['5.ª PC', '5pc pc5 5ta quinta practica calificada'], '6pc': ['6.ª PC', '6pc pc6 6ta sexta practica calificada'],
    '7pc': ['7.ª PC', '7pc pc7 7ma septima practica calificada'], '1ep': ['1.er parcial', '1ep ep1 1er primer examen parcial'],
    '2ep': ['2.º parcial', '2ep ep2 2do segundo examen parcial'], 'examen-final': ['Examen final', 'ef examen final']
  };
  var exams = [], examsLoading = null;
  function loadExams() {
    if (!examsLoading) examsLoading = fetch('/cepreuni/examenes/examenes.json?v=20261222b').then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) {
        d.sections.forEach(function (sec) {
          var ev = EXAM[sec.id]; if (!ev) return;
          sec.documents.forEach(function (x) {
            var raw = x.title.replace(/\.pdf$/i, ''), one = /(\d{4})-(\d)/.exec(raw);
            var set = !one || / a | al |colecci/i.test(raw);
            var name = set ? raw : one[0];
            var tag = /reconstruido/i.test(raw) ? 'Reconstruido' : /solucionario/i.test(raw) ? 'Solucionario' : '';
            exams.push({ id: x.id, c: x.cover, t: ev[0] + ' · ' + name, s: 'CEPREUNI' + (tag ? ' · ' + tag : ''), k: set ? 0 : +(one[1] + one[2]),
              h: norm(ev[0] + ' ' + ev[1] + ' cepreuni cepre examen ' + raw) });
          });
        });
        exams.sort(function (a, b) { return b.k - a.k; });
        if (input.value.trim()) render();
      })
      .catch(function () { examsLoading = null; });
    return examsLoading;
  }
  // temas de fórmulas
  var forms = [], formsLoading = null;
  function loadForms() {
    if (!formsLoading) formsLoading = fetch('/formulas/temas.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { forms = d.map(function (x) { return { h: '/formulas/' + x[0] + '/', t: x[1], s: x[2], k: ' ' + norm(x[1] + ' ' + x[2] + ' formulas ' + x[3]) }; }); if (input.value.trim()) render(); })
      .catch(function () { formsLoading = null; });
    return formsLoading;
  }
  // simulacros uno por uno: la misma lista y el mismo texto de búsqueda que /simulacrosuni
  var sims = [], simsLoading = null;
  function loadSims() {
    if (!simsLoading) simsLoading = Promise.all([import('/simulacrosuni/exams.js?v=20261231-sx67'), import('/simulacrosuni/data/calculo-fc/index.js?v=20261218-sx53')])
      .then(function (m) {
        m[0].EXAMS.forEach(function (e) { e.tests.forEach(function (x) {
          var one = e.tests.length === 1;
          sims.push({ id: e.id + '/' + x.id, t: one ? e.title : x.name, s: (one || e.byYear ? e.kind : e.title) + ' · ' + x.count + ' preguntas', h: norm(m[0].searchText(e, x)) });
        }); });
        var g = m[1].GROUP;
        m[1].FINALS.forEach(function (x) { sims.push({ id: g.id + '/' + x.id, t: x.title, s: g.kind, h: norm(m[0].deskText(g, x)) }); });
        if (input.value.trim()) render();
      })
      .catch(function () { sims = []; simsLoading = null; });
    return simsLoading;
  }
  function isCode(q) { return /^\d{6,8}[a-z]?$/i.test(q); }
  function hl(text, words) {
    var w = words.filter(function (x) { return x.length > 1; })[0], n = norm(text), i = w ? n.indexOf(w) : -1;
    if (i < 0 || n.length !== text.length) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + w.length)) + '</mark>' + esc(text.slice(i + w.length));
  }
  var pageIcon = function (p) { return '<span class="r-ico"><svg viewBox="0 0 24 24">' + ICON[p[3]] + '</svg></span>'; };
  var pageTitle = function (p) { return p[1] ? t(p[1]) : p[5]; };
  function show(html) { list.innerHTML = html; list.hidden = false; input.setAttribute('aria-expanded', 'true'); }
  function hide() { list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); }
  function render() {
    var q = input.value.trim(), nq = norm(q), words = nq.split(/\s+/).filter(Boolean);
    current = []; sel = -1; rest = [];
    form.classList.toggle('has-value', !!q);
    if (!q) { // con el campo vacío: accesos más visitados
      var html0 = '<div class="r-group">' + t('r.popular') + '</div>';
      POPULAR.forEach(function (i) { var p = PAGES[i]; current.push({ href: p[0] }); html0 += item(current.length - 1, pageIcon(p), esc(pageTitle(p)), esc(t(p[2]))); });
      show(html0); return;
    }
    var html = '';
    if (isCode(q)) {
      current.push({ href: '/ranking?q=' + encodeURIComponent(q.toUpperCase()) });
      html += '<div class="r-group">' + t('r.rank') + '</div>' + item(0, pageIcon(PAGES[0]), esc(t('r.code', { x: q.toUpperCase() })), esc(t('cepre.rank.s')));
    }
    var pages = PAGES.filter(function (p) { var hay = norm(pageTitle(p) + ' ' + t(p[2]) + ' ' + p[4]); return words.every(function (w) { return hay.indexOf(w) >= 0; }); }).slice(0, 5);
    if (pages.length) html += '<div class="r-group">' + t('r.pages') + '</div>';
    pages.forEach(function (p) { current.push({ href: p[0] }); html += item(current.length - 1, pageIcon(p), hl(pageTitle(p), words), esc(t(p[2]))); });
    if (nq.length > 1) {
      var fs = forms.filter(function (x) { return words.every(function (w) { return x.k.indexOf(' ' + w) >= 0; }); }).sort(function (a, b) { return (norm(b.t).indexOf(words[0]) >= 0) - (norm(a.t).indexOf(words[0]) >= 0); }).slice(0, 6), eq = /[=^²³√]/.test(q);
      if (fs.length || eq) html += '<div class="r-group">' + t('study.form') + '</div>';
      if (eq) { current.push({ href: '/formulas/?q=' + encodeURIComponent(q) }); html += item(current.length - 1, pageIcon([0, 0, 0, 'calc']), esc(t('r.form', { x: q })), esc(t('study.form.s'))); }
      fs.forEach(function (x) { current.push({ href: x.h }); html += item(current.length - 1, pageIcon([0, 0, 0, 'calc']), hl(x.t, words), esc(x.s)); });
      var tests = sims.filter(function (x) { return words.every(function (w) { return x.h.indexOf(' ' + w) >= 0; }); });
      if (tests.length) html += '<div class="r-group">' + t('r.sims') + ' · ' + tests.length + '</div>';
      tests.forEach(function (x) { current.push({ href: '/simulacrosuni#' + x.id }); html += item(current.length - 1, pageIcon([0, 0, 0, 'exam']), hl(x.t, words), esc(x.s)); });
      var hits = exams.filter(function (x) { return words.every(function (w) { return x.h.indexOf(w) >= 0; }); });
      if (hits.length) html += '<div class="r-group">' + t('r.exams') + ' · ' + hits.length + '</div>';
      hits.slice(0, 8).forEach(function (x) {
        current.push({ href: '/cepreuni/examenes?doc=' + encodeURIComponent(x.id) });
        var ico = '<img class="r-cover" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="' + esc(x.c || 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(x.id) + '&sz=w120') + '">';
        html += item(current.length - 1, ico, hl(x.t, words), esc(x.s));
      });
    }
    if (books && nq.length > 1) {
      // todas las coincidencias, alternando editoriales para que ninguna tape a las demás
      var byF = {}, order = [], found = [];
      books.forEach(function (b) { if (words.every(function (w) { return b.h.indexOf(w) >= 0; })) { if (!byF[b.f]) { byF[b.f] = []; order.push(b.f); } byF[b.f].push(b); } });
      for (var k = 0, more = true; more; k++) { more = false; order.forEach(function (f) { if (byF[f][k]) { found.push(byF[f][k]); more = true; } }); }
      if (found.length) html += '<div class="r-group">' + t('r.books') + ' · ' + found.length + '</div>';
      // se pintan las primeras 30; el resto se agrega al bajar por la lista (escribir sigue siendo instantáneo)
      rest = found; restWords = words;
      html += bookItems(30);
    }
    if (!isCode(q) && q.length > 2 && !current.length && books) {
      current.push({ href: '/ranking?q=' + encodeURIComponent(q) });
      html += '<div class="r-group">' + t('r.rank') + '</div>' + item(0, pageIcon(PAGES[0]), esc(t('r.name', { x: q })), esc(t('cepre.rank.s')));
    }
    if (!current.length) html = '<div class="r-empty">' + esc(books ? t('r.none', { x: q }) : t('r.loading')) + '</div>';
    show(html);
  }
  var rest = [], restWords = [];
  function bookItems(n) {
    var html = '';
    rest.splice(0, n).forEach(function (b) {
      current.push({ href: '/biblioteca/' + b.f + '/?libro=' + encodeURIComponent(b.id) });
      var cover = b.c ? '<img class="r-cover" alt="" loading="lazy" decoding="async" src="/biblioteca/' + b.f + '/covers/' + encodeURI(b.c) + '-240.webp">' : '<span class="r-ico"><svg viewBox="0 0 24 24">' + ICON.book + '</svg></span>';
      html += item(current.length - 1, cover, hl(b.t, restWords), esc(b.s));
    });
    return html;
  }
  list.addEventListener('scroll', function () {
    if (rest.length && list.scrollTop + list.clientHeight > list.scrollHeight - 300) list.insertAdjacentHTML('beforeend', bookItems(40));
  }, { passive: true });
  // portada que no carga: se oculta (un solo oyente para toda la lista)
  list.addEventListener('error', function (e) { if (e.target.classList && e.target.classList.contains('r-cover')) e.target.style.visibility = 'hidden'; }, true);
  // varias teclas en el mismo cuadro: una sola búsqueda
  var pend = 0;
  function renderSoon() { if (!pend) pend = requestAnimationFrame(function () { pend = 0; render(); }); }
  function item(i, ico, title, sub) {
    return '<a class="r-item" id="r-' + i + '" role="option" aria-selected="false" href="' + esc(current[i].href) + '" tabindex="-1">' + ico + '<span><span class="r-t">' + title + '</span><span class="r-s">' + sub + '</span></span></a>';
  }
  function move(d) {
    var opts = $$('.r-item', list); if (!opts.length) return;
    if (d > 0 && sel + d >= opts.length && rest.length) { list.insertAdjacentHTML('beforeend', bookItems(40)); opts = $$('.r-item', list); }
    sel = (sel + d + opts.length) % opts.length;
    opts.forEach(function (o, i) { o.setAttribute('aria-selected', String(i === sel)); });
    opts[sel].scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', opts[sel].id);
  }
  input.addEventListener('focus', function () {
    loadBooks(); loadExams(); loadSims(); loadForms(); render();
    // en teléfono el buscador sube bajo la cabecera para que los resultados (que abren hacia abajo) no queden tapados
    if (innerWidth < 1000) setTimeout(function () { form.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 60);
  });
  input.addEventListener('input', function () { loadBooks(); loadExams(); loadSims(); loadForms(); renderSoon(); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (list.hidden) render(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Escape') { if (!list.hidden) hide(); else input.blur(); }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (sel >= 0 && current[sel]) { location.href = current[sel].href; return; }
    if (!q) { input.focus(); return; }
    // Enter sin selección: un código va directo al ranking; lo demás resalta el primer resultado en vez de abrirlo a ciegas
    if (isCode(q)) { location.href = '/ranking?q=' + encodeURIComponent(q.toUpperCase()); return; }
    render(); if (current.length) move(1);
  });
  document.addEventListener('pointerdown', function (e) { if (!e.target.closest('#search')) hide(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    var a = document.activeElement; if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable)) return;
    e.preventDefault(); input.focus();
  });

  /* placeholder que escribe ejemplos reales (se oculta al enfocar o al escribir) */
  var typer = (function () {
    var el = $('#ph-ex'), i = 0, n = 0, dir = 1, timer = 0;
    function tick() {
      var words = EXAMPLES[lang], w = words[i % words.length];
      n += dir; el.textContent = w.slice(0, n);
      var wait = dir > 0 ? 55 : 28;
      if (dir > 0 && n >= w.length) { dir = -1; wait = 1700; }
      else if (dir < 0 && n <= 0) { dir = 1; i++; wait = 350; }
      timer = setTimeout(tick, document.hidden ? 1000 : wait);
    }
    return { start: function () { if (!timer) tick(); }, restart: function () { clearTimeout(timer); timer = 0; i = 0; n = 0; dir = 1; tick(); } };
  })();

  /* ---------- módulos en vivo de los pilares ---------- */
  // Fechas de evaluación del ciclo Pre 2027-1 (las mismas de /ranking), todas a las 9:00 de Lima.
  var CALENDAR = [['p', 1, '2026-09-13'], ['p', 2, '2026-09-27'], ['x', 1, '2026-10-11'], ['p', 3, '2026-10-25'], ['p', 4, '2026-11-15'], ['x', 2, '2026-11-29'], ['p', 5, '2026-12-13'], ['p', 6, '2027-01-10'], ['p', 7, '2027-01-31'], ['f', 0, '2027-02-07']];
  var at9 = function (iso) { return Date.parse(iso + 'T09:00:00-05:00'); };
  var limaDay = function (ms) { return new Date(ms - 5 * 3600000).toISOString().slice(0, 10); };
  var dayNum = function (iso) { var p = iso.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000; };
  var short = function (e) { return e[0] === 'p' ? 'PC' + e[1] : e[0] === 'x' ? 'P' + e[1] : 'Final'; };
  var pad = function (n) { return n < 10 ? '0' + n : String(n); };
  var index = null, weeks = null, silabo = null;
  function setNum(el, v) {
    if (el.textContent === v) return;
    el.textContent = v;
    if (el.animate) el.animate([{ transform: 'translateY(-30%)', opacity: 0, filter: 'blur(4px)' }, { transform: 'none', opacity: 1, filter: 'none' }], { duration: 420, easing: 'cubic-bezier(.23,1,.32,1)' });
  }
  var pick = null; // evaluación elegida en la línea; null = la siguiente
  function countdown() {
    var now = Date.now(), nextI = -1;
    CALENDAR.some(function (e, i) { if (at9(e[2]) + 3 * 3600000 > now) { nextI = i; return true; } return false; });
    var over = nextI < 0; if (over) nextI = CALENDAR.length;
    var cur = pick == null ? Math.min(nextI, CALENDAR.length - 1) : pick;
    var e = CALENDAR[cur], left = Math.max(0, at9(e[2]) - now), done = cur < nextI;
    $('#cd-name').textContent = t('ev.' + e[0], { n: e[1] });
    $('#cd-date').textContent = left === 0 && !done ? t('cd.today') : new Date(at9(e[2])).toLocaleDateString(LOCALE[lang], { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Lima' }) + ', 9:00';
    $('#cd-time').hidden = done; $('#cd-done').hidden = !done;
    setNum($('#cd-d'), pad(Math.floor(left / 86400000)));
    setNum($('#cd-h'), pad(Math.floor(left / 3600000) % 24));
    setNum($('#cd-m'), pad(Math.floor(left / 60000) % 60));
    var ol = $('#tl-list'), key = nextI + lang;
    if (ol.dataset.key !== key) {
      ol.innerHTML = CALENDAR.map(function (c, i) { return '<li class="' + (i < nextI ? 'past' : i === nextI ? 'next' : '') + '"><button type="button" data-i="' + i + '" aria-label="' + esc(t('ev.' + c[0], { n: c[1] })) + '"><i></i><span>' + short(c) + '</span></button></li>'; }).join('');
      ol.dataset.key = key;
    }
    $$('button', ol).forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === cur)); });
    // la línea avanza entre la evaluación anterior y la siguiente
    var prev = nextI > 0 ? at9(CALENDAR[nextI - 1][2]) : 0, f = nextI > 0 && !over ? (now - prev) / (at9(CALENDAR[nextI][2]) - prev) : 0;
    $('#tl-fill').style.setProperty('--p', Math.min(1, Math.max(0, nextI - 1 + f) / (CALENDAR.length - 1)).toFixed(4));
  }
  $('#tl-list').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (b) { pick = +b.dataset.i; countdown(); }
  });

  // corte por carrera: mismos datos que la calculadora ([último, primer] ingresante por ciclo)
  var cuts = null, cutSel = $('#cut-c'), cutV = $('#cut-v');
  var dec = function (n, d) { return n.toLocaleString(LOCALE[lang], { minimumFractionDigits: d, maximumFractionDigits: d }); };
  function career() {
    var v = +cutV.value; $('#cut-o').textContent = dec(v, 1); cutV.setAttribute('aria-valuetext', dec(v, 1));
    if (!cuts) return;
    var y = Object.keys(cuts.cuts.Lima).sort().pop(), all = cuts.cuts.Lima[y];
    if (!cutSel.value || !all[cutSel.value]) {
      cutSel.innerHTML = cuts.careers.filter(function (c) { return all[c[0]]; }).map(function (c) { return '<option value="' + esc(c[0]) + '">' + esc(c[1]) + '</option>'; }).join('');
      cutSel.value = all.C1 ? 'C1' : cutSel.options[0].value;
    }
    var r = all[cutSel.value], b = $('#cut-b');
    b.style.setProperty('--a', r[0] / 20); b.style.setProperty('--w', (r[1] - r[0]) / 20);
    $('#cut-lo').textContent = t('cut.lo', { x: dec(r[0], 3) }); $('#cut-hi').textContent = t('cut.hi', { x: dec(r[1], 3) });
    $('#cut-r').textContent = v >= r[0] ? t('cut.up', { v: dec(v, 1), y: y }) : t('cut.dn', { d: dec(r[0] - v, 3), y: y });
  }
  cutSel.addEventListener('change', career); cutV.addEventListener('input', career);

  // preguntas de la admisión UNI 2026-2 (de /simulacrosuni/data/uni-2026-2): [curso, enunciado, alternativas, clave, cómo sale]
  var QUIZ = [
    ['Razonamiento matemático', 'En una progresión geométrica de números naturales, el segundo término es 6 y el cuarto es 54, calcule el sexto término de dicha progresión.', ['460', '476', '486', '490', '500'], 2, 'Del 2.º al 4.º término se multiplica por 54 ÷ 6 = 9. Del 4.º al 6.º, otra vez por 9: 54 × 9 = 486.'],
    ['Física', 'Una máquina térmica, que desarrolla un ciclo de Carnot, tiene una eficiencia de 0,6. Si la temperatura del foco frío es 275 °C, calcule la temperatura (en °C) del foco caliente.', ['697', '797', '897', '997', '1097'], 4, 'En kelvin, el foco frío está a 548 K. Como 1 − 0,6 = 0,4, el caliente está a 548 ÷ 0,4 = 1370 K, que son 1097 °C.'],
    ['Comunicación y lengua', 'Marque la alternativa que presenta verbo transitivo.', ['Te entregaron la carta.', 'El niño ingresó al jardín.', 'Carmela descansa allí.', 'Ellas regresaron ayer.', 'Marcelo salió de viaje.'], 0, '«La carta» es el objeto directo: te la entregaron. Los otros verbos no llevan objeto directo.'],
    ['Geometría', 'Un poliedro convexo está formado por 4 regiones triangulares y 5 regiones cuadrangulares. Calcule el número de diagonales de este poliedro.', ['9', '10', '12', '13', '14'], 1, 'Tiene 16 aristas y 9 vértices, o sea 36 pares de vértices. Quita 16 aristas y 10 diagonales de cara: quedan 10.'],
    ['Filosofía', '¿Cómo se denomina a los maestros que enseñaron artes oratorias y cuestionaron el conocimiento de la verdad absoluta?', ['Los peripatéticos', 'Los platónicos', 'Los estoicos', 'Los epicúreos', 'Los sofistas'], 4, 'Los sofistas, como Protágoras y Gorgias, enseñaban retórica y defendían que la verdad es relativa.'],
    ['Psicología', '¿Qué tipo de pensamiento es el que busca soluciones nuevas a un problema que plantea respuestas originales y multidireccionales?', ['Coherente', 'Lógico', 'Convergente', 'Divergente', 'No lógico'], 3, 'El divergente abre muchas respuestas posibles; el convergente busca una sola.']
  ];
  var qi = 0, answered = -1;
  function quiz() {
    var q = QUIZ[qi], done = answered >= 0;
    $('#qz-c').textContent = q[0]; $('#qz-n').textContent = 'UNI 2026-2'; $('#qz-q').textContent = q[1];
    $('#qz-o').innerHTML = q[2].map(function (o, i) {
      return '<button type="button" data-i="' + i + '"' + (done ? ' disabled' : '') + ' class="' + (done && i === q[3] ? 'ok' : i === answered ? 'no' : '') + '"><b>' + 'ABCDE'[i] + '</b><span>' + esc(o) + '</span></button>';
    }).join('');
    $('#qz-r').innerHTML = done ? '<b>' + (answered === q[3] ? t('qz.ok') : t('qz.no', { x: 'ABCDE'[q[3]] })) + '</b> <span lang="es">' + esc(q[4]) + '</span>' : '';
  }
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  function anim(el, frames, ms, delay) { if (el && el.animate && !still.matches) el.animate(frames, { duration: ms, delay: delay || 0, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' }); }
  $('#qz-o').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || answered >= 0) return;
    answered = +b.dataset.i; quiz();
    anim($('.qz-o .no'), [{ transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'none' }], 320);
    anim($('.qz-o .ok b'), [{ transform: 'scale(.7)' }, { transform: 'none' }], 300);
    anim($('#qz-r'), [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], 280, 80);
    $('#qz-next').focus({ preventScroll: true }); // el botón pulsado queda deshabilitado
  });
  $('#qz-next').addEventListener('click', function () {
    qi = (qi + 1) % QUIZ.length; answered = -1; quiz();
    [$('#qz-q')].concat($$('#qz-o button')).forEach(function (el, i) { anim(el, [{ opacity: 0, transform: 'translateX(16px)' }, { opacity: 1, transform: 'none' }], 260, i * 35); });
  });

  // biblioteca: un curso, una portada por editorial
  var COURSES = [['algebra', 'c.alg'], ['fisica', 'c.fis'], ['quimica', 'c.qui'], ['geometria', 'c.geo'], ['aritmetica', 'c.ari'], ['trigonometria', 'c.tri'], ['razonamiento-matematico', 'c.rm'], ['historia', 'c.his'], ['literatura', 'c.lit'], ['lenguaje', 'c.len']];
  var course = 'algebra';
  function library() {
    $('#lib-tabs').innerHTML = COURSES.map(function (c) { return '<button type="button" data-c="' + c[0] + '" aria-pressed="' + (c[0] === course) + '">' + t(c[1]) + '</button>'; }).join('');
    var shelf = $('#shelf');
    if (!index) { shelf.innerHTML = Array(8).join('<span class="cv sk" aria-hidden="true"></span>'); return; }
    var total = index.pubs.concat(index.sets || [], index.authors || []).reduce(function (a, p) { return a + (+p.n || 0); }, 0);
    $('#lib-count').textContent = t('lib.count', { n: total.toLocaleString(LOCALE[lang]) });
    shelf.innerHTML = index.pubs.map(function (p) {
      var m = p.mc && p.mc[course]; if (!m) return '';
      return '<a class="cv" href="/biblioteca/' + p.folder + '/?curso=' + course + '"' + (/^#[\da-f]{3,8}$/i.test(m.c) ? ' style="--c:' + m.c + '"' : '') + '><img alt="" loading="lazy" decoding="async" src="/biblioteca/' + p.folder + '/covers/' + encodeURI(m.t) + '-240.webp">' + esc(p.name) + '</a>';
    }).join('');
  }
  $('#lib-tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.dataset.c === course) return;
    course = b.dataset.c;
    if (!index) { library(); return; }
    var x = this.scrollLeft; library(); this.scrollLeft = x;
    var on = $('[aria-pressed="true"]', this); on.focus({ preventScroll: true });
    $('#shelf').scrollLeft = 0;
    $$('.cv', $('#shelf')).slice(0, 9).forEach(function (el, i) { anim(el, [{ opacity: 0, transform: 'translateX(' + (24 + i * 10) + 'px) rotate(2deg)' }, { opacity: 1, transform: 'none' }], 420, i * 35); });
  });

  // estudio: semana actual (o la siguiente, si hay vacaciones) y barra para recorrer el ciclo
  var wkNow = 0, wkV = $('#wk-v');
  function study() {
    if (!weeks || !silabo) return;
    if (!wkNow) {
      var today = dayNum(limaDay(Date.now()));
      wkNow = weeks.length;
      weeks.some(function (w, i) { if (today <= dayNum(w[1]) + 1) { wkNow = i + 1; return true; } return false; });
      wkV.max = weeks.length; wkV.value = wkNow;
      $('#wk-bar').innerHTML = weeks.map(function (w, i) { return '<li' + (i + 1 < wkNow ? ' class="past"' : '') + '></li>'; }).join('');
    }
    week(); $('#mod-study').hidden = false;
  }
  function week() {
    var wk = +wkV.value, w = weeks[wk - 1], day = function (iso) { return new Date(at9(iso)).toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'short', timeZone: 'America/Lima' }); };
    $('#wk-n').textContent = t('study.wk', { n: wk });
    $('#wk-of').textContent = day(w[0]) + ' - ' + day(w[1]);
    wkV.setAttribute('aria-valuetext', $('#wk-n').textContent + ', ' + $('#wk-of').textContent);
    $$('#wk-bar li').forEach(function (li, i) { li.classList.toggle('on', i + 1 === wk); });
    $('#topics').innerHTML = ['alg', 'ari', 'geo', 'tri', 'fis', 'qui'].map(function (c) {
      var topics = (silabo[c] && silabo[c][wk - 1]) || []; if (!topics.length) return '';
      return '<li><span class="tp-c">' + t('c.' + c) + '</span><span class="tp-t">' + esc(topics.join(', ')) + '</span></li>';
    }).join('');
    $('#wk-link').href = '/cepreuni?ciclo=pre&semana=' + wk;
  }
  wkV.addEventListener('input', function () { if (weeks && silabo) { week(); anim($('#topics'), [{ opacity: .35 }, { opacity: 1 }], 180); } });
  // Si hay un plan guardado, el enlace al planificador muestra lo siguiente que toca.
  var COURSE = { aritmetica: 'c.ari', algebra: 'c.alg', geometria: 'c.geo', trigonometria: 'c.tri', fisica: 'c.fis', quimica: 'c.qui' };
  var COURSE_ES = { razonamientomatematico: 'R. Matemático', razonamientoverbal: 'R. Verbal', lenguaje: 'Lenguaje', literatura: 'Literatura', historia: 'Historia', geografia: 'Geografía', economia: 'Economía', filosofia: 'Filosofía', logica: 'Lógica', psicologia: 'Psicología', ingles: 'Inglés' };
  function planLink() {
    var el = $('#plan-s'); if (!el) return;
    var p = null; try { p = JSON.parse(localStorage.getItem('universe-plan-v4')); } catch (e) {}
    if (!p || !p.blocks || !p.blocks.length) return;
    var d = new Date(), pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var day = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()), hm = pad(d.getHours()) + ':' + pad(d.getMinutes());
    var tm = new Date(d); tm.setDate(tm.getDate() + 1); var tom = tm.getFullYear() + '-' + pad(tm.getMonth() + 1) + '-' + pad(tm.getDate());
    var study = p.blocks.filter(function (b) { return b.k !== 'aca'; });
    var late = study.filter(function (b) { return !b.done && (b.d < day || (b.d === day && b.e < hm)); }).length;
    var next = study.filter(function (b) { return !b.done && (b.d > day || (b.d === day && b.e > hm)); }).sort(function (a, b) { return (a.d + a.s) < (b.d + b.s) ? -1 : 1; })[0];
    var name = function (c) { return COURSE[c] ? t(COURSE[c]) : (COURSE_ES[c] || c); };
    var txt = '';
    if (next && next.d === day && next.s <= hm) txt = t('plan.now', { c: name(next.c), h: next.e });
    else if (next) txt = t('plan.next', { c: name(next.c), d: next.d === day ? t('plan.today') : next.d === tom ? t('plan.tom') : next.d.slice(8) + '/' + next.d.slice(5, 7), h: next.s });
    if (late) txt += (txt ? ' · ' : '') + t('plan.late', { n: late });
    if (!txt) return;
    el.textContent = txt;
    $('#plan-chip-t').textContent = txt;
    $('#plan-chip').hidden = false;
  }
  function modules() { countdown(); career(); quiz(); library(); study(); planLink(); }
  var asked = false;
  function loadModules() {
    if (asked) return; asked = true;
    fetch('/biblioteca/indice.json?v=20261104').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { index = d; library(); }).catch(function () {});
    fetch('/cepreuni/calculadorapre/cortes.json?v=20261114').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { cuts = d; career(); }).catch(function () {});
    var s = document.createElement('script'); s.src = '/cepreuni/data/semanas.js?v=20261105'; s.async = true;
    s.onload = function () { try { var W = window.UNIVERSE_CEPREUNI_WEEKS; weeks = W.cycles.pre.weeks; silabo = W.silabo.pre; study(); } catch (e) {} };
    document.head.appendChild(s);
  }

  /* ---------- cabecera sólida, carga diferida y entradas de los módulos ---------- */
  var top = $('#top');
  var onScroll = function () { top.classList.toggle('solid', scrollY > 24); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  new IntersectionObserver(function (entries, io) {
    if (entries[0].isIntersecting) { io.disconnect(); loadModules(); }
  }, { rootMargin: '0px 0px 60% 0px' }).observe($('#cepreuni'));
  setTimeout(loadModules, 3500);
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('pre'); reveal.unobserve(e.target); } });
  }, { rootMargin: '99999px 0px -8% 0px' });
  $$('.sec-t, .sec-l, .tile:not(.fv), .links li').forEach(function (el, i) {
    if (el.getBoundingClientRect().top < innerHeight) return;
    if (el.matches('.tile')) el.style.setProperty('--i', i % 2);
    el.classList.add('pre'); reveal.observe(el);
  });
  setInterval(countdown, 20000);

  apply();
  // el titular aparece al llegar al agujero negro (blackhole.js agrega .arrived); si ese script falla, igual aparece
  function onArrive() { setTimeout(startRotation, 2200); typer.start(); }
  if (root.classList.contains('arrived')) onArrive(); else addEventListener('bh-arrive', onArrive, { once: true });
  setTimeout(function () { if (!root.classList.contains('arrived')) { root.classList.add('arrived'); onArrive(); } }, 6500);
})();
