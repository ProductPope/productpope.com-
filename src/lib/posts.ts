import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function allPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const fmtDate = (d: Date) => d.toISOString().slice(0, 10);

const LABELS: Record<string, string> = {
  ai: 'AI',
  product: 'Product',
  other: 'Other',
  uncategorized: 'Uncategorized',
  backlog: 'Backlog',
  experiments: 'Experiments',
  hypothesis: 'Hypothesis',
};
export const label = (slug: string) => LABELS[slug] ?? slug.replace(/-/g, ' ');
