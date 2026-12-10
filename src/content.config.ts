import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    category: z.string().trim().min(1),
    technologies: z.array(z.string().trim().min(1)).min(1),
    status: z.enum(['Em desenvolvimento', 'Concluído', 'Arquivado']),
    featured: z.boolean().default(false),
    repository: z.url({ protocol: /^https$/, hostname: /^github\.com$/ }).optional(),
    links: z.array(z.object({
      label: z.string().trim().min(1),
      url: z.url({ protocol: /^https$/ }),
    })).default([]),
  }),
});

export const collections = { projects };
