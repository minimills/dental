import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Content collections. Everything a non-developer edits lives here as Markdown
 * or JSON, so text changes never touch a .astro file.
 *
 * These schemas are also what Pages CMS reads via .pages.yml — if you add a
 * field here, add it there too, or the CMS form will not show it.
 */

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160),
    /** Key from src/lib/icons.ts. Unknown keys fall back to a neutral mark. */
    icon: z.string().default('tooth'),
    /** Optional photo for the service page. Path under src/assets. */
    photo: z.string().default(''),
    order: z.number().default(99),
    /** Shown on the home page when true. Home shows the first six. */
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    /** e.g. "DMD" — leave empty if you are not sure. Never guess. */
    credentials: z.string().default(''),
    /**
     * Path to a file under src/assets, as Pages CMS writes it. Resolved to a
     * real image by src/lib/media.ts, so it is still optimised. Empty is fine:
     * a labelled placeholder of the same size takes its place.
     */
    photo: z.string().default(''),
    order: z.number().default(99),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const faqs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faqs' }),
  schema: z.object({
    question: z.string(),
    category: z
      .enum(['Visiting us', 'Treatment', 'Costs and insurance', 'Appointments'])
      .default('Visiting us'),
    order: z.number().default(99),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/**
 * Empty on purpose. Do not add invented quotes — the home page simply hides
 * the testimonials section while this collection has no entries.
 */
const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    quote: z.string(),
    author: z.string(),
    /** Where it came from, e.g. "Google review". Keeps us honest. */
    source: z.string().default(''),
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { services, team, faqs, testimonials, pages };
