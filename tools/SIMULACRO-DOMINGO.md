# Simulacro del domingo

Se escribe una vez y sale en la página y en la app.

1. Preguntas y claves en `simulacrosuni/data/domingo-AAAA-MM-DD/simulacro.js`, con el mismo formato que las demás pruebas (`id`, `sections`, `svgs`, `key`, `questions`; copia una prueba corta como base).
2. En `simulacrosuni/exams.js`, dentro de `EXAMS`:

   ```js
   {id: 'domingo-2027-01-10', kind: 'Simulacro', title: 'Simulacro del 10 de enero', short: 'Domingo 10 de enero', date: '2027-01-10', data: '/simulacrosuni/data/domingo-2027-01-10/',
     tests: [{id: 'simulacro', name: 'Simulacro del domingo', order: '', count: 40, minutes: 120}]},
   ```
3. Con `node tools/app-dev.mjs` abierto: `node tools/publicar-simulacro.mjs domingo-2027-01-10`. Revisa que cada pregunta tenga clave, prepara los datos de la app, las vistas previas para WhatsApp y la versión sin internet.
4. Guardar y subir.

En la app aparece solo desde esa fecha: siete días en el inicio y siempre en Simulacros, pestaña Domingos.
