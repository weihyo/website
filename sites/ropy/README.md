# Ropy website

Bilingual Astro demo for [Ropy](https://github.com/weihyo/ropy). The static site runs on a dedicated workers.dev preview. It has no custom domains or routes. Both the HTML robots tag and the response header request no indexing.

## Development

Use Node.js 24 and run `npm ci`, then `npm run dev`. For a static production build run `npm run build` and serve `dist` with `npm run preview`.

The site never reads the visitor's clipboard. Copy buttons write the selected install command on request. Only language and theme preferences persist.

## Changelog

The changelog shows public [GitHub releases](https://github.com/weihyo/ropy/releases), ordered by publication time (UTC). It renders the bundled list immediately and requests the current list directly from GitHub in the browser. If the API fails the saved list remains available. Local search includes release notes, tags and both languages of the editorial summaries. A link like `/changelog#v0.8.1` opens a specific release.

Run `node scripts/sync-releases.mjs` before a deployment to refresh `src/data/releases.json`. It excludes drafts and the repeated legacy download matrices. Add bilingual highlights in `src/data/highlights.ts` by exact tag. Releases without a summary open the original notes automatically. Version-specific GitHub links retain the full release, downloads and checksums.

## Content and hosting

- The logo is from Ropy's `assets/logo.svg`. The two PNG screenshots in `public/` are unmodified copies of [weihyo/images/ropy](https://github.com/weihyo/images/tree/6997e09d51950fe51dad953b8932a0b1276fd792/ropy). Keep their original sizes and filenames when refreshing them.
- Stable releases come from the public GitHub Releases API in the browser. If unavailable, the verified release snapshot in `src/release.ts` is used. A new stable tag can change the set of supported binaries. Only known assets in the release are linked.
- The historical search measurement links to its original report. It measures in-memory filtering only.
- This preview uses Cloudflare direct upload. After building, run `node scripts/flat-preview.mjs` with an unused output directory to stage the files in `preview/`. Upload all those files together. You can specify a different directory as the first argument.
- If Git integration is enabled later, use `npm run build`, `npx wrangler deploy` on `main`, and `npx wrangler preview` on other branches. Keep this demo separate from the personal website and DNS.
