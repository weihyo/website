# Ropy website

Bilingual Astro site for [Ropy](https://github.com/weihyo/ropy). Canonical links point to
[ropy.weihyo.dev](https://ropy.weihyo.dev/). The stable and branch workers.dev
URLs send `X-Robots-Tag: noindex, nofollow` through `public/_headers`.

## Development

From the repository root, run `pnpm install --frozen-lockfile`, then `pnpm dev:ropy`. Run `pnpm build:ropy` followed by `pnpm --filter @weihyo/ropy preview` to exercise the built site and release endpoints in the local Workers runtime.

The site never reads the visitor's clipboard. Copy buttons write the selected install command on request. Only language and theme preferences persist.

## Downloads and changelog

The site renders bundled data first, then requests one same-origin feed per page. Without JavaScript the homepage lists installers for all three platforms, and the changelog links directly to the saved releases on GitHub.

- `/api/releases/latest` returns the latest stable GitHub tag, filenames and sizes. Only known packages present in that release get download links. Downloads still go directly to GitHub.
- `/api/releases` returns public [GitHub releases](https://github.com/weihyo/ropy/releases), including prereleases, ordered by publication time (UTC). Local search includes notes, tags and both languages of the editorial summaries. A link like `/changelog#v0.8.1` opens a specific release.

The Worker uses the Cloudflare Cache API to store each successful feed for 600 seconds per host and data center. The first request after expiry or eviction fetches fresh data. Browsers receive `Cache-Control: no-store` so they cannot extend this window. Inspect `X-Release-Cache` on a GET request for `MISS`, `HIT` or `BYPASS` (upstream failure). If a feed fails, the page keeps the stable downloads in `src/release.ts` or the history in `src/data/releases.json`. No KV, schedule or GitHub token is required.

`X-Release-Source` identifies the GitHub REST API (`api`) or the public releases used when GitHub rate-limits it (`artifacts`). In that case the Worker checks the stable updater manifest against the same tag's `bench-sizes.json`, including DMGs. For the changelog it combines recent tags and dates from the release Atom feed with the matching sections of the newest tag's `CHANGELOG.md`. Older entries come from the bundled snapshot until the full API is available again.

From `sites/ropy`, run `node scripts/sync-releases.mjs` to refresh `src/data/releases.json`. It excludes drafts and the repeated legacy download matrices. Add bilingual highlights in `src/data/highlights.ts` by exact tag. Each build runs `pnpm test` to check the release snapshot and API fallback before generating the site. Releases without a summary open the original notes automatically. Version-specific GitHub links retain the full release, downloads and checksums.

## Content and hosting

- The [logo and screenshots](https://github.com/weihyo/images/tree/main/ropy) load directly from the image repository. Update [the URLs and dimensions](src/images.ts) together. The homepage preloads only the first WebP. The viewer loads the original PNG on demand.
- The historical search measurement links to its original report. It measures in-memory filtering only.

## Cloudflare Workers Builds

The [repository build settings](../../README.md#cloudflare-workers-builds) deploy the [`website-ropy` Worker](cloudflare.config.ts) on the custom domain `ropy.weihyo.dev` only in production. Preview builds have no custom domain.

Astro uses server output to include [the release Worker](worker.mjs). The homepage, changelog, 404 page and robots.txt explicitly opt into prerendering. Keep canonical URLs free of the generated `.html` suffix. Keep new pages prerendered: the Worker passes requests outside the two release endpoints to the `ASSETS` binding, not an Astro server renderer.

The optional `scripts/flat-preview.mjs` helper stages static assets only for manual uploads. It does not include the API.
