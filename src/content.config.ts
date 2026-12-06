import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

const picture = z.object({ src: z.string(), alt: z.string().min(1) });
export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/projects' }),
    schema: z.object({ title: z.string(), category: z.string(), tags: z.array(z.string().trim().min(1)).min(1), what: z.string(), whyShort: z.string().trim().min(1), whyLong: z.string().trim().min(1), risk: z.string().optional(), order: z.number(), cover: picture.optional(), gallery: z.array(picture).default([]) })
  }),
  updates: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/updates' }),
    schema: z.object({ project: reference('projects'), title: z.string(), date: z.coerce.date(), start: z.coerce.date().optional() })
  })
};
