# PLAN: Curso web de JavaScript, TypeScript, Node.js/Express y React

> Documento para el agente de código (OpenCode). Léelo completo antes de actuar.
> Trabaja por fases. **Al terminar cada fase, detente, resume lo hecho y espera confirmación** antes de pasar a la siguiente.
> Si algo es ambiguo o falta una decisión marcada como `[PREGUNTAR]`, pregunta a la usuaria. No inventes decisiones.

---

## 1. Objetivo del proyecto

Crear un curso en formato página web, en **español**, para que estudiantes aprendan lo imprescindible de **JavaScript, TypeScript, Node.js con Express y React**, con un propósito concreto:

> Que cuando vean código generado por una IA, **entiendan qué hace cada parte** y puedan revisarlo, corregirlo y modificarlo.

Esto NO es un curso de "programar desde cero memorizando sintaxis". Es un curso de **comprender y leer código** con base sólida. Cada concepto se explica a fondo y se conecta con situaciones reales.

### Cómo aprende el estudiante (flujo)

1. Lee la teoría y los ejemplos de la vida real en la web.
2. Contesta un quiz de comprobación en la misma página.
3. Abre el ejercicio en **su propio VS Code**, lo resuelve y ejecuta `npm test`.
4. Cuando las pruebas pasan, vuelve a la web y marca el ejercicio como completado.
5. Puede ver la solución explicada en un desplegable.

**El código se ejecuta en la computadora del estudiante, no en el navegador.** La web NO incluye editor de código ejecutable.

### Suposiciones (la usuaria puede cambiarlas)

- Idioma: español.
- Nivel de entrada: la persona sabe usar una computadora y entiende ideas básicas de programación (qué es una variable, qué es un programa), pero no domina JS. La teoría debe empezar desde lo básico sin asumir más.
- Distribución: gratuita y abierta, sin cuentas de usuario. El progreso se guarda en el navegador.
- Se debe poder usar con conexión limitada: sitio estático, ligero y, una vez clonado el repo e instaladas las dependencias, los ejercicios funcionan sin internet.

---

## 2. Decisiones técnicas (ya tomadas)

| Parte | Tecnología |
|---|---|
| Sitio web | **Astro + Starlight** (sitio 100% estático) |
| Contenido | **MDX** |
| Componentes interactivos | **React** dentro de Astro (islas) |
| Progreso del estudiante | `localStorage` (sin backend) |
| Corrector de ejercicios | **Vitest** (JS, TS, Node y React) |
| Pruebas de React | **React Testing Library** + `jsdom` |
| Pruebas de Express | **Supertest** |
| Gestor de paquetes | **npm** con *workspaces* |
| Alojamiento | **GitHub Pages** (por defecto) mediante GitHub Actions |

Reglas sobre versiones:
- Usa las versiones **estables más recientes** de cada herramienta, **verificando en su documentación oficial** antes de fijarlas. No asumas versiones de memoria.
- Fija la versión de Node en `.nvmrc` y en `engines` de `package.json` (usa la LTS vigente).
- Fija versiones de dependencias con el lockfile (`package-lock.json` siempre en el repo).

### `[PREGUNTAR]` antes de la Fase 1

1. Nombre del repositorio (sugerencia: `curso-fullstack-js`).
2. Visibilidad: público o privado.
3. Licencia: sugerencia **MIT** para el código y **CC BY-NC-SA 4.0** para el contenido escrito. Confirmar o cambiar.
4. Si `gh` (GitHub CLI) está instalado y autenticado para crear el repo remoto. Si no, solo se inicializa el repo local y se dan las instrucciones para subirlo.
5. Nombre de la autora para créditos y licencia.

**Resueltas (Fase 0):**
1. Repositorio: `web-course`.
2. Visibilidad: público.
3. Licencias: MIT (código) + CC BY-NC-SA 4.0 (contenido).
4. `gh` autenticado como `legnadevcu`: se crea el repo remoto `legnadevcu/web-course` y se hace push.
5. Autora: Legna.

---

