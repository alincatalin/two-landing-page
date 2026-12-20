import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Short, self-contained answer shown at the top and used for answer engines.
    answer: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Optional interactive tool rendered under the answer box.
    // Optional link shown inside the answer box.
    answerLink: z.object({ href: z.string(), text: z.string() }).optional(),
    tool: z.enum(['standard-drink-calculator']).optional(),
    // Optional HowTo steps, emitted as HowTo JSON-LD.
    howTo: z.object({ name: z.string(), steps: z.array(z.string()) }).optional(),
    // Optional ranked list, emitted as ItemList JSON-LD.
    itemList: z.object({
      name: z.string(),
      items: z.array(z.object({ name: z.string(), url: z.string(), description: z.string().optional() })),
    }).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { blog };
