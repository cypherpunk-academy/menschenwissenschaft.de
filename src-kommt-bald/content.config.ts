import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const texte = defineCollection({
  loader: glob({ pattern: 'seiten/*.md', base: './src/content' }),
  schema: z.object({
    titel: z.string(),
    status: z.enum(['leer', 'entwurf', 'fertig']),
    beschreibung: z.string().optional(),
    quellen: z.array(z.object({ text: z.string(), url: z.url().optional() })).default([]),
  }),
});

export const collections = { texte };
