/* UNIverse · idioma y tema compartidos. Con data-solo-idioma en la etiqueta solo se aplica el idioma.

   IDIOMA. La página se escribe en español y se traduce en el navegador con assets/i18n/<idioma>.json, que genera
   tools/i18n/build.py desde tools/i18n/*.tsv. Lo que no está en el diccionario se queda en español.
   En las claves «#» es un número y «{}» cualquier texto; no se tocan fórmulas ni lo marcado translate="no". */
(function () {
  var root = document.documentElement;
  var LANGS = { es: ['es-419', 'Español', 'es-PE'], en: ['en', 'English', 'en-US'], pt: ['pt', 'Português', 'pt-BR'], de: ['de', 'Deutsch', 'de-DE'], fr: ['fr', 'Français', 'fr-FR'], it: ['it', 'Italiano', 'it-IT'], ja: ['ja', '日本語', 'ja-JP'], zh: ['zh-Hans', '简体中文', 'zh-CN'], 'zh-TW': ['zh-Hant', '繁體中文', 'zh-TW'] };
  var PACKS = [];
  function pick() {
    var saved = null; try { saved = localStorage.getItem('universe_lang'); } catch (e) {}
    if (LANGS[saved]) return saved;
    // los buscadores piden en inglés: deben indexar el original en español
    if (/bot|crawl|spider|slurp|mediapartners|google-|lighthouse/i.test(navigator.userAgent)) return 'es';
    // un equipo en inglés dentro del Perú suele ser de un postulante que lee en español
    try { if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'America/Lima') return 'es'; } catch (e) {}
    var n = navigator.languages || [navigator.language || 'es'];
    for (var i = 0; i < n.length; i++) {
      var c = String(n[i]); if (/^zh/i.test(c)) return /tw|hk|mo|hant/i.test(c) ? 'zh-TW' : 'zh';
      c = c.slice(0, 2).toLowerCase(); if (LANGS[c]) return c;
    }
    return 'en';
  }
  var lang = pick();
  root.lang = LANGS[lang][0]; root.dataset.lang = lang;

  function mountLang() {
    if (document.querySelector('.ut-lang, #lang-btn')) return;
    var w = document.createElement('label'), s = document.createElement('select'), c = document.createElement('span');
    w.className = 'ut-lang'; w.setAttribute('translate', 'no');
    c.textContent = { zh: '简', 'zh-TW': '繁' }[lang] || lang.toUpperCase(); c.setAttribute('aria-hidden', 'true');
    s.setAttribute('aria-label', lang === 'es' ? 'Idioma' : 'Language');
    for (var k in LANGS) { var o = new Option(LANGS[k][1], k, false, k === lang); o.lang = LANGS[k][0]; s.add(o); }
    s.addEventListener('change', function () { try { localStorage.setItem('universe_lang', s.value); } catch (e) {} location.reload(); });
    w.appendChild(c); w.appendChild(s);
    var slot = document.querySelector('header .top-actions') || document.querySelector('header.top .top-inner, header .top-inner');
    var th = slot && slot.querySelector('.ut-theme');
    // juntos en una sola pieza: la cabecera reparte el espacio entre sus hijos
    if (th) { var g = document.createElement('span'); g.className = 'ut-tools'; th.parentNode.insertBefore(g, th); g.appendChild(w); g.appendChild(th); }
    else if (slot) slot.appendChild(w);
    else { w.classList.add('float'); document.body.appendChild(w); }
  }
  // después del botón de tema, que se monta en el mismo evento
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(mountLang); }); else setTimeout(mountLang);
  if (lang === 'es') return;

  var css = document.createElement('style'); css.textContent = 'html[data-i18n-wait] body{visibility:hidden}'; document.head.appendChild(css);
  root.dataset.i18nWait = ''; var show = function () { delete root.dataset.i18nWait; }; setTimeout(show, 1500);

  var D = {}, RX = [], memo = new Map(), NUM = /\d+(?:[.,:]\d+)*/g, own = Object.prototype.hasOwnProperty;
  // los huecos van en orden; {2} pide uno concreto cuando el idioma cambia el orden
  function fill(out, caps) {
    var i = 0; return out.replace(/#|\{(\d?)\}/g, function (m, n) { return n ? caps[n - 1] : caps[i++]; });
  }
  // «21 dic. 2025», «31 de diciembre de 2026»
  var MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var FECHA = /^(\d{1,2}) (?:de )?(ene|feb|mar|abr|may|jun|jul|ago|set|sep|oct|nov|dic)([a-z]*)\.?(?: (?:de )?(\d{4}))?$/;
  function find(s) {
    if (own.call(D, s)) return D[s];
    var f = FECHA.exec(s);
    if (f) {
      var o = { day: 'numeric', month: f[3] ? 'long' : 'short', timeZone: 'UTC' }; if (f[4]) o.year = 'numeric';
      return new Date(Date.UTC(f[4] || 2024, MES.indexOf(f[2].replace('set', 'sep')), f[1])).toLocaleDateString(LANGS[lang][2], o);
    }
    var nums = [], k = s.replace(NUM, function (n) { nums.push(n); return '#'; });
    if (nums.length && own.call(D, k)) return fill(D[k], nums);
    if (s.length < 400) for (var i = 0; i < RX.length; i++) { var m = RX[i][0].exec(s); if (m) return fill(RX[i][1], m.slice(1).map(tr)); }
    for (var j = 0; j < 2; j++) { var sep = [' | ', ' · '][j]; if (s.indexOf(sep) > 0) return s.split(sep).map(tr).join(sep); }
    return s;
  }
  function tr(str) {
    if (!/[A-Za-zÀ-ÿ]/.test(str)) return str;
    if (memo.has(str)) return memo.get(str);
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(str), core = m[2].replace(/\s+/g, ' '), t = find(core), out = t === core ? str : m[1] + t + m[3];
    if (memo.size > 20000) memo.clear();
    memo.set(str, out); return out;
  }

  var SKIP = 'script,style,noscript,textarea,code,math-field,.katex,[translate="no"],[lang="es"],[data-hecho],[contenteditable]', ATTR = ['aria-label', 'placeholder', 'title', 'alt', 'label'];
  var mine = new WeakMap(); // lo que escribió el traductor, para no traducir dos veces
  function text(n) {
    var v = n.nodeValue; if (mine.get(n) === v) return;
    var t = tr(v); if (t === v) return;
    var p = n.parentNode; if (p && p.tagName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', p.value);
    mine.set(n, t); n.nodeValue = t;
  }
  function attrs(e) {
    for (var i = 0; i < ATTR.length; i++) {
      var a = ATTR[i], v = e.getAttribute(a); if (!v) continue;
      var d = mine.get(e) || {}; if (d[a] === v) continue;
      var t = tr(v); if (t !== v) { d[a] = t; mine.set(e, d); e.setAttribute(a, t); }
    }
  }
  function walk(n) {
    if (n.nodeType === 3) { if (n.parentElement && !n.parentElement.closest(SKIP)) text(n); return; }
    if (n.nodeType !== 1 || n.closest(SKIP)) return;
    attrs(n);
    var w = document.createTreeWalker(n, 5, { acceptNode: function (x) { return x.nodeType === 1 && x.matches(SKIP) ? 2 : 1; } }), x;
    while ((x = w.nextNode())) x.nodeType === 3 ? text(x) : attrs(x);
  }

  // fechas y avisos que las páginas piden en español
  ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString'].forEach(function (f) {
    var o = Date.prototype[f]; Date.prototype[f] = function (l, c) { return o.call(this, /^es/.test(l) ? LANGS[lang][2] : l, c); };
  });
  ['alert', 'confirm', 'prompt'].forEach(function (f) { var o = window[f]; window[f] = function (m, v) { return o.call(window, tr(String(m)), v); }; });
  var C2 = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (C2) { var ft = C2.fillText; C2.fillText = function (s) { var a = [].slice.call(arguments); if (typeof s === 'string') a[0] = tr(s); return ft.apply(this, a); }; }

  var get = function (p) { return fetch('/assets/i18n/' + lang + p + '.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }); };
  Promise.all([get('')].concat(PACKS.filter(function (p) { return location.pathname.indexOf('/' + p) === 0; }).map(function (p) { return get('/' + p.replace(/\//g, '-')); }))).then(function (all) {
    all.forEach(function (d) { for (var k in d) D[k] = d[k]; });
    for (var k in D) if (k.indexOf('{}') >= 0) RX.push([new RegExp('^' + k.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\}/g, '(.+?)').replace(/#/g, '(\\d+(?:[.,:]\\d+)*)') + '$'), D[k]]);
    // primero la plantilla más concreta
    RX.sort(function (a, b) { return b[0].source.length - a[0].source.length; });
    memo.clear(); walk(root);
    new MutationObserver(function (l) {
      l.forEach(function (m) {
        if (m.type === 'childList') [].forEach.call(m.addedNodes, function (n) { if (n.isConnected) walk(n); });
        else if (m.type === 'attributes') { if (!m.target.closest(SKIP)) attrs(m.target); }
        else walk(m.target);
      });
    }).observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
    show();
  });
  window.UT_I18N = { lang: lang, tr: tr };
})();

/* TEMA claro / oscuro. Se carga en el <head> sin defer para aplicar el tema antes del primer
   pintado; la elección se guarda en el equipo (universe_theme) y vale para todas las páginas. */
(function () {
  var root = document.documentElement, th = null, me = document.currentScript;
  if (me && me.hasAttribute('data-solo-idioma')) return;
  try { th = localStorage.getItem('universe_theme'); } catch (e) {}
  root.dataset.theme = th === 'light' ? 'light' : 'dark';

  function set(next) {
    root.classList.add('theming'); root.dataset.theme = next;
    setTimeout(function () { root.classList.remove('theming'); }, 400);
    try { localStorage.setItem('universe_theme', next); } catch (e) {}
  }
  // otra pestaña cambió el tema: esta lo sigue
  addEventListener('storage', function (e) { if (e.key === 'universe_theme' && (e.newValue === 'light' || e.newValue === 'dark')) root.dataset.theme = e.newValue; });

  function mount() {
    if (document.querySelector('.ut-theme, #theme-btn')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ut-theme';
    b.setAttribute('aria-label', root.lang && root.lang.slice(0, 2) === 'en' ? 'Toggle light or dark theme' : 'Cambiar tema claro u oscuro');
    b.innerHTML = '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
    b.addEventListener('click', function () { set(root.dataset.theme === 'light' ? 'dark' : 'light'); });
    var slot = document.querySelector('header .top-actions') || document.querySelector('header.top .top-inner, header .top-inner');
    if (slot) { var acct = slot.querySelector('.acct'); slot.insertBefore(b, acct && acct.parentNode === slot ? acct : null); }
    else { b.classList.add('float'); document.body.appendChild(b); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
