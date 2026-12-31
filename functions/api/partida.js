/* Partidas por internet de /juegos (ajedrez, michi y cuatro en línea), sin cuenta y sin Firebase: cada partida es un archivo chico en R2, partidas/<código>.
   POST {a: 'crea', i, j: juego, k: clave} · {a: 'busca', i, j, k} rival al azar · {a: 'une', i, k} · {a: 'mueve', i, k, g, n, m} · {a: 'otra', i, k, g} · {a: 'sale', i, k}
   GET ?i=&k=&g=&n=&b=&x=  espera hasta 20 s a que haya algo nuevo. Todo responde {i, j, yo, b: ya hay rival, x: el rival salió, g, m: [jugadas]}.
   Cada quien valida las reglas en su pantalla; aquí se cuida el turno, el orden y que nadie más entre. Los cambios llevan la versión leída: si dos escriben a la vez, el segundo vuelve a leer.
   Un código se puede volver a usar cuando su partida lleva dos días quieta, así los archivos viejos no se acumulan sin fin. */
const ID = /^[a-z0-9]{5}$/, CLAVE = /^[a-z0-9]{10}$/, MOV = {ajedrez: /^[a-h][1-8][a-h][1-8][qrbn]?$/, michi: /^[0-8]$/, cuatro: /^[0-6]$/}, MAX = {ajedrez: 600, michi: 9, cuatro: 42}, VIEJA = 2 * 864e5, VIVA = 3e4;
const json = (d, status = 200) => new Response(JSON.stringify(d), {status, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'}});
const RATE = new Map();
function limited(request, max) { const ip = request.headers.get('CF-Connecting-IP') || 'local', now = Date.now(); let h = RATE.get(ip); if (!h || now > h.reset) h = {n: 0, reset: now + 6e4}; h.n++; RATE.set(ip, h); if (RATE.size > 500) for (const [k, v] of RATE) if (now > v.reset) RATE.delete(k); return h.n > max; }
class No extends Error { constructor(c, s) { super(c); this.s = s; } }
export async function onRequest({request, env}) {
  const R2 = env.RESUMENES_BUCKET; if (!['GET', 'POST'].includes(request.method)) return json({error: 'method'}, 405); if (!R2) return json({error: 'sin_servidor'}, 503); if (limited(request, 120)) return json({error: 'rate'}, 429);
  const lee = async i => { const o = await R2.get('partidas/' + i); return o ? {v: await o.json(), e: o.etag} : null; };
  const pon = (i, v, e) => R2.put('partidas/' + i, JSON.stringify({...v, t: Date.now()}), {httpMetadata: {contentType: 'application/json'}, ...(e && {onlyIf: {etagMatches: e}})}); // null si alguien escribió antes
  const quien = (o, k) => k === o.a ? 0 : k === o.b ? 1 : -1, vista = (i, o, k) => ({i, j: o.j, yo: (quien(o, k) + o.g) % 2, b: !!o.b, x: o.x != null && o.x !== quien(o, k), g: o.g, m: o.m}); // en la partida g empieza quien la creó si g es par
  // Lee, cambia y guarda; f devuelve lo nuevo, o nada si no hay que guardar
  const cambia = async (i, k, f) => { for (let q = 0; q < 5; q++) { const z = await lee(i); if (!z) throw new No('no_existe', 404); const n = f(z.v); if (!n || await pon(i, n, z.e)) return vista(i, n || z.v, k); } throw new No('servidor', 503); };
  const mia = (o, k) => { const y = quien(o, k); if (y < 0) throw new No('ajeno', 403); return y; };
  try {
    if (request.method === 'GET') {
      const q = new URL(request.url).searchParams, i = q.get('i'), k = q.get('k'), g = +q.get('g'), n = +q.get('n'), b = q.get('b') === '1', x = q.get('x') === '1'; if (!ID.test(i) || !CLAVE.test(k)) return json({error: 'datos'}, 400); let late = false;
      for (const hasta = Date.now() + (+env.ESPERA || 2e4); ;) {
        const z = await lee(i); if (!z) return json({error: 'no_existe'}, 404); mia(z.v, k); const v = vista(i, z.v, k); if (v.g !== g || v.m.length !== n || v.b !== b || v.x !== x || Date.now() > hasta) return json(v);
        if (z.v.azar && !v.b && !late) { late = true; const e = await lee('espera-' + v.j); if (!e || e.v.i === i || Date.now() - e.v.t > VIVA) await pon('espera-' + v.j, {i}, e?.e); } await new Promise(r => setTimeout(r, 1200));
      }
    }
    let p; try { const s = await request.text(); if (s.length > 300) throw 0; p = JSON.parse(s); } catch { return json({error: 'body'}, 400); }
    const {a, i, k, j} = p || {}; if (!ID.test(i) || !CLAVE.test(k)) return json({error: 'datos'}, 400);
    if (a === 'crea' || a === 'busca') {
      if (!Object.hasOwn(MOV, j)) return json({error: 'datos'}, 400); let e;
      if (a === 'busca') { e = await lee('espera-' + j); if (e?.v.i && e.v.i !== i && Date.now() - e.v.t < VIVA && await pon('espera-' + j, {i: ''}, e.e)) try { return json(await cambia(e.v.i, k, o => { if (o.b || o.a === k || o.x != null) throw new No('llena', 409); return {...o, b: k}; })); } catch { /* ese rival ya no está: se queda esperando a otro */ } }
      const z = await lee(i); if (z && Date.now() - z.v.t < VIEJA) return json({error: 'existe'}, 409); const o = {j, a: k, g: 0, m: [], ...(a === 'busca' && {azar: 1})}; if (!await pon(i, o, z?.e)) return json({error: 'existe'}, 409);
      if (a === 'busca') { e = await lee('espera-' + j); if (!e?.v.i || Date.now() - e.v.t > VIVA) await pon('espera-' + j, {i}, e?.e); } return json(vista(i, o, k));
    }
    if (a === 'une') return json(await cambia(i, k, o => { const y = quien(o, k); if (y >= 0) { if (o.x !== y) return; const {x, ...r} = o; return r; } if (o.b) throw new No('llena', 409); return {...o, b: k}; }));
    if (a === 'mueve') return json(await cambia(i, k, o => { const y = mia(o, k); if (p.g !== o.g || p.n !== o.m.length || !o.b || (y + o.g) % 2 !== p.n % 2 || p.n >= MAX[o.j]) { if (p.g === o.g && o.m[p.n] === p.m) return; throw new No('turno', 409); } if (typeof p.m !== 'string' || !MOV[o.j].test(p.m)) throw new No('datos', 400); return {...o, m: [...o.m, p.m]}; }));
    if (a === 'otra') return json(await cambia(i, k, o => { mia(o, k); if (p.g === o.g && o.m.length) return {...o, g: o.g + 1, m: []}; }));
    if (a === 'sale') return json(await cambia(i, k, o => ({...o, x: mia(o, k)})));
    return json({error: 'datos'}, 400);
  } catch (e) { if (e instanceof No) return json({error: e.message}, e.s); console.error('partida', e.message); return json({error: 'servidor'}, 502); }
}
