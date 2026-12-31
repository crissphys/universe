// El motor de idiomas de assets/theme/theme.js: elección del idioma y frases con números, huecos, fechas y separadores.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const lee = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8'), codigo = lee('assets/theme/theme.js');
async function abre({guardado = null, idiomas = ['es-PE'], zona = 'America/Lima', agente = 'Mozilla/5.0'} = {}) {
  const nodo = () => ({dataset: {}, setAttribute() {}, appendChild() {}, insertBefore() {}, append() {}, classList: {add() {}, remove() {}}, addEventListener() {}, add() {}, closest: () => null, getAttribute: () => null});
  const root = nodo(), w = {navigator: {languages: idiomas, userAgent: agente}, localStorage: {getItem: k => k === 'universe_lang' ? guardado : null, setItem() {}}, location: {pathname: '/'}, setTimeout() {}, addEventListener() {}, fetch: async u => ({ok: true, json: async () => JSON.parse(lee(u.slice(1)))}),
    MutationObserver: class { observe() {} }, Intl: {DateTimeFormat: () => ({resolvedOptions: () => ({timeZone: zona})})}, Option: function () {}, console,
    document: {documentElement: root, head: nodo(), body: nodo(), currentScript: null, readyState: 'loading', addEventListener() {}, querySelector: () => null, createElement: nodo, createTreeWalker: () => ({nextNode: () => null})}};
  w.window = w; vm.runInNewContext(codigo, w); await new Promise(r => setTimeout(r, 20)); return {lang: root.dataset.lang, tr: w.UT_I18N?.tr};
}
const cual = async o => (await abre(o)).lang;
assert.equal(await cual(), 'es');
assert.equal(await cual({idiomas: ['en-US']}), 'es', 'en Perú se queda en español');
assert.equal(await cual({idiomas: ['en-US'], guardado: 'fr'}), 'fr', 'manda lo que eligió la persona');
assert.equal(await cual({idiomas: ['zh-HK'], zona: 'Asia/Hong_Kong'}), 'zh-TW');
assert.equal(await cual({idiomas: ['ko-KR'], zona: 'Asia/Seoul'}), 'en');
assert.equal(await cual({idiomas: ['en-US'], zona: 'UTC', agente: 'Mozilla/5.0 (compatible; Googlebot/2.1)'}), 'es', 'los buscadores indexan el español');
const {tr} = await abre({guardado: 'en'}), ja = (await abre({guardado: 'ja'})).tr;
for (const [a, b] of [['Biblioteca', 'Library'], ['  Jugar\n', '  Play\n'], ['Nivel 3 de 20', 'Level 3 of 20'], ['Empezar: Matemática', 'Start: Mathematics'], ['1.er simulacro UNI 2026-2', 'UNI mock exam 1 · 2026-2'],
  ['Ajedrez: juega gratis · UNIverse to Study', 'Chess: play free · UNIverse to Study'], ['21 dic. 2025', 'Dec 21, 2025'], ['QUISPE FLORES LUIS', 'QUISPE FLORES LUIS'], ['constructor', 'constructor'], ['3,14', '3,14']]) assert.equal(tr(a), b);
assert.equal(ja('0 de 3 pruebas entregadas'), '3 試験中 0 提出済み', 'cada idioma puede cambiar el orden');
console.log('idiomas ok');
