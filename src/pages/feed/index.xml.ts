// Served at /feed/ (see public/.htaccess) — same URL as the old WordPress feed.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { allPosts } from '../../lib/posts';
import { site } from '../../data/site';

export async function GET(context: APIContext) {
  const posts = await allPosts();
  return rss({
    title: `${site.name} — Writing`,
    description: 'Notes on AI, Agentic Commerce and Product Discovery.',
    site: context.site ?? site.url,
    trailingSlash: true,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/${p.id}/`,
      categories: p.data.categories,
    })),
    customData: '<language>en</language>',
  });
}
