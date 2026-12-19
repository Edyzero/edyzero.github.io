import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** One Markdown file per guide and language: src/guides/en/<name>.md and src/guides/es/<name>.md. */
export const collections = {
  guides: defineCollection({
    loader: glob({ pattern: "*/*.md", base: "./src/guides" }),
    schema: z.object({
      title: z.string().max(80),
      description: z.string().max(165),
      /** The whole answer in a few sentences. Shown first. */
      answer: z.string(),
      /** One line for lists. */
      short: z.string().max(120),
      order: z.number(),
      project: z.enum(["invoice", "evidence"]),
      published: z.date(),
      updated: z.date().optional(),
    }),
  }),
};