## 3. Estructura del repositorio

```
web-course/
├── AGENTS.md                  ← instrucciones permanentes para agentes (Fase 1)
├── README.md
├── LICENSE
├── .nvmrc
├── package.json               ← workspaces: apps/web, exercises
├── .github/workflows/         ← CI y despliegue
├── apps/
│   └── web/                   ← sitio Astro + Starlight
│       └── src/
│           ├── content/docs/  ← temas en MDX, por módulo
│           └── components/    ← Quiz, ExerciseCard, Solution, ProgressBar...
├── exercises/                 ← ejercicios que el estudiante resuelve en VS Code
│   └── 01-js/03-funciones/ej-1/{index.js,index.test.js,README.md}
├── solutions/                 ← soluciones oficiales (misma ruta que exercises/)
│   └── 01-js/03-funciones/ej-1/index.js
├── scripts/
│   ├── new-topic.mjs          ← genera un tema nuevo con su plantilla
│   ├── verify-solutions.mjs   ← comprueba que solución pasa y base falla
│   └── lint-content.mjs       ← valida que cada tema cumpla la plantilla
└── docs/
    └── plantilla-tema.md      ← plantilla y criterios de calidad
```

Convención de nombres:
- Módulos: `01-js`, `02-ts`, `03-node-express`, `04-react`, `05-leer-codigo-ia`, `06-proyecto-final`.
- Temas: `NN-nombre-en-kebab-case` (ej. `03-funciones`).
- Ejercicios: `ej-1` a `ej-5`.
- ID de ejercicio (usado por la web y el progreso): `01-js/03-funciones/ej-1`.

Nota: las soluciones viven en el mismo repo para poder verificarlas en CI. Si el repo es público, serán visibles; es aceptable para un curso abierto. Documentarlo en el README.

---

## 4. Temario completo

Orden recomendado: JS → TS → Node/Express → React → Leer código de IA → Proyecto final. (La usuaria puede pedir cambiarlo.)

### Módulo 01: JavaScript (`01-js`)
1. `01-variables-tipos-operadores`
2. `02-condicionales-bucles`
3. `03-funciones` (declaración, flecha, parámetros, retorno, callbacks)
4. `04-arrays` (`map`, `filter`, `find`, `reduce`, `some`, `every`, `sort`)
5. `05-objetos` (desestructuración, spread/rest, copia vs referencia)
6. `06-modulos` (`import`/`export`)
7. `07-asincronia` (callbacks, Promises, `async/await`, `fetch`)
8. `08-errores` (`try/catch`, `throw`, errores personalizados)
9. `09-dom-eventos`
10. `10-sintaxis-que-usa-la-ia` (optional chaining `?.`, `??`, template strings, closures, `this`, clases básicas)

### Módulo 02: TypeScript (`02-ts`)
1. `01-por-que-ts-y-leer-errores`
2. `02-tipos-basicos-interface-type`
3. `03-uniones-literales-narrowing`
4. `04-funciones-y-objetos-tipados`
5. `05-genericos`
6. `06-utility-types` (`Partial`, `Pick`, `Omit`, `Record`, `ReturnType`)
7. `07-tipar-respuestas-de-api`

### Módulo 03: Node.js + Express (`03-node-express`)
1. `01-que-es-node-y-npm`
2. `02-modulos-package-json`
3. `03-archivos-y-variables-de-entorno`
4. `04-primer-servidor-express-y-rutas`
5. `05-params-query-body`
6. `06-middlewares`
7. `07-estructura-de-proyecto` (rutas, controladores, servicios)
8. `08-errores-y-codigos-http`
9. `09-base-de-datos-basico` (SQLite; `[PREGUNTAR]` si se incluye)
10. `10-autenticacion-hash-y-jwt`
11. `11-validacion-y-seguridad-basica`
12. `12-express-con-typescript`

