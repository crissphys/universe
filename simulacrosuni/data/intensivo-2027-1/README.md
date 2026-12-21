# Primera PC del Intensivo CEPREUNI 2027-1

Integración en el motor actual de `/simulacrosuni`, basada en los cuadernillos P y Q suministrados por el usuario (20 de diciembre de 2026). Cada tipo conserva sus 52 preguntas, su numeración, sus alternativas y su propio intento. Se utilizan las mismas tarjetas, cronómetro, navegación, calificación, revisión, cuenta y API que las otras pruebas del catálogo.

Los enunciados y las 260 alternativas están transcritos en `questions.js`, con texto HTML, fórmulas KaTeX y los mismos campos `q`, `o`, `items` y `after` que las otras pruebas. Solo los diez diagramas se extraen del PDF como figuras vectoriales en `figs-pc1.js`. Los módulos P y Q reutilizan esta transcripción en el orden de cada cuadernillo. Se incluye únicamente la clave del solucionario proporcionado; sus desarrollos no se exportan.

`import-audit.json` registra los hashes de los tres originales, la correspondencia Q/P, la cobertura y la errata P4/Q2: el desarrollo obtiene 144, pero lo rotula A; los dos cuadernillos ubican 144 en E. Se usa E. Las otras claves se conservan como figuran en el material proporcionado, sin una auditoría externa de su corrección.

El cuerpo de cada prueba contiene RM 4, Aritmética 6, Álgebra 6, Geometría 6, Trigonometría 6, Física 7, Química 7, RV 3, Lenguaje 3, Economía 2 e Historia 2. La portada enumera RV y Lenguaje de forma distinta; la navegación sigue el cuerpo. Se aplica la calificación de la portada: acierto 3,31 para matemática y ciencias, 1,73 para las otras 14 preguntas; blanco 0,35; incorrecta 0. Máximo 150 puntos en 3 horas.

Regeneración de órdenes, claves y figuras: `python tools/import-cepre-intensivo-pc1.py [carpeta-de-los-tres-PDF]` (PyMuPDF), seguido de `node tools/build-sim-keys.mjs`. La transcripción revisada de `questions.js` se conserva. Pruebas: `node tools/test-intensivo-pc1.mjs`. Con `PLAYWRIGHT_MODULE` apuntando a Playwright y `UNIVERSE_TEST_URL` al servidor local, también verifica los flujos del navegador.
