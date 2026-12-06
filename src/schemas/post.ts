import { z } from 'astro/zod';

/** A news/progress post in /updates. Signed "Hausla": the founder stays anonymous. */
export const postSchema = z.object({
  title: z.string(),
  summary: z.string().max(240),
  date: z.coerce.date(),
  author: z.string().default('Hausla'),
});
