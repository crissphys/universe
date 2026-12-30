// Enlace de un reto: la misma app, con la vista previa de ese reto para WhatsApp y las demás redes.
import {lee, previa} from '../../../app/enlace.js';
export async function onRequestGet({request, env}) {
  const u = new URL(request.url), r = lee(u), page = await env.ASSETS.fetch(new URL('/app/', u)); if (!r) return page;
  const {t, d, img} = previa(r), T = {'og:type': 'website', 'og:site_name': 'UNIverse', 'og:locale': 'es_PE', 'og:url': u.origin + u.pathname + u.search, 'og:title': t, 'og:description': d, 'og:image': u.origin + img, 'og:image:type': 'image/png', 'og:image:width': '1000', 'og:image:height': '524', 'og:image:alt': d};
  const at = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const out = new HTMLRewriter().on('title', {element: e => { e.setInnerContent(t); }})
    .on('head', {element: e => { e.append(Object.entries(T).map(([k, v]) => `<meta property="${k}" content="${at(v)}">`).join('') + `<meta name="description" content="${at(d)}"><meta name="twitter:card" content="summary_large_image">`, {html: true}); }}).transform(page);
  return new Response(out.body, {headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin'}});
}
