// shortcut: Cloudflare Pages can keep serving the deleted page from its asset cache for days; this forces the 404.
// Delete this file and the two /unitalk lines in _routes.json after 2027-01-15.
export async function onRequest({ request, env }) {
  const page = await env.ASSETS.fetch(new URL('/pagina-eliminada', request.url));
  return new Response(page.body, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
