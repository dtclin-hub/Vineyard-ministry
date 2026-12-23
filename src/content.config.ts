import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import scripture from './data/scripture.json';

const ministries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ministries' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    glyph: z.string().max(2),
    eyebrow: z.string(),
    summary: z.string(),
    description: z.string(),
    /** 只給沒有固定聚會的事工用；固定聚會的時間地點在 src/data/site.json */
    when: z.string().optional(),
    forWhom: z.string(),
    /** src/data/scripture.json 裡的經文代號 */
    verse: z.custom<keyof typeof scripture>((id) => typeof id === 'string' && id in scripture),
    tone: z.enum(['plum', 'gold', 'bloom']),
    order: z.number(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    closing: z.string(),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
  }),
});

export const collections = { ministries };
