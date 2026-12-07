# AGENTS.md

## Qué es este proyecto
Curso web en español de JavaScript, TypeScript, Node.js/Express y React. Objetivo: que los estudiantes entiendan el código generado por IA (qué hace cada parte y cómo corregirlo). Es un curso de comprensión y lectura de código, no de memorización.

## Cómo aprende el estudiante
Lee la teoría en la web, hace un quiz, resuelve ejercicios en su propio VS Code ejecutando `npm test`, y marca el progreso en la web. La web NO ejecuta código.

## Stack
- Web: Astro + Starlight, MDX, React (islas), sitio 100% estático. Progreso en `localStorage`.
- Ejercicios: Vitest (JS, TS, Node, React), React Testing Library, Supertest.
- npm workspaces. Despliegue en GitHub Pages con GitHub Actions.
- Verifica versiones en la documentación oficial; no las asumas de memoria. Node fijado en `.nvmrc`.

## Estructura
- `apps/web/`: sitio. Temas en `apps/web/src/content/docs/<modulo>/<tema>.mdx`. Componentes en `apps/web/src/components/`.
- `exercises/<modulo>/<tema>/ej-N/`: código base + pruebas + README del ejercicio.
- `solutions/<misma ruta>/`: soluciones oficiales.
- `scripts/`: generador de temas, verificador de soluciones, validador de contenido.
- `docs/plantilla-tema.md`: plantilla y criterios de calidad.
- `docs/PLAN-curso-fullstack.md`: plan de trabajo por fases.

## Comandos
- `npm run dev`: sitio en desarrollo.
- `npm run build`: compila el sitio.
- `npm test -- <ruta>`: ejecuta las pruebas de un ejercicio.
- `npm run verify`: comprueba que cada solución pasa y cada código base falla.
- `npm run lint:content`: valida que cada tema cumple la plantilla.
- `npm run new:topic -- <modulo> <tema>`: genera un tema nuevo.

## Reglas de contenido
- Todo el texto para estudiantes va en español, con tono claro, cercano y sin jerga innecesaria. Los identificadores de código van en inglés.
- Cada tema sigue exactamente la plantilla de `docs/plantilla-tema.md`: objetivos, teoría completa, mínimo 3 ejemplos de la vida real, "Lee este código (estilo IA)" explicado línea por línea, errores comunes, quiz y exactamente 5 ejercicios, resumen.
- Los ejemplos y ejercicios usan situaciones reales (carrito de compras, citas de un salón, inventario, gastos, notas, turnos, recetas). Nada de `foo`/`bar` ni ejercicios abstractos.
- Los 5 ejercicios van de menor a mayor dificultad, cada uno con enunciado contextual, pistas y solución explicada.
- No expliques algo asumiendo conocimientos que el curso aún no enseñó. Respeta el orden de los módulos.
- La precisión técnica es prioritaria: si no estás seguro de un dato, verifícalo en la documentación oficial antes de escribirlo. Todo código de ejemplo debe ejecutarse sin errores.

## Reglas de ejercicios
- El código base debe FALLAR las pruebas; la solución debe PASARLAS. `npm run verify` lo comprueba.
- Las pruebas validan comportamiento, no la forma de escribir el código. Mensajes de error en español.
- Express: exportar `app` sin `listen`. React: probar con Testing Library. TypeScript: `expectTypeOf` y `tsc --noEmit`.
- Sin llamadas de red reales ni servicios externos; simular datos localmente.

## Forma de trabajar
- Trabaja por fases según `docs/PLAN-curso-fullstack.md`. Al terminar cada fase, resume y espera confirmación.
- Escribe un tema a la vez y valida con `verify` y `lint:content` antes de continuar.
- Commits pequeños con mensajes en español estilo convencional (`feat`, `fix`, `docs`, `chore`).
- No instales dependencias nuevas sin justificarlo. Prefiere pocas y mantenidas.
- No borres ni reescribas contenido ya aprobado por la usuaria sin que lo pida.
- Si falta una decisión (alcance, nombres, licencia, base de datos), pregunta; no inventes.

## Calidad: definición de "terminado" para un tema
1. Cumple toda la plantilla y `lint:content` pasa.
2. `verify` pasa: las 5 soluciones pasan y las 5 bases fallan.
3. Todo el código de la teoría fue ejecutado y funciona.
4. La web compila (`npm run build`) y el tema se ve bien en móvil y escritorio.
