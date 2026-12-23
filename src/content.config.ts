import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date(),
    category: z.enum(['fees', 'rules', 'setup', 'income']),
    audience: z.enum(['owners', 'guests']).default('owners'),
    author: z.string().default('YourStayInn'),
  }),
});

const locations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/locations' }),
  schema: z.object({
    town: z.string(),
    county: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    intro: z.string(),
    order: z.number(),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        }),
      )
      .default([]),
  }),
});

const faqs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faqs' }),
  schema: z.object({
    question: z.string(),
    audience: z.enum(['landlord', 'guest']),
    order: z.number(),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    updatedDate: z.coerce.date(),
  }),
});

// Landing pages kept for search (/airbnb-management/, /areas/ and similar): wording in frontmatter, body in Markdown.
const morePages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/more-pages' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    lede: z.string(),
    cardLinkPrefix: z.string().optional(),
    otherTownsHeading: z.string().optional(),
  }),
});

export const collections = { guides, locations, faqs, legal, morePages };
