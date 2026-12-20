import { z, defineCollection } from 'astro:content';

const blogCollection = defineCollection({
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tags: z.array(z.string()),
      description: z.string(),
      pubDate: z.string().transform((str) => new Date(str)),
      imgUrl: image(),
      imgAlt: z.string().optional(),
      imgFit: z.enum(['cover', 'contain']).optional().default('cover'),
      live: z.boolean().optional().default(true),
      link: z.string().optional(),
      hideButton: z.boolean().optional().default(false),
      draft: z.boolean().optional().default(false),
    }),
});

export const collections = {
  work: blogCollection,
};
