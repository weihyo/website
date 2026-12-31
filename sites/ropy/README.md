# Ropy website

Bilingual Astro site for [Ropy](https://github.com/weihyo/ropy). Canonical links point to
[ropy.weihyo.dev](https://ropy.weihyo.dev/). The stable and branch workers.dev
URLs send `X-Robots-Tag: noindex, nofollow` through `public/_headers`.

## Development

From `sites/ropy` with Node.js 24, run `npm ci`, then `npm run dev`. Run `npm run build` and `npx wrangler dev` to test the site with its release endpoints. The Astro dev server and `npm run preview` serve only the static site and use the bundled snapshots.

The site never reads the visitor's clipboard. Copy buttons write the selected install command on request. Only language and theme preferences persist.

## Downloads and changelog

The site renders bundled data first, then requests one same-origin feed per page.

- `/api/releases/latest` returns the latest stable GitHub tag, filenames and sizes. Only known packages present in that release get download links. Downloads still go directly to GitHub.
- `/api/releases` returns public [GitHub releases](https://github.com/weihyo/ropy/releases), including prereleases, ordered by publication time (UTC). Local search includes notes, tags and both languages of the editorial summaries. A link like `/changelog#v0.8.1` opens a specific release.

The Worker uses the Cloudflare Cache API to store each successful feed for 600 seconds per host and data center. The first request after expiry or eviction fetches fresh data. Browsers receive `Cache-Control: no-store` so they cannot extend this window. Inspect `X-Release-Cache` on a GET request for `MISS`, `HIT` or `BYPASS` (upstream failure). If a feed fails, the page keeps the stable downloads in `src/release.ts` or the history in `src/data/releases.json`. No KV, schedule or GitHub token is required.

`X-Release-Source` identifies the GitHub REST API (`api`) or the public releases used when GitHub rate-limits it (`artifacts`). In that case the Worker checks the stable updater manifest against the same tag's `bench-sizes.json`, including DMGs. For the changelog it combines recent tags and dates from the release Atom feed with the matching sections of the newest tag's `CHANGELOG.md`. Older entries come from the bundled snapshot until the full API is available again.

Run `node scripts/sync-releases.mjs` to refresh `src/data/releases.json`. It excludes drafts and the repeated legacy download matrices. Add bilingual highlights in `src/data/highlights.ts` by exact tag. Each build runs `npm test` to check the release snapshot and API fallback before generating the site. Releases without a summary open the original notes automatically. Version-specific GitHub links retain the full release, downloads and checksums.

## Content and hosting

- The logo is from Ropy's `assets/logo.svg`. The two PNG screenshots in `public/` are unmodified copies of [weihyo/images/ropy](https://github.com/weihyo/images/tree/6997e09d51950fe51dad953b8932a0b1276fd792/ropy). Keep their original sizes and filenames when refreshing them.
- The historical search measurement links to its original report. It measures in-memory filtering only.

## Cloudflare Workers Builds

The [repository build settings](../../README.md#cloudflare-workers-builds) use
`sites/ropy` as the working directory. Only changes under this directory
trigger `ropy-website`. Non-production branches get isolated previews. On
`main`, the Worker serves [the homepage](https://ropy.weihyo.dev/)
and [the changelog](https://ropy.weihyo.dev/changelog) on the custom domain
declared in `wrangler.jsonc`. Keep Preview URL enabled for branch and pull request links.

Wrangler serves the generated `dist/` tree directly. The old
`scripts/flat-preview.mjs` helper is only for staging a manual upload and
is outside the automatic build.
