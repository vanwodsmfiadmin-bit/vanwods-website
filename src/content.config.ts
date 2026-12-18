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

// Extra pages that staff make in Pages CMS ("Extra pages").
// Empty fields may be saved as null, so every field falls back to a safe default.
const text = (fallback = '') => z.string().nullish().transform((v) => v ?? fallback);
const flag = z.boolean().nullish().transform((v) => v ?? false);
const section = z.object({
  heading: text(),
  text: text(),
  image: text(),
  image_alt: text(),
  image_position: text(),
  image_side: text('right'),
  background: text('white'),
  button_label: text(),
  button_link: text(),
});
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    intro: text(),
    hero_image: text(),
    hero_image_alt: text(),
    hero_image_position: text(),
    sections: z.array(section).nullish().transform((v) => v ?? []),
    show_in_menu: flag,
    menu_group: text('top'),
    menu_label: text(),
    draft: flag,
  }),
});

// Projects (Solar Project and any others staff add). The food processing facility has its own page.
const num = z.coerce.number().nullish().transform((v) => v ?? 99);
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    menu_label: text(),
    status: text(),
    summary: text(),
    intro: text(),
    hero_image: text(),
    hero_image_alt: text(),
    hero_image_position: text(),
    sections: z.array(section).nullish().transform((v) => v ?? []),
    partners: z.array(z.string().nullish()).nullish().transform((v) => (v ?? []).filter((x): x is string => Boolean(x))),
    order: num,
    draft: flag,
  }),
});

// Partner organisations, listed on "Our partners" and on the projects they belong to.
const partners = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/partners" }),
  schema: z.object({
    name: z.string(),
    logo: text(),
    link: text(),
    text: text(),
    order: num,
    hidden: flag,
  }),
});

export const collections = { news, stories, pages, projects, partners };
