# Curso fullstack: JavaScript, TypeScript, Node.js/Express y React

Curso web en español para aprender lo imprescindible de **JavaScript, TypeScript, Node.js/Express y React** con un objetivo concreto:

> Que cuando veas código generado por una IA, entiendas qué hace cada parte y puedas revisarlo, corregirlo y modificarlo.

No es un curso de memorizar sintaxis. Es un curso de **comprender y leer código** con una base sólida, conectada con situaciones reales.

## Cómo funciona

1. Leés la teoría y los ejemplos de la vida real en el sitio.
2. Contestás un quiz de comprobación en la misma página.
3. Abrís el ejercicio en **tu VS Code**, lo resolvés y ejecutás `npm test`.
4. Cuando las pruebas pasan, volvés a la web y marcás el ejercicio como completado.
5. Podés abrir la solución explicada en un desplegable.

El código se ejecuta en **tu computadora**, no en el navegador. La web no incluye un editor ejecutable: es un sitio estático y liviano. Tu progreso se guarda en el navegador (sin cuentas, sin backend).

## Requisitos

| Herramienta | Versión |
|---|---|
| [Node.js](https://nodejs.org/) | **26 LTS** (ver `.nvmrc`) |
| npm | incluido con Node |
| [VS Code](https://code.visualstudio.com/) | cualquiera reciente |
| [git](https://git-scm.com/) | cualquiera reciente |

Si usás [nvm](https://github.com/nvm-sh/nvm), con `nvm use` dentro del repo se activa la versión correcta de Node.

## Empezar

```bash
git clone <url-del-repo> web-course
cd web-course
npm install
npm run dev
```

Luego abrí la URL que muestra la terminal (por defecto `http://localhost:4321`).

> El sitio y los ejercicios todavía están en construcción por fases. Los comandos aparecen acá a medida que cada fase se completa.

## Ejercicios

Cada ejercicio vive en `exercises/<modulo>/<tema>/ej-N/` y se resuelve en tu editor. Para probar uno solo:

```bash
npm test -- 01-js/03-funciones/ej-1
```

Las pruebas están escritas con Vitest y verifican **comportamiento**, no la forma exacta de escribir el código. Con el archivo base sin resolver las pruebas fallan; cuando pasan, el ejercicio está bien.

## Soluciones

Las soluciones oficiales están en `solutions/`, con la misma ruta que los ejercicios:

```
exercises/01-js/03-funciones/ej-1/index.js   ← lo que resolvés
solutions/01-js/03-funciones/ej-1/index.js   ← solución oficial
```

Como el repositorio es abierto, **las soluciones son visibles**. Es aceptable para un curso gratuito de estas características: sirven para verificar el contenido en CI y para que puedas comparar después de intentarlo.

## Estructura del repositorio

```
apps/web/          sitio Astro + Starlight (temas en MDX, componentes React)
exercises/         ejercicios que resolvés en VS Code (código base + pruebas)
solutions/         soluciones oficiales, misma ruta que exercises/
scripts/           generador de temas, verificador de soluciones, linter de contenido
docs/              plan de trabajo y plantilla de tema
```

## Para quien mantiene el curso

```bash
npm run build                        # compilar el sitio
npm run verify                       # cada solución pasa y cada código base falla
npm run lint:content                 # validar que cada tema cumple la plantilla
npm run new:topic -- 01-js 04-arrays # generar un tema nuevo
```

Las reglas de trabajo están en [`AGENTS.md`](./AGENTS.md) y el plan por fases en [`docs/PLAN-curso-fullstack.md`](./docs/PLAN-curso-fullstack.md).

## Licencias

- **Código**: [MIT](./LICENSE).
- **Contenido del curso** (textos, ejemplos, enunciados, quizzes): [CC BY-NC-SA 4.0](./CONTENT-LICENSE.md).

Autora: **Legna** (2026).
