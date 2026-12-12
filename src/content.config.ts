import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { languages } from './i18n/ui';

const blog = defineCollection({
  // Files live in src/content/blog/<lang>/<slug>.md
  loader: glob({ pattern: '{tr,en}/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Tags are used in URLs, so they are limited to lowercase ASCII and hyphens.
    tags: z.array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)).default([]),
    lang: z.enum(languages),
    // Same value in both languages links a post to its translation.
    translationKey: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
