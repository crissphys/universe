// Run: node tools/build-ien-2027-1.mjs — descarga las 8 publicaciones oficiales del IEN 2027-1 (sin simulacros).
import { writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const BASE = 'https://puntajes.admision.uni.edu.pe/';
export const MODALITIES = ['Lima y Callao', 'Provincias y regiones', 'Talento Beca 18', 'Interesado'];
const LISTS = ['lima-callao', 'provincias-regiones', 'talento-beca18', 'interesado']
  .flatMap((id, mod) => [{ id, mod, arq: false }, { id: `${id}-arquitectura`, mod, arq: true }]);

const num = (v) => {
  if (v === 'AUSENTE' || v === '') return null;
  const n = Number(v);
  assert(Number.isFinite(n), `puntaje no numérico: ${v}`);
  return n;
};
const title = (s) => s.toLocaleLowerCase('es').replace(/(^|[\s-])(?!(?:de|y|la)\s)(\p{L})/gu, (_, a, b) => a + b.toLocaleUpperCase('es'));

const careers = [], rows = [];
for (const { id, mod, arq } of LISTS) {
  const res = await fetch(`${BASE}ien-2027-1-${id}.json`);
  assert(res.ok, `${id}: HTTP ${res.status}`);
  for (const r of await res.json()) {
    let c = -1;
    if (r.especialidad_ingreso) {
      const name = title(r.especialidad_ingreso.trim());
      c = careers.indexOf(name);
      if (c < 0) c = careers.push(name) - 1;
    }
    const row = [r.codigo, r.nombres.trim(), mod, num(r.puntaje), c];
    if (arq) row.push(num(r.puntaje_vocacional), num(r.puntaje_final));
    rows.push(row);
  }
}
assert.equal(new Set(rows.map((r) => r[0])).size, rows.length, 'códigos repetidos');

writeFileSync(new URL('../admision/assets/ien-2027-1.json', import.meta.url),
  JSON.stringify({ source: BASE, modalities: MODALITIES, careers, rows }));
console.log(`${rows.length} postulantes · ${rows.filter((r) => r[4] >= 0).length} ingresantes · ${careers.length} carreras`);
