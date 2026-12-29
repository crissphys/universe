// Lector de resúmenes: todas las páginas seguidas. Cada página del PDF se dibuja al acercarse a la pantalla y se suelta al alejarse, para no llenar la memoria del teléfono.
let lib; const pdfjs = () => lib ||= import('./lib/pdfjs/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = new URL('./lib/pdfjs/pdf.worker.min.mjs', import.meta.url).href; return m; }).catch(e => { lib = null; throw e; });
const el = (t, c, p) => Object.assign(document.createElement(t), {className: c || ''}, p);
// o: {url, pdf, poster, ratio, hd, alt, ready(), fail()} → {destroy}
export function reader(host, o) {
  let on = true, task, io, wait; const pages = [], done = () => { host.removeAttribute('aria-busy'); o.ready(); }, first = el('div', 'page'), pic = el('img', '', {alt: '', decoding: 'async'});
  host.replaceChildren(first); host.setAttribute('aria-busy', 'true'); first.style.aspectRatio = o.ratio; if (o.poster) { pic.src = o.poster; first.append(pic); } // la vista previa ocupa el sitio mientras carga
  if (!o.pdf) {
    const img = el('img', 'ready', {alt: o.alt, decoding: 'async'}); let tried = !o.hd; img.onload = () => { if (!on) return; first.style.aspectRatio = ''; first.classList.add('ready'); first.replaceChildren(img); done(); }; img.onerror = () => { if (!tried) { tried = true; img.src = o.url; } else if (on) { host.removeAttribute('aria-busy'); o.fail(); } }; img.src = o.hd || o.url;
    return {destroy() { on = false; }};
  }
  if (o.hd) { const hi = new Image(); hi.onload = () => { if (on) pic.src = hi.src; }; hi.src = o.hd; }
  const drop = p => { p.job?.cancel(); p.job = null; if (p.cv) { p.cv.width = p.cv.height = 0; p.cv.remove(); p.cv = null; p.el.classList.remove('ready'); } };
  async function draw(p) {
    const w = p.el.clientWidth; if (!on || !w || p.job || p.cv && p.w === w) return;
    try {
      const pg = await p.doc.getPage(p.n); if (!on || p.job) return; const a = pg.getViewport({scale: 1}), v = pg.getViewport({scale: w * Math.min(devicePixelRatio || 1, 2) / a.width}), cv = el('canvas', '', {width: Math.floor(v.width), height: Math.floor(v.height), ariaLabel: `Página ${p.n}`, role: 'img'}); p.el.style.aspectRatio = `${a.width} / ${a.height}`;
      p.job = pg.render({canvasContext: cv.getContext('2d', {alpha: false}), viewport: v}); await p.job.promise; p.job = null; if (!on) return; p.cv?.remove(); p.cv = cv; p.w = w; p.el.prepend(cv); p.el.classList.add('ready');
    } catch { p.job = null; }
  }
  const resize = () => { clearTimeout(wait); wait = setTimeout(() => pages.forEach(p => p.cv && draw(p)), 200); };
  (async () => {
    try {
      const L = await pdfjs(); if (!on) return; task = L.getDocument({url: o.url, disableAutoFetch: true, rangeChunkSize: 262144, isEvalSupported: false}); const doc = await task.promise, a = (await doc.getPage(1)).getViewport({scale: 1}); if (!on) return;
      for (let n = 1; n <= doc.numPages; n++) { const x = n === 1 ? first : el('div', 'page'); x.style.aspectRatio = `${a.width} / ${a.height}`; x.dataset.n = n; x.append(el('span', 'page-n', {textContent: `${n} / ${doc.numPages}`})); if (n > 1) host.append(x); pages.push({el: x, n, doc}); }
      io = new IntersectionObserver(l => l.forEach(e => (e.isIntersecting ? draw : drop)(pages[e.target.dataset.n - 1])), {rootMargin: '150% 0px'}); pages.forEach(p => io.observe(p.el)); addEventListener('resize', resize); done();
    } catch { if (on) { host.removeAttribute('aria-busy'); o.fail(); } }
  })();
  return {destroy() { on = false; clearTimeout(wait); removeEventListener('resize', resize); io?.disconnect(); pages.forEach(drop); task?.destroy(); }};
}
// Vista previa de lo que se sube: la primera página o la foto, a 360 px de ancho. Devuelve {blob, r: '360:497'} o null.
export async function snapshot(file, pdf) {
  try {
    let src, w, h; if (pdf) { if (file.size > 80 * 2 ** 20) return null; const d = await (await pdfjs()).getDocument({data: await file.arrayBuffer(), isEvalSupported: false}).promise, pg = await d.getPage(1), v = pg.getViewport({scale: 720 / pg.getViewport({scale: 1}).width}); src = el('canvas', '', {width: w = Math.floor(v.width), height: h = Math.floor(v.height)}); await pg.render({canvasContext: src.getContext('2d', {alpha: false}), viewport: v}).promise; d.destroy(); }
    else { src = await createImageBitmap(file); w = src.width; h = src.height; }
    const cut = Math.min(h, w * 3), c = el('canvas', '', {width: 360, height: Math.max(1, Math.round(cut * 360 / w))}), g = c.getContext('2d', {alpha: false}); g.fillStyle = '#fff'; g.fillRect(0, 0, 360, c.height); g.drawImage(src, 0, 0, w, cut, 0, 0, 360, c.height);
    const blob = t => new Promise(ok => c.toBlob(ok, t, t === 'image/webp' ? .62 : .72)); let b = await blob('image/webp'); if (b?.type !== 'image/webp') b = await blob('image/jpeg'); return b && {blob: b, r: `360:${c.height}`};
  } catch { return null; }
}
