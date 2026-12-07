// One-off migration: WordPress REST API dump (_migration/raw) -> Markdown posts.
// Run: npm run migrate
import fs from 'node:fs';
import path from 'node:path';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

const root = path.resolve(import.meta.dirname, '..');
const raw = (f) => JSON.parse(fs.readFileSync(path.join(root, '_migration/raw', f), 'utf8'));

const posts = raw('posts_per_page_100__embed_wp_term.json');
const cats = Object.fromEntries(raw('categories_per_page_100.json').map((c) => [c.id, c.slug]));
const tags = Object.fromEntries(raw('tags_per_page_100.json').map((t) => [t.id, t.slug]));

const td = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  bulletListMarker: '-',
  emDelimiter: '*',
});
td.use(gfm);
// WordPress wraps images in <figure>; keep caption as italic line.
td.addRule('figcaption', {
  filter: 'figcaption',
  replacement: (content) => `\n\n*${content.trim()}*\n\n`,
});

const decode = (s) =>
  s
    .replace(/&#8217;|&#8216;/g, '’')
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&#8230;/g, '…')
    .replace(/&amp;/g, '&')
    .replace(/&#038;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));

const strip = (html) => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

const yaml = (s) => JSON.stringify(s);

const outDir = path.join(root, 'src/content/posts');
fs.mkdirSync(outDir, { recursive: true });

for (const p of posts) {
  let html = p.content.rendered
    .replace(/https?:\/\/(www\.)?productpope\.com\/(?=wp-content\/uploads\/)/g, '/')
    .replace(/https?:\/\/(www\.)?productpope\.com\/index\.php\//g, '/')
    .replace(/href="https?:\/\/(www\.)?productpope\.com\//g, 'href="/')
    // drop WordPress responsive srcset/sizes, they point at sizes we do not migrate
    .replace(/\s(srcset|sizes)="[^"]*"/g, '');
  const body = td.turndown(html).replace(/\n{3,}/g, '\n\n').trim();
  const fm = [
    '---',
    `title: ${yaml(decode(p.title.rendered))}`,
    `description: ${yaml(strip(p.excerpt.rendered).replace(/\s*\[…\]$/, '…').slice(0, 300))}`,
    `date: ${p.date_gmt}Z`,
    `updated: ${p.modified_gmt}Z`,
    `categories: [${p.categories.map((c) => yaml(cats[c])).join(', ')}]`,
    `tags: [${p.tags.map((t) => yaml(tags[t])).join(', ')}]`,
    `wpId: ${p.id}`,
    '---',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(outDir, `${p.slug}.md`), fm + body + '\n');
}
console.log(`Migrated ${posts.length} posts -> src/content/posts`);
