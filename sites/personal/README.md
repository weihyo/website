# weihyo

Astro personal site at [weihyo.dev](https://weihyo.dev/) on the `website-personal`
Worker. The `weihyo.dev/*` route in [cloudflare.config.ts](cloudflare.config.ts) uses the existing proxied
apex DNS records. Keep the Cloudflare proxy enabled for the route to work.
The stable and per-commit workers.dev previews use an `X-Robots-Tag: noindex` header from
`public/_headers`. Canonical links, robots.txt and the sitemap point to the
production domain.

## Development

From the repository root, run `pnpm install --frozen-lockfile`, then `pnpm dev`.
The navigation avatar and site icon are served from [weihyo/images](https://github.com/weihyo/images/tree/main/website).
Update `website/avatar.jpg` or `website/lake.svg` there.

Run `pnpm build:personal` followed by `pnpm --filter @weihyo/personal preview` to check the site and sitemap. `SITE_URL` overrides the site's absolute
URL at build time.

The site uses the same three URLs for Chinese and English. Edit the translation
pairs in `src/i18n.ts` (Chinese first). Astro renders Chinese by default.
The language button swaps text and accessible labels in place and stores the
preference in `localStorage` under `language`.

The home, projects and about pages share [project URLs](src/projectUrls.ts).
All four Ropy links use `projectUrls.ropy` and point to [ropy.weihyo.dev](https://ropy.weihyo.dev/).

The blog, notes and feed templates live in `src/drafts/`, outside the published routes. To publish posts, move `src/drafts/content.config.ts` back to `src/content.config.ts`, add Markdown files to `src/content/blog/`, move the templates you need to `src/pages/` and run Pagefind after `astro build` for blog search. Keep unpublished writing outside this repository.

## Cloudflare Workers Builds

The [repository build settings](../../README.md#cloudflare-workers-builds) publish only the prerendered assets. No server entrypoint or session storage is required.
Enable Preview URL under Domains and branch builds in Settings. Anyone with a preview
URL can view the generated pages, so keep private drafts out of the build.

A personal site change on `main` updates [the live site](https://weihyo.dev/)
and [the stable workers.dev URL](https://website-personal.studentweis.workers.dev/).
Before merging, check the three pages, the language toggle, canonical URLs,
robots.txt and the sitemap on the branch preview.
