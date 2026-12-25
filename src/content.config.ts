import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({ title: z.string(), description: z.string().max(170), topic: z.string(), date: z.coerce.date(), order: z.number().default(0) }),
});
export const collections = { blog };
