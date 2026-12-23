import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Everything here can be edited in Sveltia CMS (/admin/). Keep the fields in
// step with public/admin/config.yml.

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

const home = defineCollection({
  loader: glob({ pattern: 'home.yaml', base: './src/content/settings' }),
  schema: z.object({
    headline: z.string(),
    intro: z.string(),
    features: z.array(z.object({ title: z.string(), text: z.string() })),
  }),
});

const download = defineCollection({
  loader: glob({ pattern: 'download.yaml', base: './src/content/settings' }),
  schema: z.object({
    // The current release, as on GitHub: tag v<version>, build number in the .deb name.
    version: z.string().regex(/^\d+\.\d+$/, 'like 1.1'),
    build: z.number().int().positive(),
    published: z.coerce.date(),
    // An optional beta to point to (a GitHub pre-release v<beta_version>).
    beta_version: z.string().regex(/^\d+\.\d+$/, 'like 1.3').optional(),
    note: z.string().optional(),
  }),
});

export const collections = { news, pages, home, download };
