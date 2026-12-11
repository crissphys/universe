// Correos de UNIverse: cálculo del ponderado (igual que /ranking) y plantillas. Sin onRequest: no es una ruta.
export const SITE = 'https://universetostudy.com';

const PRE = [
  ['pc1', '1.ª práctica', 1, true], ['pc2', '2.ª práctica', 1, true], ['ep1', '1.er parcial', 2], ['pc3', '3.ª práctica', 1, true],
  ['pc4', '4.ª práctica', 1, true], ['ep2', '2.º parcial', 4], ['pc5', '5.ª práctica', 1, true], ['pc6', '6.ª práctica', 1, true],
  ['pc7', '7.ª práctica', 1], ['ef', 'Examen final', 6]
].map(([key, label, weight, drop]) => ({ key, label, weight, drop: !!drop }));
const BASIC = Array.from({ length: 9 }, (_, i) => ({ key: 'e' + (i + 1), label: (i + 1) + '.ª evaluación', weight: 1, drop: false }));
const TRACKS = { pre: { label: 'Pre Lima', sede: 'Lima', src: 'pre', metas: PRE }, juliaca: { label: 'Pre Juliaca', sede: 'Juliaca', src: 'pre', metas: PRE }, basic: { label: 'Ciclo Básico', sede: null, src: 'basic', metas: BASIC } };

export function score(v) { if (v == null || typeof v === 'boolean' || String(v).trim() === '') return null; const n = Number(v); return isFinite(n) ? n : null; }

// Mismo criterio que ranking.js: todo examen publicado cuenta (ausente o pendiente = 0); se descarta la práctica más baja si hay 2+.
export function standings(data) {
  const out = { pre: {}, basic: {} }, keys = []; // 3 códigos están en Pre y en Básico: se separa por ciclo
  for (const k of Object.keys(TRACKS)) {
    const t = TRACKS[k];
    const raws = (data && data[t.src] || []).filter(r => !t.sede || (r.sede || 'Lima') === t.sede);
    const metas = t.metas.filter(m => raws.some(r => score(r[m.key]) != null || r[m.key + 'Status']));
    keys.push(k + ':' + metas.map(m => m.key).join(','));
    const rows = raws.map(r => {
      const v = metas.map(m => ({ m, value: score(r[m.key]) ?? 0, real: score(r[m.key]) != null && r[m.key + 'Status'] !== 'AUSENTE' }));
      const drops = v.filter(x => x.m.drop);
      const low = drops.length >= 2 ? drops.reduce((l, x) => x.value < l.value ? x : l) : null;
      const used = v.filter(x => x !== low), w = used.reduce((s, x) => s + x.m.weight, 0);
      return { code: r.code, name: r.name || '', track: k, label: t.label, avg: w ? used.reduce((s, x) => s + x.value * x.m.weight, 0) / w : null, last: v.length ? v[v.length - 1] : null };
    });
    rows.sort((a, b) => ((a.avg == null) - (b.avg == null)) || (b.avg - a.avg) || String(a.code).localeCompare(String(b.code)));
    rows.forEach((r, i) => { r.place = r.avg == null ? null : i + 1; r.of = rows.length; out[t.src][r.code] = r; });
  }
  return { find: (code, track) => out[track === 'basic' ? 'basic' : 'pre'][code] || null, key: keys.join('|') };
}

function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function title(name) { return String(name || '').toLowerCase().replace(/(^|\s)\S/g, s => s.toUpperCase()); }
// Los nombres vienen como APELLIDO APELLIDO NOMBRE…: el tercer término es el primer nombre.
function firstName(name) { const w = title(name).split(' ').filter(Boolean); return w[2] || w[w.length - 1] || ''; }
const fmt = (n, d = 2) => n == null ? '—' : Number(n).toFixed(d);

