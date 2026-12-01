import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per selected project in src/content/projects/.
// The schema checks every file's frontmatter at build time.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      context: z.string(),
      listContext: z.string(), // short line for the home page, e.g. "Ominimo, 2026"
      role: z.string(),
      period: z.string(),
      team: z.string().optional(),
      stack: z.array(z.string()),
      listStack: z.array(z.string()).optional(), // shorter stack for the home page
      links: z.array(z.object({ label: z.string(), href: z.url() })).optional(),
      order: z.number(),
      status: z.enum(['live', 'in progress', 'in testing']).optional(),
      visual: z.enum(['lifecycle', 'skills', 'shelving', 'variometer', 'invoice', 'speedup']),
      gallery: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
        .optional(),
    }),
});

export const collections = { projects };
