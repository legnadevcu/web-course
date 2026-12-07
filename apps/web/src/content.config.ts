import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      // Campos propios del curso. Son opcionales para que las páginas de inicio
      // de cada módulo puedan existir sin ellos.
      extend: z.object({
        /** Módulo al que pertenece el tema, por ejemplo `01-js`. */
        module: z.string().optional(),
        /** Tema dentro del módulo, por ejemplo `03-funciones`. */
        topic: z.string().optional(),
        /** Duración estimada de lectura y práctica, en minutos. */
        estimatedMinutes: z.number().int().positive().optional(),
      }),
    }),
  }),
  // Traducciones de la interfaz. Starlight ya trae español; este archivo queda
  // para poder ajustar textos concretos sin tocar el paquete.
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
