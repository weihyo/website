# weihyo

Astro personal site at [weihyo.dev](https://weihyo.dev/) on the `weihyo-astro`
Worker. The `weihyo.dev/*` route in [the root Wrangler config](../../wrangler.jsonc) uses the existing proxied
apex DNS records. Keep the Cloudflare proxy enabled for the route to work.
The stable and per-commit workers.dev previews use an `X-Robots-Tag: noindex` header from
`public/_headers`. Canonical links, robots.txt and the sitemap point to the
production domain.

## Development

From `sites/personal` with Node.js 24, run `npm ci` and then `npm run dev`.
The navigation avatar is served from [weihyo/images](https://github.com/weihyo/images/tree/main/website).
Replace `website/avatar.jpg` there to update it.

Run `npm run build` followed by `npm run preview` to check the site and sitemap. `SITE_URL` overrides the site's absolute
URL at build time.

The site uses the same three URLs for Chinese and English. Edit the translation
pairs in `src/i18n.ts` (Chinese first). Astro renders Chinese by default.
The language button swaps text and accessible labels in place and stores the
preference in `localStorage` under `language`.

The home, projects and about pages share [project URLs](src/projectUrls.ts).
Ropy uses its stable workers.dev address so the link survives branch deletion.
Once `https://ropy.weihyo.dev/` serves the Ropy site over HTTPS, update
`projectUrls.ropy` there to switch all four links together.

The blog, notes and feed templates live in `src/drafts/`, outside the published
routes. Sample Markdown in `src/content/blog/` stays unpublished. Before
enabling writing, review those examples, restore the relevant templates to
`src/pages/` and add Pagefind back to the build after `astro build`.

## Cloudflare Workers Builds

The [repository build settings](../../README.md#cloudflare-workers-builds)
keep the Cloudflare working directory at the repository root. The root build
installs this site's locked dependencies and produces `sites/personal/dist`.
Enable Preview URL under Domains and branch builds in Settings. Anyone with a preview
URL can view the generated pages, so keep private drafts out of the build.

A personal site change on `main` updates [the live site](https://weihyo.dev/)
and [the stable workers.dev URL](https://weihyo-astro.studentweis.workers.dev/).
Before merging, check the three pages, the language toggle, canonical URLs,
robots.txt and the sitemap on the branch preview.
