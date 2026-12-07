import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional().default(''),
    image: z.string().optional().default(''),
    image_alt: z.string().optional().default(''),
    image_position: z.string().optional().default(''),
    draft: z.boolean().optional().default(false),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    name: z.string(),
    place: z.string().optional().default(''),
    business: z.string().optional().default(''),
    member_since: z.string().optional().default(''),
    quote: z.string(),
    photo: z.string().optional().default(''),
    photo_position: z.string().optional().default(''),
    consent: z.boolean().default(false),
  }),
});

export const collections = { news, stories };