function layout({ heading, rows, cta, ctaUrl, note, unsub }) {
  const cells = rows.map(([k, v]) => `<tr><td style="padding:10px 0;border-top:1px solid #ececec;color:#71717a;font-size:14px">${esc(k)}</td><td style="padding:10px 0;border-top:1px solid #ececec;text-align:right;font-size:15px;font-weight:600;color:#111">${v}</td></tr>`).join('');
  return `<!doctype html><html lang="es"><body style="margin:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#111">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#fff;border-radius:16px;padding:28px 24px">
<tr><td style="font-size:15px;font-weight:600;letter-spacing:-.02em;padding-bottom:20px">UNIverse</td></tr>
<tr><td style="font-size:24px;line-height:1.2;font-weight:600;letter-spacing:-.03em;padding-bottom:16px">${heading}</td></tr>
<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${cells}</table></td></tr>
${note ? `<tr><td style="padding-top:14px;font-size:14px;line-height:1.5;color:#3f3f46">${note}</td></tr>` : ''}
<tr><td style="padding-top:22px"><a href="${esc(ctaUrl)}" style="display:inline-block;background:#111;color:#fff;text-decoration:none;font-size:15px;font-weight:600;padding:12px 22px;border-radius:999px">${esc(cta)}</a></td></tr>
</table>
<p style="font-size:12px;color:#a1a1aa;margin:16px 0 0">Recibes este correo porque lo activaste en UNIverse. <a href="${esc(unsub)}" style="color:#a1a1aa">Dejar de recibir correos</a></p>
</td></tr></table></body></html>`;
}
function textOf({ heading, rows, cta, ctaUrl, unsub }) {
  return [heading, '', ...rows.map(([k, v]) => k + ': ' + String(v).replace(/<[^>]+>/g, '')), '', cta + ': ' + ctaUrl, '', 'Dejar de recibir correos: ' + unsub].join('\n');
}

export function gradesEmail(sub, st, unsub) {
  const me = st.find(sub.code, sub.cepreTrack);
  if (!me) return null;
  const rows = [['Código', `<span style="font-family:Menlo,monospace">${esc(sub.code)}</span>`], [me.track === 'basic' ? 'Promedio' : 'Ponderado', fmt(me.avg, 3)], ['Puesto', me.place ? `${me.place} de ${me.of} · ${esc(me.label)}` : '—']];
  if (me.last) rows.push([me.last.m.label, me.last.real ? fmt(me.last.value) : 'Ausente']);
  if (sub.careers && sub.careers[0]) rows.push(['Carrera', esc(sub.careers[0])]);
  const d = { heading: `Nuevas notas, ${esc(firstName(me.name))}`, rows, cta: 'Ver mi ranking', ctaUrl: `${SITE}/ranking?q=${encodeURIComponent(sub.code)}`, unsub };
  const label = me.last ? me.last.m.label : 'Nueva nota', fem = /práctica|evaluación|nota/i.test(label);
  return { subject: `${label} ${fem ? 'publicada' : 'publicado'} · puesto ${me.place || '—'}`, html: layout(d), text: textOf(d) };
}

// summary: el mismo objeto que /ranking-survey-2027-1/summary.
export function digestEmail(sub, summary, st, unsub) {
  const career = sub.careers && sub.careers[0];
  const pre = sub.route === 'cepreuni' && sub.cepreTrack === 'pre';
  const count = c => pre ? c.ceprePre : c.admissionFirst;
  const list = (summary.careers || []).slice().sort((a, b) => count(b) - count(a) || a.career.localeCompare(b.career, 'es'));
  const i = list.findIndex(c => c.career === career);
  if (i < 0) return null;
  const row = list[i], rows = [['Postulantes registrados', String(count(row))], ['Demanda', `${i + 1}.ª de ${list.length} carreras`]];
  if (!pre) rows.push(['En cualquier opción', String(row.admissionAny)]);
  if (pre && st && st.find(sub.code, 'pre')) {
    const avgs = row.codes.filter(x => x[1] === 'pre').map(x => x[0]).concat(row.codes.some(x => x[0] === sub.code) ? [] : [sub.code])
      .map(c => st.find(c, 'pre') && st.find(c, 'pre').avg).filter(v => v != null);
    const me = st.find(sub.code, 'pre').avg;
    if (me != null) rows.push(['Tu puesto con código', `${avgs.filter(v => v > me).length + 1} de ${avgs.length}`]);
  }
  const top = list.slice(0, 5).map((c, k) => `${k + 1}. ${esc(c.career)} · ${count(c)}`).join('<br>');
  const d = { heading: esc(career), rows, note: `<b>Más elegidas ${pre ? 'por CEPRE' : 'por Ordinario'}</b><br>${top}`, cta: 'Ver postulantes', ctaUrl: `${SITE}/ranking?vista=postulantes`, unsub };
  return { subject: `${career}: ${count(row)} ${count(row) === 1 ? 'postulante registrado' : 'postulantes registrados'}`, html: layout(d), text: textOf(d) };
}
