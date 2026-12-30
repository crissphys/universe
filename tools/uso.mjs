// Lee el uso de la app desde Cloudflare: cuántos entran, cuántos vuelven, cuándo y dónde se van.
//   CF_ACCOUNT_ID=... CF_API_TOKEN=... node tools/uso.mjs [días]      (token con permiso Account Analytics: Read)
//   node tools/uso.mjs sql                                            solo escribe las consultas, para pegarlas en otro panel
const dias = Math.min(90, Math.max(1, +process.argv[2] || 30)), T = 'universe_app', W = `timestamp > NOW() - INTERVAL '${dias}' DAY`;
const Q = {
  'Personas por día': `SELECT blob6 AS dia, count(DISTINCT index1) AS personas, sum(_sample_interval) AS aperturas FROM ${T} WHERE ${W} AND blob1 = 'abre' GROUP BY dia ORDER BY dia`,
  'Cuántos vuelven, por día de llegada (día 0, 1, 3, 7, 14, 30)': `SELECT blob5 AS llegada, count(DISTINCT index1) AS total, double1 AS dia FROM ${T} WHERE ${W} AND blob1 = 'abre' GROUP BY llegada, dia ORDER BY llegada, dia`,
  'Días que pasan entre una visita y la siguiente': `SELECT double2 AS dias_sin_entrar, count(DISTINCT index1) AS personas FROM ${T} WHERE ${W} AND blob1 = 'abre' AND double2 > 0 GROUP BY dias_sin_entrar ORDER BY dias_sin_entrar`,
  'A qué hora entran (Lima)': `SELECT formatDateTime(timestamp, '%H', 'America/Lima') AS hora, sum(_sample_interval) AS visitas FROM ${T} WHERE ${W} AND blob1 = 'cierra' GROUP BY hora ORDER BY hora`,
  'Para qué se preparan': `SELECT blob3 AS via, blob4 AS ciclo, count(DISTINCT index1) AS personas FROM ${T} WHERE ${W} AND blob1 = 'abre' GROUP BY via, ciclo ORDER BY personas DESC`,
  'Pantallas y segundos': `SELECT blob2 AS pantalla, count(DISTINCT index1) AS personas, sum(_sample_interval * double2) / sum(_sample_interval) AS segundos FROM ${T} WHERE ${W} AND blob1 = 'pantalla' GROUP BY pantalla ORDER BY personas DESC LIMIT 40`,
  'Desde dónde se van': `SELECT blob2 AS pantalla, sum(_sample_interval) AS salidas, sum(_sample_interval * double2) / sum(_sample_interval) AS segundos_en_la_app FROM ${T} WHERE ${W} AND blob1 = 'cierra' GROUP BY pantalla ORDER BY salidas DESC LIMIT 20`,
  'Rondas, simulacros y retos': `SELECT blob1 AS accion, sum(_sample_interval) AS veces, count(DISTINCT index1) AS personas FROM ${T} WHERE ${W} AND (blob1 = 'ronda' OR blob1 = 'simulacro' OR blob1 = 'reto') GROUP BY accion`};
export function vuelven(rows) { const by = {}; for (const r of rows) (by[r.llegada] ||= {})[+r.dia] = +r.total; return Object.entries(by).map(([llegada, x]) => ({llegada, nuevos: x[0] || 0, ...Object.fromEntries([1, 3, 7, 14, 30].map(d => [`día ${d}`, x[0] ? `${Math.round((x[d] || 0) / x[0] * 100)} %` : '']))})); }
if (process.argv[1]?.endsWith('uso.mjs')) {
  const {CF_ACCOUNT_ID: a, CF_API_TOKEN: k} = process.env;
  if (process.argv[2] === 'sql' || !a || !k) { for (const [t, q] of Object.entries(Q)) console.log(`-- ${t}\n${q}\n`); if (process.argv[2] !== 'sql') console.log('Faltan CF_ACCOUNT_ID y CF_API_TOKEN.'); }
  else for (const [t, q] of Object.entries(Q)) { const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${a}/analytics_engine/sql`, {method: 'POST', headers: {Authorization: 'Bearer ' + k}, body: q}); if (!r.ok) { console.error(t, r.status, (await r.text()).slice(0, 300)); process.exitCode = 1; continue; } const {data} = await r.json(); console.log('\n' + t); console.table(t.startsWith('Cuántos vuelven') ? vuelven(data) : data); }
}
