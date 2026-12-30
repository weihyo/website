# weihyo.dev

Astro static blog for the `weihyo-astro` Worker. The workers.dev deployment
is a preview site and keeps `noindex` enabled.

## Development

Use Node.js 24. Run `npm ci` and then `npm run dev`.
Write Markdown or MDX posts under `src/content/blog` with title, date and tags.
The navigation avatar is served from [weihyo/images](https://github.com/weihyo/images/tree/main/website).
Replace `website/avatar.jpg` there to update it.

Run `npm run build` followed by `npm run preview` to check the static site,
Pagefind search, RSS and sitemap. `SITE_URL` overrides the site's absolute
URL at build time.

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

A push to `main` updates [the stable preview](https://weihyo-astro.studentweis.workers.dev/).
