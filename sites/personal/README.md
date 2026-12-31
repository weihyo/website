# weihyo

Astro personal site at [weihyo.dev](https://weihyo.dev/) on the `weihyo-astro`
Worker. The `weihyo.dev/*` route in `wrangler.jsonc` uses the existing proxied
apex DNS records. Keep the Cloudflare proxy enabled for the route to work.
The stable and per-commit workers.dev previews use an `X-Robots-Tag: noindex` header from
`public/_headers`. Canonical links, robots.txt and the sitemap point to the
production domain.

## Development

Use Node.js 24. Run `npm ci` and then `npm run dev`.
The navigation avatar is served from [weihyo/images](https://github.com/weihyo/images/tree/main/website).
Replace `website/avatar.jpg` there to update it.

Run `npm run build` followed by `npm run preview` to check the site and sitemap. `SITE_URL` overrides the site's absolute
URL at build time.

The site uses the same three URLs for Chinese and English. Edit the translation
pairs in `src/i18n.ts` (Chinese first). Astro renders Chinese by default.
The language button swaps text and accessible labels in place and stores the
preference in `localStorage` under `language`.

The blog, notes and feed templates live in `src/drafts/`, outside the published
routes. Sample Markdown in `src/content/blog/` stays unpublished. Before
enabling writing, review those examples, restore the relevant templates to
`src/pages/` and add Pagefind back to the build after `astro build`.

## Cloudflare Workers Builds

Connect `weihyo/website` to `weihyo-astro` with the repository root as the
build directory. Use these dashboard settings with branch previews enabled.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |

Enable the worker's **Preview URL** under Domains as well as preview builds.
If a build succeeds but the PR has no link, check both switches.
Anyone with a preview URL can view the generated pages, so keep private
drafts out of the build. Check the preview on each pull request before merging.

A push to `main` deploys [the live site](https://weihyo.dev/) and
[the stable preview](https://weihyo-astro.studentweis.workers.dev/).
