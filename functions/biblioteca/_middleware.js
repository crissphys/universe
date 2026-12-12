// Link previews for shared books on the galaxy catalog pages: /biblioteca/<catalog>/?libro=<id>
// WhatsApp/Facebook/Telegram do not run JS, so the book's title and cover go into the HTML here.

// folder -> page name (and platform.json key when it differs), as in each page's <body data-*>
const PAGES = {
  lumbreras: ['Lumbreras'], cuzcano: ['Cuzcano'], universe: ['Editorial Universe'], amautas: ['Amautas'],
  manhattan: ['Manhattan'], rubinos: ['Rubiños'], rodo: ['Rodo'], librosuniversitarios: ['Libros universitarios', 'college'],
  literatura: ['Literatura'], pamer: ['Pamer'], sanmarcos: ['San Marcos'], trilce: ['Trilce'], megabyte: ['Megabyte'],
  delta: ['Delta'], mir: ['MIR Moscú'], moshera: ['Moshera'], editoriales: ['Otras editoriales'], cursos: ['Libros por curso'],
  'autor/chang': ['Raymond Chang', 'chang'], 'autor/zemansky': ['Mark W. Zemansky', 'zemansky'], 'autor/stewart': ['James Stewart', 'stewart'], 'autor/venero': ['Jesús Armando Venero', 'venero']
};

// Authors moved from the university books to their own pages; old shared links follow them.
// RENAMED: files that were re-uploaded (old id -> new id)
const RENAMED = { '1AqqyMbruo': '1G1jZDBeNf', '12Rv_sW6SV': '1ocfQVxH8g', '1QtDr5dI3E': '1WT20BHxOp', '1CDdLsEhC5': '1RFhAfM-u_',
  '1uIpUu9gnl': '1GUKN8749N', '18GjlZcu5G': '1uq9Q3jiUr', '18Ui_Wr5j0': '1y1xDUFehb', '1G6Du8Uqrc': '1KuN2yYmy4' };

const bookId = (b, i, seen) => {
  let id = ((b.url.match(/\/d\/([\w-]+)/) || b.url.match(/[?&]id=([\w-]+)/) || [, String(i)])[1]).slice(0, 10);
  if (seen.has(id)) id += '-' + i;
  seen.add(id);
  return id;
};

class Attr {
  constructor(attr, value) { this.attr = attr; this.value = value; }
  element(el) { el.setAttribute(this.attr, this.value); }
}
class Text {
  constructor(value) { this.value = value; }
  element(el) { el.setInnerContent(this.value); }
}
class Append {
  constructor(html) { this.html = html; }
  element(el) { el.append(this.html, { html: true }); }
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const wanted = url.searchParams.get('libro');
  const cat = (url.pathname.match(/^\/biblioteca\/([a-z]+|autor\/[a-z]+)\/?(index\.html)?$/) || [])[1];
  if (!wanted || !Object.hasOwn(PAGES, cat) || request.method !== 'GET') return next();
  const [name, key = cat] = PAGES[cat];

  const page = await next();
  try {
    const asset = path => env.ASSETS.fetch(new URL(path, url.origin)).then(r => r.json());
    const [data, manifest] = await Promise.all([asset('/universe-ui/data/platform.json'), asset(`/biblioteca/${cat}/covers/manifest.json`)]);
    const seen = new Set();
    const list = data.catalogs[key].filter(b => b && b.url && !b.upcoming);
    const book = list.find((b, i) => bookId(b, i, seen) === wanted);
    if (!book) {
      if (cat !== 'librosuniversitarios') return page;
      const id = RENAMED[wanted] || wanted;
      const author = ['chang', 'zemansky', 'stewart'].find(a => { const ids = new Set(); return data.catalogs[a].some((b, i) => bookId(b, i, ids) === id); });
      return author ? Response.redirect(`${url.origin}/biblioteca/autor/${author}/?libro=${encodeURIComponent(id)}`, 302) : page;
    }

    const covers = manifest.covers || {};
    const thumb = covers[book.image];
    const did = (book.drivePreview || /\.svg$|drive\.google\.com\/thumbnail/.test(book.image)) && (book.url.match(/\/d\/([\w-]+)/) || [])[1];
    // first-page covers (covers/drive/<id>) have no -og.jpg; their 480w WebP is the preview image
    const image = thumb
      ? `${url.origin}/biblioteca/${cat}/covers/${encodeURI(thumb.t)}-og.jpg`
      : did && covers[did] ? `${url.origin}/biblioteca/${cat}/covers/${covers[did].t}-480.webp`
      : did ? `https://drive.google.com/thumbnail?id=${did}&sz=w600` : new URL(book.image, url.origin).href;
    const title = `${book.title} · ${name}`;
    const desc = [book.series, book.catalog && book.catalog.charAt(0) + book.catalog.slice(1).toLowerCase()].filter(Boolean).join(' · ');
    const share = `${url.origin}/biblioteca/${cat}/?libro=${encodeURIComponent(wanted)}`;
    const tags = [
      ['og:type', 'book'], ['og:site_name', 'UNIverse to Study'], ['og:title', title], ['og:description', desc],
      ['og:url', share], ['og:image', image], ['og:image:alt', `Portada de ${book.title}`]
    ].map(([p, c]) => `<meta property="${p}" content="${esc(c)}">`).join('') +
      `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${esc(image)}">`;

    const res = new HTMLRewriter()
      .on('meta[property^="og:"]', { element: el => el.remove() }) // page-level preview tags give way to the book's
      .on('title', new Text(title))
      .on('meta[name="description"]', new Attr('content', desc))
      .on('head', new Append(tags))
      .transform(page);
    const headers = new Headers(res.headers);
    headers.set('Cache-Control', 'public, max-age=300');
    return new Response(res.body, { status: res.status, headers });
  } catch {
    return page;
  }
}
