/* Anuncios fijos: cada <aside class="ad"> pide el suyo solo al acercarse y estar visible. */
(function () {
  var slots = document.querySelectorAll('.ad'), loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true; s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1237378560312131';
    s.onerror = function () { slots.forEach(function (a) { a.hidden = true; }); };
    document.head.appendChild(s);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      /* la clase se pone aquí: push() toma el primer .adsbygoogle libre, y uno en una vista oculta mide 0 */
      e.target.querySelector('ins').className = 'adsbygoogle';
      load();
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    });
  }, { rootMargin: '600px 0px' });
  slots.forEach(function (a) { io.observe(a); });
})();
