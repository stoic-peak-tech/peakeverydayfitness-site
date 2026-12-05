import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string().default('Michelle Rieber'),
    // True for posts sent in through the guest form.
    guest: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    // Posts with draft: true are never built or listed.
    draft: z.boolean().default(false),
  }),
});

// One entry per question; the Markdown body is the answer. Edited in /admin.
const faq = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    order: z.number().int().default(100),
  }),
});

export const collections = { blog, faq };
