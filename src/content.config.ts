import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    title: z.string().trim().min(1),
    subtitle: z.string().trim().min(1).optional(),
    description: z.string().trim().min(1),
    category: z.string().trim().min(1),
    secondaryCategory: z.string().trim().min(1).optional(),
    technologies: z.array(z.string().trim().min(1)).min(1),
    status: z.enum([
      'Em desenvolvimento',
      'Protótipo colaborativo em desenvolvimento',
      'MVP técnico experimental',
      'Protótipo funcional',
      'Concluído',
      'Arquivado',
    ]),
    order: z.number().int().positive().default(Number.MAX_SAFE_INTEGER),
    featured: z.boolean().default(false),
    repository: z.url({ protocol: /^https$/, hostname: /^github\.com$/ }).optional(),
    links: z.array(z.object({
      label: z.string().trim().min(1),
      url: z.url({ protocol: /^https$/ }),
    })).default([]),
  }),
});

const projectsEn = defineCollection({
  loader: glob({ base: './src/content/projects-en', pattern: '*.md' }),
  schema: z.strictObject({
    description: z.string().trim().min(1),
    subtitle: z.string().trim().min(1).optional(),
    linkLabels: z.array(z.string().trim().min(1)).default([]),
  }),
});

export const collections = { projects, projectsEn };
