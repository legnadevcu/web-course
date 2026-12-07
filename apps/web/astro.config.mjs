// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';

const repoUrl = 'https://github.com/legnadevcu/web-course';

/**
 * Cada módulo es un grupo de la barra lateral que se autogenera a partir de su
 * carpeta. El orden lo dan los prefijos numéricos de los archivos (`01-`, `02-`...),
 * así que agregar un tema no obliga a tocar este archivo.
 */
const modules = [
  ['01-js', 'Módulo 01 · JavaScript'],
  ['02-ts', 'Módulo 02 · TypeScript'],
  ['03-node-express', 'Módulo 03 · Node.js + Express'],
  ['04-react', 'Módulo 04 · React'],
  ['05-leer-codigo-ia', 'Módulo 05 · Leer código de IA'],
  ['06-proyecto-final', 'Módulo 06 · Proyecto final'],
];

// El sitio se publica como *project page* en GitHub Pages: https://legnadevcu.github.io/web-course/
// `site` + `base` hacen que todos los enlaces internos lleven el prefijo correcto.
export default defineConfig({
  site: 'https://legnadevcu.github.io',
  base: '/web-course',
  integrations: [
    starlight({
      title: 'Curso fullstack en español',
      description:
        'Aprendé a entender, revisar y corregir el código que genera la IA: JavaScript, TypeScript, Node.js/Express y React.',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Español', lang: 'es' },
      },
      social: [{ icon: 'github', label: 'GitHub', href: repoUrl }],
      favicon: '/favicon.svg',
      // El 404 es una página de contenido propia (`404.md`), no la ruta interna.
      disable404Route: true,
      customCss: ['./src/styles/custom.css'],
      sidebar: modules.map(([directory, label]) => ({
        label,
        items: [{ autogenerate: { directory } }],
      })),
    }),
    react(),
  ],
  vite: {
    resolve: {
      alias: {
        '@': new URL('./src', import.meta.url).pathname,
      },
    },
  },
});