### Módulo 04: React (`04-react`)
1. `01-componentes-y-jsx`
2. `02-props`
3. `03-estado-usestate`
4. `04-eventos-y-formularios`
5. `05-listas-y-renderizado-condicional`
6. `06-useeffect`
7. `07-otros-hooks` (`useRef`, `useMemo`, `useCallback`, `useContext`)
8. `08-hooks-personalizados`
9. `09-datos-de-api-carga-y-error`
10. `10-rutas-y-estado-global`
11. `11-react-con-typescript`
12. `12-conectar-react-con-express`

### Módulo 05: Leer código generado por IA (`05-leer-codigo-ia`)
1. `01-como-recorrer-un-archivo-ajeno`
2. `02-errores-y-malas-practicas-tipicas-de-la-ia`
3. `03-pedir-cambios-y-verificar-resultados`
4. `04-depurar-con-herramientas` (consola, DevTools, tests)

### Módulo 06: Proyecto final (`06-proyecto-final`)
App completa integradora (React + Express + TS), por ejemplo un sistema de reservas o una tienda pequeña. Definir con la usuaria antes de escribirla.

Total aproximado: 50 temas, unos 250 ejercicios. Por eso se construye **incrementalmente** y con un generador de plantilla (ver Fase 4).

---

## 5. Plantilla obligatoria de cada tema

Cada tema es un archivo MDX en `apps/web/src/content/docs/<modulo>/<tema>.mdx` y DEBE contener, en este orden:

1. **Frontmatter**: `title`, `description`, `module`, `topic`, `estimatedMinutes`.
2. **Qué vas a aprender**: 3 a 5 objetivos medibles.
3. **Teoría completa**: explicación progresiva, de lo simple a lo complejo, con definiciones claras. Nada de "como ya sabes".
4. **Ejemplos de la vida real** (mínimo 3), cada uno con código completo y explicado. Usar contextos cotidianos: carrito de compras, citas de un salón de belleza, inventario de una tienda, gastos del hogar, notas de estudiantes, turnos de una clínica, recetas, rutas de transporte, conversión de monedas. Evitar ejemplos abstractos tipo `foo`/`bar`.
5. **Lee este código (estilo IA)**: un fragmento realista como el que generaría una IA, con explicación **línea por línea**. Es el corazón del propósito del curso.
6. **Errores comunes**: 3 a 5 errores típicos, por qué ocurren y cómo se arreglan.
7. **Quiz de comprobación**: 5 a 8 preguntas (opción múltiple, "encuentra el error en este código", "qué imprime este código").
8. **5 ejercicios prácticos**: cada uno es un **problema de la vida real** (no ejercicios de libro tipo "suma dos números"). Dificultad creciente de 1 a 5. Cada ejercicio muestra: enunciado con contexto, ruta de la carpeta, comando para probar, 1 a 2 pistas desplegables, y solución explicada en desplegable.
9. **Resumen**: 5 ideas clave y a qué tema sigue.

### Ejercicios: reglas técnicas

Cada ejercicio es una carpeta `exercises/<modulo>/<tema>/ej-N/` con:
- `README.md`: enunciado con contexto de la vida real.
- Archivo base (`index.js`, `index.ts`, `Componente.jsx`, `app.js`...) con comentarios `// TODO` y la función/componente exportado con la firma correcta, **sin resolver**.
- `*.test.*`: pruebas Vitest que verifican el comportamiento. Mensajes de error claros y en español.
- Y su solución oficial en `solutions/<misma ruta>/`.

Reglas de oro:
- Con el código base sin resolver, las pruebas **deben fallar**. Con la solución, **deben pasar**. `verify-solutions` lo comprueba.
- Las pruebas verifican **comportamiento**, no la forma exacta de escribirlo.
- Los ejercicios de Express exportan `app` sin llamar a `listen` (para probar con Supertest).
- Los ejercicios de React se prueban con React Testing Library.
- Los ejercicios de TypeScript usan `expectTypeOf` de Vitest (modo `typecheck`) y/o `tsc --noEmit`.
- Cada ejercicio se ejecuta con un comando corto. Ejemplo: `npm test -- 01-js/03-funciones/ej-1`.
- Sin dependencias externas pesadas ni servicios de red. Si se necesita datos de API, se simulan localmente.

