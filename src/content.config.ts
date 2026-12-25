import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const site = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/site' }),
  schema: z.object({
    siteTitle: z.string(),
    siteDescription: z.string(),
    brand: z.string(),
    nav: z.object({
      projects: z.string(),
      contact: z.string(),
    }),
    sectionTitles: z.object({
      projects: z.string(),
      spotlightBadge: z.string(),
      stack: z.string(),
      contact: z.string(),
    }),
    labels: z.object({
      sourceCode: z.string(),
      liveDemo: z.string(),
      copyEmail: z.string(),
      copiedEmail: z.string(),
      toggleTheme: z.string(),
      statusActive: z.string(),
      statusDev: z.string(),
      statusArchived: z.string(),
      footerNote: z.string(),
    }),
    console: z.object({
      triggerLabel: z.string(),
      closeLabel: z.string(),
      welcome: z.string(),
      prompt: z.string(),
      whoami: z.string(),
      placeholder: z.string(),
      unknownCommand: z.string(),
      themeSwitched: z.string(),
      helpLines: z.array(z.string()),
    }),
  }),
});

const hero = defineCollection({
  loader: glob({ pattern: 'hero.md', base: './src/content/sections' }),
  schema: z.object({
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    status: z.string().optional(),
    primaryCtaLabel: z.string(),
    primaryCtaHref: z.string(),
    secondaryCtaLabel: z.string(),
    secondaryCtaHref: z.string(),
  }),
});

const contact = defineCollection({
  loader: glob({ pattern: 'contact.md', base: './src/content/sections' }),
  schema: z.object({
    showEmail: z.boolean().default(false),
    email: z.string().email().optional(),
    stack: z.array(z.string()).default([]),
    links: z
      .array(
        z.object({
          label: z.string(),
          handle: z.string(),
          url: z.string().url(),
        }),
      )
      .default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    year: z.string().optional(),
    status: z.enum(['activo', 'en-desarrollo', 'archivado']).default('activo'),
    spotlight: z.boolean().default(false),
    featured: z.boolean().default(true),
    order: z.number().default(100),
    stack: z.array(z.string()).default([]),
    repoUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
  }),
});

export const collections = {
  site,
  hero,
  contact,
  projects,
};
