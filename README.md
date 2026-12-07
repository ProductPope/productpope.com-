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

## Deploy setup (one time)

1. In the cyber_GO panel: enable SSH, add the public half of a new key.
2. In GitHub → Settings → Secrets and variables → Actions add:
   `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER`, `DEPLOY_PATH` (the domain's `public_html/`), `DEPLOY_SSH_KEY`.
3. On the server move the WordPress files from `public_html/` into `public_html/_wp-backup/`
   (the deploy refuses to run while `wp-config.php` is in `public_html/`; `_wp-backup/` is blocked from the web).
4. Run the "Deploy to cyber_GO" workflow.
5. Analytics: put the Cloudflare Web Analytics token into `src/data/site.ts` (`cfAnalyticsToken`).

`_migration/` holds the one-off WordPress → Markdown script and the list of old URLs.
