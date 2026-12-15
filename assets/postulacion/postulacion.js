/* UNIverse · Postulación 2027-1: un solo registro por cuenta Google, compartido por /ranking, /admision y /account. */
(function () {
  'use strict';
  var API = '/api/site/ranking-survey-2027-1';
  var RANK_SRC = '/universe-ui/data/cepre-2027-1-ranking.js?v=20261215-dec13';
  // Mismo orden y nombres que UNI_SURVEY_FACULTIES en functions/api: el servidor rechaza cualquier otra carrera.
  var FACULTIES = {
    FAUA: ['Arquitectura, Urbanismo y Artes', ['Arquitectura', 'Urbanismo']],
    FC: ['Ciencias', ['Física', 'Matemática', 'Química', 'Ingeniería Física', 'Ciencia de la Computación']],
    FIA: ['Ingeniería Ambiental', ['Ingeniería Sanitaria', 'Ingeniería de Higiene y Seguridad Industrial', 'Ingeniería Ambiental']],
    FIC: ['Ingeniería Civil', ['Ingeniería Civil']],
    FIEECS: ['Ingeniería Económica, Estadística y Ciencias Sociales', ['Ingeniería Económica', 'Ingeniería Estadística']],
    FIEE: ['Ingeniería Eléctrica y Electrónica', ['Ingeniería Eléctrica', 'Ingeniería Electrónica', 'Ingeniería de Telecomunicaciones', 'Ingeniería de Ciberseguridad', 'Ingeniería Biomédica']],
    FIGMM: ['Ingeniería Geológica, Minera y Metalúrgica', ['Ingeniería Geológica', 'Ingeniería Metalúrgica', 'Ingeniería de Minas']],
    FIIS: ['Ingeniería Industrial y de Sistemas', ['Ingeniería Industrial', 'Ingeniería de Sistemas', 'Ingeniería de Software', 'Ingeniería de Inteligencia Artificial']],
    FIM: ['Ingeniería Mecánica', ['Ingeniería Mecánica', 'Ingeniería Mecánica Eléctrica', 'Ingeniería Naval', 'Ingeniería Mecatrónica', 'Ingeniería Aeroespacial']],
    FIP: ['Ingeniería de Petróleo, Gas Natural y Petroquímica', ['Ingeniería de Petróleo y Gas Natural', 'Ingeniería Petroquímica']],
    FIQT: ['Ingeniería Química y Textil', ['Ingeniería Química', 'Ingeniería Textil']]
  };
  var CAREERS = [];
  Object.keys(FACULTIES).forEach(function (f) { FACULTIES[f][1].forEach(function (c) { CAREERS.push({ career: c, faculty: f }); }); });
  function facultyOf(career) { var r = CAREERS.filter(function (x) { return x.career === career; })[0]; return r ? r.faculty : ''; }

  var ROUTES = {
    pre: { label: 'CEPRE · Pre', sub: 'Ingreso directo' },
    basic: { label: 'CEPRE · Básico', sub: 'Postulas por Ordinario' },
    admission: { label: 'Ordinario', sub: 'Hasta 3 carreras' }
  };
  var ERRORS = {
    gmail_required: 'Entra con tu cuenta Google para guardar.',
    invalid_code: 'Ese código no está en el ranking del ciclo elegido.',
    code_already_claimed: 'Ese código ya está vinculado a otra cuenta.',
    invalid_career_selection: 'Revisa las carreras elegidas.',
    rate_limited: 'Demasiados intentos. Espera un minuto.'
  };

  /* ---------- utils ---------- */
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fold(v) { return String(v || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase(); }
  function int(n) { return Number(n || 0).toLocaleString('es-PE'); }
  function cleanCode(v) { return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12); }
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ICON = {
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>'
  };

  /* ---------- datos ---------- */
  var summaryAt = 0, summaryP = null, mineP = null, mineKey = '';
  function auth() { return window.UniverseGoogleAuth; }
  function googleUser() { var a = auth(), u = a && a.user(); return u && u.secureSession && u.provider === 'google' && u.email ? u : null; }
  function summary(force) {
    if (!force && summaryP && Date.now() - summaryAt < 20000) return summaryP;
    summaryAt = Date.now();
    summaryP = fetch(API + '/summary', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('summary'); return r.json(); });
    summaryP.catch(function () { summaryAt = 0; });
    return summaryP;
  }
  function mine(force) {
    var u = googleUser(), key = u ? String(u.id || u.email) : '';
    if (!u) return Promise.resolve(null);
    if (!force && mineP && mineKey === key) return mineP;
    mineKey = key;
    mineP = auth().siteApi('/ranking-survey-2027-1', 'GET').then(function (r) { return r.survey && r.survey.completed ? r.survey : null; });
    mineP.catch(function () { mineP = null; });
    return mineP;
  }
  var rankP = null;
  function rankData() {
    if (window.UNIVERSE_CEPRE_2027_1) return Promise.resolve(window.UNIVERSE_CEPRE_2027_1);
    return rankP || (rankP = new Promise(function (ok, bad) {
      var s = document.createElement('script'); s.src = RANK_SRC; s.async = true;
      s.onload = function () { ok(window.UNIVERSE_CEPRE_2027_1); };
      s.onerror = function () { rankP = null; s.remove(); bad(new Error('rank')); };
      document.head.appendChild(s);
    }));
  }
  function findCode(data, code) {
    var out = null;
    ['pre', 'basic'].some(function (t) {
      return (data && data[t] || []).some(function (r) { if (r.code === code) { out = { track: t, name: r.name || '', sede: r.sede || '' }; return true; } });
    });
    return out;
  }
  // Ponderado actual con el mismo cálculo de /ranking (si está en la página).
  function standings(track) {
    var v5 = window.UNIVERSE_RANKING_V5;
    if (!v5 || !v5.current) return null;
    var map = {};
    (track === 'basic' ? ['basic'] : ['pre', 'juliaca']).forEach(function (k) {
      var ds = v5.current(k);
      ds.rows.forEach(function (r) { map[r.code] = { name: r.name, sede: r.sede, avg: r.avg, place: r.place, label: ds.label }; });
    });
    return map;
  }
  var EXAMS = {
    pre: [['pc1', '1.ª práctica'], ['pc2', '2.ª práctica'], ['ep1', '1.er parcial'], ['pc3', '3.ª práctica'], ['pc4', '4.ª práctica'], ['ep2', '2.º parcial'], ['pc5', '5.ª práctica'], ['pc6', '6.ª práctica'], ['pc7', '7.ª práctica'], ['ef', 'Examen final']],
    basic: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return ['e' + n, n + '.ª evaluación']; })
  };
  // Exámenes ya publicados en el ranking: son los que se piden y los que cuentan (los que falten valen 0, como en /ranking).
  function publishedExams(track) {
    var data = window.UNIVERSE_CEPRE_2027_1, rows = data && data[track === 'basic' ? 'basic' : 'pre'] || [];
    var list = EXAMS[track === 'basic' ? 'basic' : 'pre'].filter(function (e) { return rows.some(function (r) { return r[e[0]] != null || r[e[0] + 'Status']; }); });
    return list.length ? list : EXAMS[track === 'basic' ? 'basic' : 'pre'].slice(0, 1);
  }
  function manualAvg(scores, track) {
    var v5 = window.UNIVERSE_RANKING_V5;
    if (!scores || !v5 || !v5.current) return null;
    return v5.weighted(Object.assign({ code: '' }, scores), null, v5.current(track === 'basic' ? 'basic' : 'pre').metas).average;
  }
  // [código, ciclo, notas propias?] → ponderado
  function entryAvg(x, map) { return x[2] ? manualAvg(x[2], x[1]) : map && map[x[0]] ? map[x[0]].avg : null; }
  function trackName(survey) {
    if (!survey) return '';
    if (survey.route === 'admission') return 'Ordinario';
    return survey.cepreTrack === 'basic' ? 'CEPRE · Básico' : 'CEPRE · Pre';
  }
  function routeOf(survey) { return !survey ? '' : survey.route === 'admission' ? 'admission' : survey.cepreTrack === 'basic' ? 'basic' : 'pre'; }

  /* ---------- hoja de registro ---------- */
  var sheet, st;
  function draft(existing) {
    return {
      step: 'route', route: routeOf(existing), code: existing && existing.code || '',
      careers: existing && Array.isArray(existing.careers) ? existing.careers.slice(0, 3) : [],
      showCode: existing ? existing.showCode !== false : true, match: null,
      manual: !!(existing && existing.manual), scores: existing && existing.scores ? Object.assign({}, existing.scores) : {},
      emailGrades: existing ? existing.emailGrades === true : true, emailDigest: existing ? existing.emailDigest === true : true, q: '', counts: {}, error: '', saving: false, dir: 1
    };
  }
  var ORDER = { route: 0, code: 1, grades: 2, career: 3, save: 4 };
  function stepsFor(route) { return route === 'admission' ? ['route', 'career', 'save'] : st && st.manual ? ['route', 'code', 'grades', 'career', 'save'] : ['route', 'code', 'career', 'save']; }

  function build() {
    sheet = document.createElement('dialog');
    sheet.className = 'pz-sheet';
    sheet.setAttribute('aria-labelledby', 'pz-title');
    sheet.innerHTML = '<div class="pz-sheet-in"><div class="pz-grab" aria-hidden="true"></div><header class="pz-sh"><button type="button" class="pz-icon" data-a="back" aria-label="Atrás">' + ICON.back + '</button>' +
      '<ol class="pz-dots" aria-hidden="true"></ol><button type="button" class="pz-icon" data-a="close" aria-label="Cerrar">' + ICON.x + '</button></header><div class="pz-stage"></div></div>';
    document.body.appendChild(sheet);
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) return close();
      var b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
      act(b.getAttribute('data-a'), b);
    });
    sheet.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    sheet.addEventListener('input', function (e) {
      if (e.target.name === 'code') { var v = cleanCode(e.target.value); if (v !== e.target.value) e.target.value = v; st.code = v; checkCode(); }
      if (e.target.name === 'q') { st.q = e.target.value; paintCareers(); }
      if (e.target.name === 'show') st.showCode = e.target.checked;
      if (e.target.name && e.target.name.indexOf('g-') === 0) {
        var raw = e.target.value.replace(',', '.').replace(/[^0-9.]/g, ''), key = e.target.name.slice(2);
        if (raw !== e.target.value) e.target.value = raw;
        var max = st.route === 'basic' ? 20 : 150, n = Number(raw);
        if (raw !== '' && isFinite(n) && n <= max) st.scores[key] = n; else delete st.scores[key];
        e.target.toggleAttribute('aria-invalid', raw !== '' && !(n <= max));
        sheet.querySelector('[data-a="grades-next"]').disabled = !Object.keys(st.scores).length;
      }
      if (e.target.name === 'mail-grades') st.emailGrades = e.target.checked;
      if (e.target.name === 'mail-digest') st.emailDigest = e.target.checked;
    });
    sheet.addEventListener('submit', function (e) { e.preventDefault(); if (st.step === 'code' && st.match && st.match.track === st.route) go('career'); });
    addEventListener('universe-google-auth', function () { if (sheet.open && st.step === 'save') render(); });
  }
  function open(opts) {
    opts = opts || {};
    if (!sheet) build();
    st = draft(opts.existing || null);
    if (opts.route && (!st.route || opts.career)) st.route = opts.route;
    if (opts.career) { if (st.route === 'admission') st.route = 'basic'; st.careers = [opts.career]; st.step = 'code'; }
    summary().then(function (s) { (s.careers || []).forEach(function (c) { st.counts[c.career] = c; }); if (st.step === 'career') paintCareers(); }).catch(function () {});
    render();
    sheet.showModal();
    document.documentElement.classList.add('pz-lock');
    requestAnimationFrame(function () { sheet.classList.add('is-in'); });
    if (!opts.existing && googleUser()) mine().then(function (m) { if (m && sheet.open && st.step === 'route') { var r = st.route; st = draft(m); if (opts.route && r) st.route = r; render(); } }).catch(function () {});
  }
  function close() {
    if (!sheet || !sheet.open) return;
    sheet.classList.remove('is-in');
    document.documentElement.classList.remove('pz-lock');
    setTimeout(function () { if (!sheet.classList.contains('is-in')) sheet.close(); }, reduced ? 0 : 260);
  }
  function go(step) { st.dir = ORDER[step] >= ORDER[st.step] ? 1 : -1; st.step = step; st.error = ''; render(); }
  function act(a, b) {
    var steps = stepsFor(st.route), i = steps.indexOf(st.step);
    if (a === 'close') return close();
    if (a === 'back') return i > 0 ? go(steps[i - 1]) : close();
    if (a === 'route') {
      var r = b.getAttribute('data-v');
      if (r !== st.route) { if ((r === 'admission') !== (st.route === 'admission')) st.careers = []; if (r === 'admission') st.code = ''; st.match = null; }
      st.route = r; return go(stepsFor(r)[1]);
    }
    if (a === 'switch-track') { st.route = st.match.track; return go('career'); }
    if (a === 'to-career') { st.manual = false; st.scores = {}; return go('career'); }
    if (a === 'manual') { st.manual = true; return go('grades'); }
    if (a === 'grades-next') return go('career');
    if (a === 'pick') return pick(b.getAttribute('data-v'));
    if (a === 'unpick') { st.careers.splice(Number(b.getAttribute('data-i')), 1); return paintCareers(); }
    if (a === 'to-save') return go('save');
    if (a === 'save') return save();
    if (a === 'done') { close(); var row = document.querySelector('.pz-row.is-mine'); if (row) row.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); }
  }
  function pick(career) {
    if (st.route !== 'admission') { st.careers = [career]; return go('save'); }
    var at = st.careers.indexOf(career);
    if (at >= 0) st.careers.splice(at, 1);
    else if (st.careers.length < 3 && (!st.careers.length || facultyOf(st.careers[0]) === facultyOf(career))) st.careers.push(career);
    paintCareers();
  }

  function render() {
    var steps = stepsFor(st.route || 'pre'), i = steps.indexOf(st.step);
    sheet.querySelector('.pz-dots').innerHTML = steps.map(function (s, k) { return '<li' + (k < i ? ' data-done' : k === i ? ' data-now' : '') + '></li>'; }).join('');
    sheet.querySelector('[data-a="back"]').style.visibility = i > 0 && st.step !== 'done' ? '' : 'hidden';
    var html = ({ route: viewRoute, code: viewCode, grades: viewGrades, career: viewCareer, save: viewSave, done: viewDone })[st.step]();
    var stage = sheet.querySelector('.pz-stage'), pane = document.createElement('div');
    pane.className = 'pz-pane'; pane.innerHTML = html;
    pane.style.setProperty('--dx', (st.dir * 14) + 'px');
    stage.replaceChildren(pane);
    var f = pane.querySelector('[autofocus]');
    if (f && !matchMedia('(pointer: coarse)').matches) f.focus({ preventScroll: true }); else sheet.querySelector('.pz-sheet-in').focus({ preventScroll: true });
    if (st.step === 'code') checkCode();
    if (st.step === 'career') paintCareers();
    if (st.step === 'save' && !googleUser()) setTimeout(function () { var h = sheet.querySelector('[data-google-signin]'); if (h && auth()) { h.dataset.gsiWidth = String(Math.min(360, h.clientWidth || 300)); auth().open(h); } }, 0);
  }
  function viewRoute() {
    return '<h2 class="pz-h" id="pz-title">¿Cómo postulas?</h2><div class="pz-options">' + Object.keys(ROUTES).map(function (k) {
      return '<button type="button" class="pz-option" data-a="route" data-v="' + k + '" aria-pressed="' + (st.route === k) + '"><span><b>' + ROUTES[k].label + '</b><small>' + ROUTES[k].sub + '</small></span>' + ICON.chev + '</button>';
    }).join('') + '</div>';
  }
  function viewCode() {
    return '<h2 class="pz-h" id="pz-title">Tu código</h2><form class="pz-form" novalidate><label class="pz-field"><span class="pz-sr">Código CEPREUNI</span>' +
      '<input name="code" class="pz-code" value="' + esc(st.code) + '" placeholder="2620001B" maxlength="12" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="next" autofocus></label>' +
      '<div class="pz-match" aria-live="polite"></div><button type="button" class="pz-btn pz-primary" data-a="to-career" disabled>Continuar</button></form>';
  }
  function checkCode() {
    var box = sheet.querySelector('.pz-match'), next = sheet.querySelector('[data-a="to-career"]');
    if (!box) return;
    st.match = null; next.disabled = true; next.hidden = false;
    if (st.code.length < 6) { box.innerHTML = ''; return; }
    box.innerHTML = '<p class="pz-muted">Buscando…</p>';
    var code = st.code;
    rankData().then(function (data) {
      if (code !== st.code || st.step !== 'code') return;
      var m = findCode(data, code);
      st.match = m;
      if (!m) { box.innerHTML = '<p class="pz-err">No aparece en el ranking 2027-1.</p><button type="button" class="pz-btn pz-primary" data-a="manual">Agregar con mis notas</button>'; next.hidden = true; return; }
      var tr = m.track === 'basic' ? 'Ciclo Básico' : 'Pre ' + (m.sede || 'Lima');
      if (m.track !== st.route) {
        box.innerHTML = '<div class="pz-who is-warn"><b>' + esc(m.name) + '</b><small>' + esc(tr) + '</small></div><button type="button" class="pz-btn" data-a="switch-track">Cambiar a ' + (m.track === 'basic' ? 'Básico' : 'Pre') + '</button>';
        return;
      }
      box.innerHTML = '<div class="pz-who"><span class="pz-ok">' + ICON.check + '</span><span><b>' + esc(m.name) + '</b><small>' + esc(tr) + '</small></span></div>';
      next.disabled = false;
    }).catch(function () { box.innerHTML = '<p class="pz-err">Sin conexión con el ranking. Inténtalo de nuevo.</p>'; });
  }
  function viewGrades() {
    var max = st.route === 'basic' ? 20 : 150;
    // las notas de exámenes que ya no se piden se descartan
    var keys = publishedExams(st.route).map(function (e) { return e[0]; });
    Object.keys(st.scores).forEach(function (k) { if (keys.indexOf(k) < 0) delete st.scores[k]; });
    return '<h2 class="pz-h" id="pz-title">Tus notas</h2><p class="pz-muted">Código <span class="pz-mono">' + esc(st.code) + '</span> · sobre ' + max + '</p><div class="pz-grades">' +
      publishedExams(st.route).map(function (e, i) {
        var v = st.scores[e[0]];
        return '<label class="pz-grade"><span>' + esc(e[1]) + '</span><input name="g-' + e[0] + '" inputmode="decimal" autocomplete="off" placeholder="—" maxlength="7" value="' + (v == null ? '' : esc(v)) + '"' + (i ? '' : ' autofocus') + '></label>';
      }).join('') + '</div><button type="button" class="pz-btn pz-primary" data-a="grades-next"' + (Object.keys(st.scores).length ? '' : ' disabled') + '>Continuar</button>';
  }
  function viewCareer() {
    var multi = st.route === 'admission';
    return '<h2 class="pz-h" id="pz-title">' + (multi ? 'Tus carreras' : '¿A qué carrera postulas?') + '</h2>' +
      (multi ? '<ol class="pz-chosen" aria-label="Elegidas"></ol>' : '') +
      '<label class="pz-search">' + ICON.search + '<span class="pz-sr">Buscar carrera</span><input type="search" name="q" value="' + esc(st.q) + '" placeholder="Busca una carrera" autocomplete="off" autofocus></label>' +
      '<div class="pz-careers" role="list"></div>' +
      (multi ? '<div class="pz-dock"><button type="button" class="pz-btn pz-primary" data-a="to-save" disabled>Continuar</button></div>' : '');
  }
  function countFor(career) {
    var c = st.counts[career]; if (!c) return 0;
    return st.route === 'pre' ? c.ceprePre : c.admissionFirst;
  }
  function paintCareers() {
    var list = sheet.querySelector('.pz-careers'); if (!list) return;
    var multi = st.route === 'admission', lock = multi && st.careers.length ? facultyOf(st.careers[0]) : '';
    var ws = fold(st.q).split(/\s+/).filter(Boolean);
    var html = '', keys = Object.keys(FACULTIES);
    if (lock) keys = [lock].concat(keys.filter(function (f) { return f !== lock; }));
    keys.forEach(function (f) {
      var items = FACULTIES[f][1].filter(function (c) { var t = fold(c + ' ' + f + ' ' + FACULTIES[f][0]); return ws.every(function (w) { return t.indexOf(w) !== -1; }); });
      if (!items.length) return;
      html += '<div class="pz-fac"><p class="pz-fac-h"><b>' + f + '</b>' + esc(FACULTIES[f][0]) + '</p>' + items.map(function (c) {
        var at = st.careers.indexOf(c), off = multi && lock && lock !== f, n = countFor(c);
        return '<button type="button" role="listitem" class="pz-career" data-a="pick" data-v="' + esc(c) + '" aria-pressed="' + (at >= 0) + '"' + (off ? ' disabled' : '') + '>' +
          '<span class="pz-pick">' + (at >= 0 ? (multi ? at + 1 : ICON.check) : '') + '</span><span class="pz-cn">' + esc(c) + '</span><span class="pz-cc" title="Postulantes registrados">' + (n ? int(n) : '') + '</span></button>';
      }).join('') + '</div>';
    });
    list.innerHTML = html || '<p class="pz-muted pz-empty">Sin resultados</p>';
    if (multi) {
      sheet.querySelector('.pz-chosen').innerHTML = [0, 1, 2].map(function (k) {
        var c = st.careers[k];
        return c ? '<li><span>' + (k + 1) + '</span><b>' + esc(c) + '</b><button type="button" class="pz-icon" data-a="unpick" data-i="' + k + '" aria-label="Quitar ' + esc(c) + '">' + ICON.x + '</button></li>' : '<li class="is-empty"><span>' + (k + 1) + '</span><b>' + (k ? 'Opcional' : 'Primera opción') + '</b></li>';
      }).join('');
      sheet.querySelector('[data-a="to-save"]').disabled = !st.careers.length;
    }
  }
  function viewSave() {
    var u = googleUser(), cepre = st.route !== 'admission';
    var rows = '<div class="pz-review"><p><span>Modalidad</span><b>' + ROUTES[st.route].label + '</b></p>' +
      (cepre ? '<p><span>Código</span><b class="pz-mono">' + esc(st.code) + '</b></p>' : '') +
      (cepre && st.manual ? '<p><span>Notas propias</span><b>' + Object.keys(st.scores).length + '</b></p>' : '') +
      st.careers.map(function (c, k) { return '<p><span>' + (st.careers.length > 1 ? (k + 1) + '.ª opción' : 'Carrera') + '</span><b>' + esc(c) + '</b></p>'; }).join('') + '</div>';
    var sw = function (name, on, label, sub) { return '<label class="pz-switch"><span><b>' + label + '</b><small>' + sub + '</small></span><input type="checkbox" name="' + name + '"' + (on ? ' checked' : '') + '><i aria-hidden="true"></i></label>'; };
    var show = '<div class="pz-switches">' + (cepre ? sw('show', st.showCode, 'Mostrar mi código', 'En la lista de tu carrera, en Ranking') + sw('mail-grades', st.emailGrades, 'Correo con mis notas', 'Cada vez que salga una evaluación') : '') +
      sw('mail-digest', st.emailDigest, 'Resumen semanal', 'Cuántos postulan a tu carrera') + '</div>';
    var foot = u
      ? '<p class="pz-acct">' + esc(u.email) + '</p><button type="button" class="pz-btn pz-primary" data-a="save"' + (st.saving ? ' disabled' : '') + '>' + (st.saving ? 'Guardando…' : 'Guardar') + '</button>'
      : '<div class="pz-gsi" data-google-signin data-gsi-text="continue_with" data-gsi-shape="pill" data-gsi-theme="filled_black"><div data-google-signin-slot></div></div>';
    return '<h2 class="pz-h" id="pz-title">Confirma</h2>' + rows + show + '<p class="pz-err" role="alert">' + esc(st.error) + '</p>' + foot;
  }
  function viewDone() {
    return '<div class="pz-done"><span class="pz-ok is-big">' + ICON.check + '</span><h2 class="pz-h" id="pz-title">Listo</h2><p class="pz-muted">' + esc(st.careers[0]) + '</p><button type="button" class="pz-btn pz-primary" data-a="done">Ver mi carrera</button></div>';
  }
  function save() {
    if (!googleUser()) return render();
    st.saving = true; st.error = ''; render();
    var body = st.route === 'admission'
      ? { route: 'admission', cycle: '2027-1', faculty: facultyOf(st.careers[0]), careers: st.careers, emailDigest: st.emailDigest }
      : { route: 'cepreuni', cycle: '2027-1', cepreTrack: st.route, code: st.code, careers: st.careers.slice(0, 1), showCode: st.showCode, emailGrades: st.emailGrades, emailDigest: st.emailDigest, scores: st.manual ? st.scores : undefined };
    auth().siteApi('/ranking-survey-2027-1', 'PUT', body).then(function (r) {
      if (!r || !r.ok || !r.survey) throw new Error('save_not_confirmed');
      mineP = Promise.resolve(r.survey); mineKey = String(googleUser().id || googleUser().email);
      summary(true);
      try { localStorage.setItem('universe_ranking_survey_2027_1_complete', 'yes'); } catch (e) {}
      dispatchEvent(new CustomEvent('universe-postulacion', { detail: r.survey }));
      st.saving = false; st.dir = 1; st.step = 'done'; render();
    }).catch(function (e) {
      st.saving = false; st.error = ERRORS[e.message] || 'No se pudo guardar. Inténtalo de nuevo.'; render();
    });
  }

  /* ---------- tarjeta “tu carrera” ---------- */
  function mineCard(root, s, survey, opts) {
    opts = opts || {};
    if (!survey) {
      root.innerHTML = '<div class="pz-me is-empty"><div><p class="pz-k">Postulación 2027-1</p><h3 class="pz-me-h">¿A qué carrera postulas?</h3></div><button type="button" class="pz-btn pz-primary" data-pz-open>Elegir mi carrera</button></div>';
      return;
    }
    var first = survey.careers[0] || '', row = (s && s.careers || []).filter(function (c) { return c.career === first; })[0] || {};
    var chips = [], cepre = survey.route === 'cepreuni';
    if (cepre && survey.cepreTrack === 'pre') {
      chips.push('<span><b>' + int(row.ceprePre) + '</b> postulantes</span>');
      var map = standings('pre'), mineEntry = [survey.code, 'pre', survey.manual ? survey.scores : null], me = entryAvg(mineEntry, map);
      if (me != null) {
        var entries = (row.codes || []).filter(function (x) { return x[1] === 'pre' && x[0] !== survey.code; }).concat([mineEntry]);
        var avgs = entries.map(function (x) { return entryAvg(x, map); }).filter(function (v) { return v != null; });
        var pos = avgs.filter(function (v) { return v > me; }).length + 1;
        chips.unshift('<span><b>' + pos + '.º</b> de ' + avgs.length + ' con código</span>');
      }
    } else chips.push('<span><b>' + int(row.admissionFirst) + '</b> la eligen primero</span>');
    root.innerHTML = '<div class="pz-me"><div class="pz-me-main"><p class="pz-k">' + esc(trackName(survey)) + (cepre ? ' · <span class="pz-mono">' + esc(survey.code) + '</span>' : '') + '</p>' +
      '<h3 class="pz-me-h">' + esc(first) + '</h3>' + (survey.careers.length > 1 ? '<p class="pz-me-alt">' + survey.careers.slice(1).map(function (c, k) { return (k + 2) + '. ' + esc(c); }).join(' · ') + '</p>' : '') +
      '<p class="pz-me-stats">' + chips.join('') + '</p></div><div class="pz-me-act">' + (opts.link ? '<a class="pz-btn" href="' + opts.link + '">Ver lista</a>' : '') + '<button type="button" class="pz-btn" data-pz-open>Cambiar</button></div></div>';
  }
  function mountMine(root, opts) {
    var last = null;
    function paint() {
      Promise.all([summary().catch(function () { return null; }), mine().catch(function () { return null; })]).then(function (v) { last = v[1]; mineCard(root, v[0], v[1], opts); });
    }
    root.addEventListener('click', function (e) { if (e.target.closest('[data-pz-open]')) open({ existing: last, route: opts && opts.route }); });
    addEventListener('universe-google-auth', paint);
    addEventListener('universe-postulacion', paint);
    root.innerHTML = '<div class="pz-me is-loading" aria-hidden="true"><i></i><i></i></div>';
    paint();
  }

  /* ---------- tablero por carrera ---------- */
  function mountBoard(root, opts) {
    opts = opts || {};
    var view = opts.view || 'pre', q = '', openCareer = '', limit = opts.limit || 0, data = null, me = null, painted = false;
    root.classList.add('pz');
    root.innerHTML = '<div class="pz-me-slot"></div>' +
      '<div class="pz-bar"><div class="pz-seg" role="group" aria-label="Modalidad"><button type="button" data-v="pre">CEPRE · Pre <b></b></button><button type="button" data-v="ord">Ordinario <b></b></button></div>' +
      '<label class="pz-search">' + ICON.search + '<span class="pz-sr">Buscar carrera o código</span><input type="search" placeholder="Carrera o código" autocomplete="off" spellcheck="false"></label></div>' +
      '<ol class="pz-list"><li class="pz-skel"></li><li class="pz-skel"></li><li class="pz-skel"></li><li class="pz-skel"></li></ol><button type="button" class="pz-more" hidden></button><p class="pz-foot"></p>';
    mountMine(root.querySelector('.pz-me-slot'), { route: view === 'ord' ? 'admission' : '' });
    var list = root.querySelector('.pz-list'), input = root.querySelector('input[type=search]'), more = root.querySelector('.pz-more');
    input.addEventListener('input', function () {
      q = input.value.trim();
      var code = cleanCode(q);
      if (code.length >= 8 && data) {
        var hit = (data.careers || []).filter(function (c) { return (c.codes || []).some(function (x) { return x[0] === code; }); })[0];
        if (hit) { openCareer = hit.career; var tr = (hit.codes.filter(function (x) { return x[0] === code; })[0] || [])[1]; view = tr === 'basic' ? 'ord' : 'pre'; }
      }
      paint();
    });
    root.querySelector('.pz-seg').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; view = b.getAttribute('data-v'); openCareer = ''; paint(); });
    more.addEventListener('click', function () { limit = 0; paint(); });
    list.addEventListener('click', function (e) {
      var add = e.target.closest('[data-pz-add]');
      if (add) return open({ existing: me, route: view === 'pre' ? 'pre' : 'basic', career: add.getAttribute('data-pz-add') });
      var h = e.target.closest('.pz-head'); if (!h) return;
      var c = h.parentNode.getAttribute('data-career');
      openCareer = openCareer === c ? '' : c; paint(c);
    });
    function count(c) { return view === 'pre' ? c.ceprePre : c.admissionFirst; }
    function codesHTML(c) {
      var track = view === 'pre' ? 'pre' : 'basic', map = standings(track) || {};
      var codes = (c.codes || []).filter(function (x) { return x[1] === track; }).map(function (x) {
        var r = map[x[0]] || {}; return { code: x[0], name: r.name || '', avg: entryAvg(x, map), manual: !!x[2] };
      }).sort(function (a, b) { return (b.avg == null ? -1 : b.avg) - (a.avg == null ? -1 : a.avg) || a.code.localeCompare(b.code); });
      var total = view === 'pre' ? c.ceprePre : c.admissionBasic, hidden = Math.max(0, total - codes.length), myCode = me && me.code;
      var stats = view === 'ord' ? '<p class="pz-stats"><span><b>' + int(c.admissionFirst) + '</b> 1.ª opción</span><span><b>' + int(c.admissionAny) + '</b> en cualquier opción</span><span><b>' + int(c.admissionBasic) + '</b> desde Básico</span></p>' : '';
      var rows = codes.map(function (r, i) {
        return '<li' + (r.code === myCode ? ' class="is-me"' : '') + '><span class="pz-pos">' + (i + 1) + '</span><span class="pz-mono">' + esc(r.code) + '</span><span class="pz-nm">' + (r.manual ? '<em class="pz-tag">Notas propias</em>' : esc(r.name)) + '</span><span class="pz-avg">' + (r.avg == null ? '—' : r.avg.toFixed(2)) + '</span></li>';
      }).join('');
      return stats + (rows ? '<ol class="pz-codes">' + rows + '</ol>' : '') + (hidden ? '<p class="pz-muted pz-hidden">' + (codes.length ? '+ ' : '') + int(hidden) + (hidden === 1 ? ' registro sin código público' : ' registros sin código público') + '</p>' : '') +
        (!total && view === 'pre' ? '<p class="pz-muted pz-hidden">Aún nadie la registra.</p>' : '') +
        (me && me.careers && me.careers[0] === c.career ? '' : '<button type="button" class="pz-btn pz-add" data-pz-add="' + esc(c.career) + '">Agregar mi código</button>');
    }
    function paint(animateCareer) {
      if (!data) return;
      root.querySelectorAll('.pz-seg [data-v]').forEach(function (b) { var on = b.getAttribute('data-v') === view; b.setAttribute('aria-pressed', String(on)); b.querySelector('b').textContent = int(b.getAttribute('data-v') === 'pre' ? data.totals.ceprePre : data.totals.admission); });
      var ws = fold(q).split(/\s+/).filter(Boolean), code = cleanCode(q);
      var rows = (data.careers || []).filter(function (c) {
        if (!ws.length) return true;
        var t = fold(c.career + ' ' + c.faculty); if (ws.every(function (w) { return t.indexOf(w) !== -1; })) return true;
        return code.length >= 4 && (c.codes || []).some(function (x) { return x[0].indexOf(code) === 0; });
      }).sort(function (a, b) { return count(b) - count(a) || a.career.localeCompare(b.career, 'es'); });
      var max = Math.max.apply(null, rows.map(count).concat([1]));
      var shown = limit && !q ? rows.slice(0, limit) : rows;
      var myCareer = me && me.careers && me.careers[0];
      list.innerHTML = shown.length ? shown.map(function (c, i) {
        var n = count(c), on = openCareer === c.career;
        return '<li class="pz-row' + (c.career === myCareer ? ' is-mine' : '') + '" data-career="' + esc(c.career) + '" style="--i:' + Math.min(i, 12) + '">' +
          '<button type="button" class="pz-head" aria-expanded="' + on + '"><span class="pz-rank">' + (i + 1) + '</span><span class="pz-name"><b>' + esc(c.career) + '</b><small>' + esc(c.faculty) + '</small></span>' +
          '<span class="pz-n">' + int(n) + '</span><span class="pz-meter" aria-hidden="true"><i style="transform:scaleX(' + (n / max).toFixed(3) + ')"></i></span>' + ICON.chev + '</button>' +
          (on ? '<div class="pz-body' + (animateCareer === c.career ? ' is-enter' : '') + '">' + codesHTML(c) + '</div>' : '') + '</li>';
      }).join('') : '<li class="pz-muted pz-empty">Sin resultados</li>';
      more.hidden = !(limit && !q && rows.length > limit);
      more.textContent = 'Ver las ' + rows.length + ' carreras';
      if (!painted) { painted = true; if (!reduced) list.classList.add('is-first'); }
      else list.classList.remove('is-first');
      root.querySelector('.pz-foot').textContent = int(data.totals.all) + ' registros · actualizado ' + new Date(data.updatedAt).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
    }
    function load(force) {
      return Promise.all([summary(force), mine().catch(function () { return null; })]).then(function (v) { data = v[0]; me = v[1]; paint(); })
        .catch(function () { if (!data) list.innerHTML = '<li class="pz-muted pz-empty">No se pudo cargar. <button type="button" class="pz-link">Reintentar</button></li>'; });
    }
    list.addEventListener('click', function (e) { if (e.target.closest('.pz-link')) load(true); });
    addEventListener('universe-postulacion', function (e) { me = e.detail; openCareer = me.careers[0]; view = me.route === 'admission' || me.cepreTrack === 'basic' ? 'ord' : 'pre'; load(true); });
    addEventListener('universe-google-auth', function () { load(false); });
    var timer = setInterval(function () { if (!document.hidden) load(true); }, 60000);
    load(false);
    return { refresh: function () { return load(true); }, stop: function () { clearInterval(timer); } };
  }

  window.UniversePostulacion = { open: open, summary: summary, mine: mine, mountBoard: mountBoard, mountMine: mountMine, faculties: FACULTIES, careers: CAREERS };
})();