### Componentes de la web

En `apps/web/src/components/` (React, hidratados solo cuando se necesitan):
- `Quiz`: recibe preguntas por props, da retroalimentación inmediata y explica la respuesta correcta.
- `ExerciseCard`: muestra enunciado, ruta, comando, pistas, solución desplegable, casilla "Completado" que guarda en `localStorage`.
- `Solution`: bloque desplegable con la solución y su explicación.
- `ProgressBar` / `ModuleProgress`: porcentaje de temas y ejercicios completados.
- Clave de almacenamiento: `curso:v1:progress` con manejo de errores si `localStorage` no está disponible.

---

## 6. Fases de trabajo

### Fase 0: Preparación (sin escribir código)
- Verifica que están instalados `node`, `npm` y `git`; reporta versiones. Verifica `gh`.
- Haz las preguntas `[PREGUNTAR]` de la sección 2 y espera respuesta.
- Resume lo que vas a hacer en la Fase 1.

### Fase 1: Repositorio y `AGENTS.md`
1. Crea la carpeta del proyecto y ejecuta `git init` (rama `main`).
2. Crea `.gitignore` (Node, `dist`, `.astro`, `.env`, `coverage`), `.nvmrc`, `LICENSE` según lo elegido y un `README.md` inicial (qué es el curso, requisitos, cómo clonar, cómo ejecutar ejercicios, nota sobre soluciones públicas).
3. Crea el `package.json` raíz con *workspaces* (`apps/web`, `exercises`).
4. **Crea `AGENTS.md` en la raíz con el contenido de la sección 7 de este documento** (adáptalo si las respuestas de la Fase 0 cambian algo).
5. Primer commit: `chore: inicializa repositorio y AGENTS.md`.
6. Si `gh` está disponible y la usuaria lo confirmó: crea el repo remoto con el nombre y visibilidad acordados y haz `push`. Si no, indica los comandos para hacerlo manualmente.

**Entregable:** repo creado con `AGENTS.md`. **Detente y confirma.**

### Fase 2: Sitio web base
1. Inicializa Astro con Starlight en `apps/web`; integra React y MDX.
2. Configura la barra lateral con los 6 módulos y sus temas (según la sección 4), en español (`lang: es`).
3. Tema visual sobrio y legible, modo claro/oscuro, buen uso en móvil, fuentes locales (sin depender de CDNs externos), imágenes optimizadas. El sitio debe ser **ligero**.
4. Crea los componentes `Quiz`, `ExerciseCard`, `Solution`, `ProgressBar` con progreso en `localStorage`.
5. Configura el despliegue en GitHub Pages (base path correcto) con GitHub Actions.
6. Crea una página de inicio con explicación del curso, cómo usarlo y requisitos (Node, VS Code, git).

**Entregable:** `npm run dev` y `npm run build` funcionan. **Detente y confirma.**

### Fase 3: Infraestructura de ejercicios
1. Configura Vitest en `exercises/` con proyectos separados: `js`, `ts` (con typecheck), `react` (jsdom + Testing Library) y `node` (Supertest).
2. Asegura que `npm test -- <ruta>` ejecute solo el ejercicio indicado.
3. Escribe `scripts/verify-solutions.mjs`: para cada ejercicio, (a) copia la solución en un directorio temporal y comprueba que las pruebas pasan; (b) comprueba que el código base **falla** las pruebas.
4. Crea el workflow de CI: instala, `verify-solutions`, `lint-content`, build de la web.
5. Añade `.vscode/` recomendado (extensiones sugeridas, `settings.json` mínimo) para que el estudiante tenga la misma experiencia.

**Entregable:** un ejercicio de cada tipo (js, ts, react, node) funcionando como prueba de infraestructura (puede ser descartable). **Detente y confirma.**

