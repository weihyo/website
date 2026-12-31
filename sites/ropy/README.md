# Ropy website

Bilingual Astro demo for [Ropy](https://github.com/weihyo/ropy). The static site runs on a dedicated workers.dev preview. It has no custom domains or routes. Both the HTML robots tag and the response header request no indexing.

## Development

From `sites/ropy` with Node.js 24, run `npm ci`, then `npm run dev`. For a static production build run `npm run build` and serve `dist` with `npm run preview`.

The site never reads the visitor's clipboard. Copy buttons write the selected install command on request. Only language and theme preferences persist.

## Changelog

The changelog shows public [GitHub releases](https://github.com/weihyo/ropy/releases), ordered by publication time (UTC). It renders the bundled list immediately and requests the current list directly from GitHub in the browser. If the API fails the saved list remains available. Local search includes release notes, tags and both languages of the editorial summaries. A link like `/changelog#v0.8.1` opens a specific release.

Run `node scripts/sync-releases.mjs` to refresh `src/data/releases.json`. It excludes drafts and the repeated legacy download matrices. Add bilingual highlights in `src/data/highlights.ts` by exact tag. Each build runs `npm test` to check the release snapshot and API fallback before generating the site. Releases without a summary open the original notes automatically. Version-specific GitHub links retain the full release, downloads and checksums.

## Content and hosting

- The logo is from Ropy's `assets/logo.svg`. The two PNG screenshots in `public/` are unmodified copies of [weihyo/images/ropy](https://github.com/weihyo/images/tree/6997e09d51950fe51dad953b8932a0b1276fd792/ropy). Keep their original sizes and filenames when refreshing them.
- Stable releases come from the public GitHub Releases API in the browser. If unavailable, the verified release snapshot in `src/release.ts` is used. A new stable tag can change the set of supported binaries. Only known assets in the release are linked.
- The historical search measurement links to its original report. It measures in-memory filtering only.

## Cloudflare Workers Builds

The [repository build settings](../../README.md#cloudflare-workers-builds) use
`sites/ropy` as the working directory. Only changes under this directory
trigger `ropy-website`. Non-production branches get isolated previews. On
`main`, the Worker serves [the demo](https://ropy-website.studentweis.workers.dev/)
and [its changelog](https://ropy-website.studentweis.workers.dev/changelog).
Keep the Worker on workers.dev with no custom domain or routes. Enable the
Preview URL switch for branch and pull request links.

Wrangler serves the generated `dist/` tree directly. The old
`scripts/flat-preview.mjs` helper is only for staging a manual upload and
is outside the automatic build.
