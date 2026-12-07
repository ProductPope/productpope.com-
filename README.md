# productpope.com

Personal site of Marcin Woźny: AI & Agentic Commerce. Static site built with [Astro](https://astro.build), deployed to cyber_GO (cyberfolks) by GitHub Actions on every push to `main`.

## Write a post

1. Add `src/content/posts/<slug>.md`. The file name is the URL: `https://productpope.com/<slug>/`.
2. Front matter:

   ```yaml
   ---
   title: "Post title"
   description: "One or two sentences for search and social previews."
   date: 2026-12-07T09:00:00Z
   categories: ["ai"]        # ai | product | other
   tags: []
   draft: false               # true = not published
   ---
   ```

3. Images go to `public/img/...` and are referenced as `/img/...`.
4. Commit and push to `main`. The site is live a minute later.

## Edit the home page

- Facts (talks, councils, press, roles): `src/data/site.ts`
- Text: `src/pages/index.astro`
- Look: `src/styles/global.css`

## Local

```bash
npm install
npm run dev
```

## Old URLs

All WordPress post, category, tag and feed URLs are kept as they were. Merged pages are redirected in `public/.htaccess`.

## Deploy

GitHub Actions builds the site and uploads it through the DirectAdmin API (`scripts/da-deploy.mjs`):
the build is extracted into a new folder next to `public_html` and swapped in. The previous version is
kept as `previous-<date>` (one copy); a WordPress `public_html` is never deleted, it becomes `wp-backup-<date>`,
outside the web root.

- Secrets (Settings → Secrets and variables → Actions): `DA_USER` (DirectAdmin login), `DA_KEY` (DirectAdmin Login Key).
- File `.deploy-mode`: `deploy` = every push to `main` goes live; `inspect` = only list the server folder; `off` = build only.
  The workflow can also be run by hand (Actions → Deploy to cyber_GO → Run workflow).
- Rollback: in the DirectAdmin file manager rename `public_html` away and `previous-<date>` back to `public_html`.
- Analytics: put the Cloudflare Web Analytics token into `src/data/site.ts` (`cfAnalyticsToken`).

`_migration/` holds the one-off WordPress → Markdown script and the list of old URLs.