### Fase 4: Generador y validador de contenido
1. `scripts/new-topic.mjs <modulo> <tema>`: crea el MDX con toda la plantilla de la sección 5 y las 5 carpetas de ejercicios con archivos base y de prueba vacíos y TODO claros.
2. `scripts/lint-content.mjs`: falla si un tema no tiene alguna sección obligatoria, tiene menos de 3 ejemplos, no tiene quiz, o no tiene exactamente 5 ejercicios con su carpeta, pruebas y solución.
3. Scripts de npm: `npm run new:topic`, `npm run verify`, `npm run lint:content`.
4. Documenta la plantilla y los criterios de calidad en `docs/plantilla-tema.md`.

**Entregable:** generar un tema vacío y que el linter indique qué falta. **Detente y confirma.**

### Fase 5: Tema prototipo completo (puerta de calidad)
Escribe **un solo tema completo**: `01-js/03-funciones`, siguiendo la plantilla al 100%: teoría, 3+ ejemplos reales, "Lee este código", errores comunes, quiz, 5 ejercicios con pruebas y soluciones, resumen.

**Entregable:** el tema funcionando de punta a punta (web + ejercicios + verificación). **Detente. La usuaria revisará el tono, la profundidad y la dificultad. No avances a la Fase 6 sin su aprobación explícita.** Ajusta la plantilla según su feedback.

### Fase 6: Contenido, módulo por módulo
Para cada módulo, y dentro de él **tema por tema**:
1. Genera el tema con `npm run new:topic`.
2. Redáctalo siguiendo la plantilla y los criterios de calidad.
3. Ejecuta `npm run verify` y `npm run lint:content` hasta que pasen.
4. Haz un commit por tema (`feat(01-js): tema 04-arrays`).
5. Al terminar cada **módulo**, detente y espera confirmación antes de empezar el siguiente.

Orden: 01 → 02 → 03 → 04 → 05.

### Fase 7: Proyecto final
Antes de empezar `[PREGUNTAR]` qué app integradora quiere. Diseña el proyecto por etapas (cada etapa con su guía y pruebas), reutilizando lo visto en el curso.

### Fase 8: Pulido y publicación
- Revisión de accesibilidad (contraste, navegación por teclado, textos alternativos).
- SEO básico y metadatos.
- Comprobar peso de las páginas y tiempos de carga.
- `CONTRIBUTING.md` y plantilla de *issues* para reportar errores del curso.
- Publicar en GitHub Pages y comprobar enlaces rotos.
- Guía "Cómo empezar" para el estudiante: instalar Node, VS Code, git, clonar el repo y correr el primer ejercicio.

---

## 7. Contenido de `AGENTS.md` (créalo tal cual en la Fase 1)

El contenido de `AGENTS.md` de la raíz es la versión vigente de este apartado; ver [`AGENTS.md`](../AGENTS.md). Única adaptación aplicada: la referencia al plan apunta a `docs/PLAN-curso-fullstack.md`.

---

## 8. Criterios de calidad del contenido (para el agente)

- **Profundidad**: la teoría debe poder entenderse sin recurrir a otra fuente. Define cada término la primera vez que aparece.
- **Progresión**: cada tema solo usa conceptos ya enseñados (o los explica en el momento).
- **Realismo**: los ejemplos deben parecer problemas de un trabajo o de la vida diaria, no juguetes.
- **El hilo conductor**: en cada tema, vincular lo aprendido con "cómo lo vas a ver en código generado por IA" y qué revisar.
- **Corrección**: el código funciona, sigue buenas prácticas actuales y no usa APIs obsoletas.
- **Ligereza**: sin imágenes pesadas ni recursos externos innecesarios.
- **Honestidad**: si algo es opinión o hay varias formas aceptadas, dilo.

---

## 9. Resumen de comandos esperados al final

```bash
git clone <repo> && cd web-course
npm install
npm run dev                          # ver la web
npm test -- 01-js/03-funciones/ej-1  # probar un ejercicio
npm run verify                       # (autora) validar soluciones
npm run lint:content                 # (autora) validar plantilla
npm run new:topic -- 01-js 04-arrays # (autora) crear un tema
```
