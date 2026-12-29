import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Alle Textseiten. Der Pfad unter src/content ist zugleich die Adresse. */
const texte = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content' }),
  schema: z.object({
    titel: z.string(),
    status: z.enum(['leer', 'entwurf', 'fertig']),
    beschreibung: z.string().optional(),
    quellen: z.array(z.object({ text: z.string(), url: z.url().optional() })).default([]),
  }),
});

export const collections = { texte };
