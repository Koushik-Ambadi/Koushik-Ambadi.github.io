import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const evidence = z.object({
  state: z.enum(['placeholder', 'discussion', 'documented', 'verified']),
  publication: z.enum(['placeholder_only', 'review_required', 'approved_public']),
  sourceLabel: z.string(),
  limitations: z.string()
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    eyebrow: z.string(),
    summary: z.string(),
    role: z.string(),
    period: z.string(),
    status: z.enum(['Placeholder', 'Concept', 'Experiment', 'In progress', 'Complete']),
    featured: z.boolean().default(false),
    order: z.number().int(),
    tags: z.array(z.string()),
    questions: z.array(z.string()),
    publicUrl: z.url().optional(),
    evidence
  })
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    kind: z.enum(['Decision note', 'Experiment log', 'Concept note', 'Handoff']),
    dateLabel: z.string(),
    readTime: z.string(),
    tags: z.array(z.string()),
    order: z.number().int(),
    evidence
  })
});

export const collections = { projects, notes };
