<p align="center">
  <img src="https://raw.githubusercontent.com/weihyo/images/main/website/lake.svg" width="64" alt="Pixel art of a sunset over a lake">
</p>

<h1 align="center">weihyo.dev</h1>

<p align="center">
  <a href="https://weihyo.dev/">Personal site</a> ·
  <a href="https://ropy.weihyo.dev/">Ropy</a>
</p>

This repository hosts my personal website and the websites for my products. Each site lives in its own directory under `sites/`, builds independently with Astro and deploys to a separate Cloudflare Worker.

Product code and releases live in their respective repositories, such as [weihyo/ropy](https://github.com/weihyo/ropy).

## Local development

Use the Node.js version in [.node-version](.node-version) and the pnpm version pinned in [package.json](package.json). With Node.js 24 and Corepack:

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm dev
```

| Site | Start | Build | Preview local build |
| --- | --- | --- | --- |
| [Personal site](sites/personal/README.md) | `pnpm dev` | `pnpm build:personal` | `pnpm --filter @weihyo/personal preview` |
| [Ropy website](sites/ropy/README.md) | `pnpm dev:ropy` | `pnpm build:ropy` | `pnpm --filter @weihyo/ropy preview` |

Run `pnpm run check` for Vite+ checks, Astro diagnostics and tests. Run `pnpm build` for all sites, then `pnpm check:workers` to validate the generated Cloudflare bundles without uploading them. Run `pnpm check:browser` against the builds after [setting up Playwright](CONTRIBUTING.md#checks).

## Workspace

- Each directory in [sites](sites/) owns its pages, design and product logic. The Ropy Worker also serves release feeds. Use the Ropy preview command above to test the built release endpoints.
- [@weihyo/site](packages/site/src/) shares bilingual text, language and theme controls, search and sharing metadata, and the robots.txt handler. Sites set their initial preferences before first paint. Astro consumes shared source directly without a separate package build.
- Host images in [weihyo/images](https://github.com/weihyo/images). Use direct raw URLs for site icons, logos, screenshots and 1200 × 630 sharing cards rather than copying files into `public/`.
- [pnpm-workspace.yaml](pnpm-workspace.yaml) pins shared dependency versions in the catalog. Add internal dependencies with `workspace:*` and update the root lockfile.

## Cloudflare Workers Builds

Use the same lowercase, hyphen-separated slug for `sites/<slug>`, `@weihyo/<slug>` and the Worker `website-<slug>`. Use `personal` for the personal site and the product name for a product site. Keep framework names, domain suffixes and environment labels out of Worker names. Use Cloudflare Previews for non-production builds.

Each site owns its [Cloudflare CLI](https://developers.cloudflare.com/cf/projects/) configuration. Use the repository root as the working directory for both builds, with the pinned Node and pnpm versions. Install with `pnpm install --frozen-lockfile`. The site's build script runs `cf build`, which calls Astro and validates the site's `.cloudflare/output/v1/` directory.

| Worker | Build command | Package | Production route |
| --- | --- | --- | --- |
| [website-personal](sites/personal/cloudflare.config.ts) | `pnpm build:personal` | `@weihyo/personal` | `weihyo.dev/*` |
| [website-ropy](sites/ropy/cloudflare.config.ts) | `pnpm build:ropy` | `@weihyo/ropy` | `ropy.weihyo.dev` |

Configure these commands for each Worker, replacing `<package>` with the package above:

- Production (`main` only): `pnpm --filter <package> exec cf deploy --prebuilt --no-provision`. Use the output from the same build.
- Other branches: `pnpm --filter <package> exec cf previews deploy`. This builds again with `isPreview` enabled and omits production routes and custom domains. Never reuse a production build for a preview.

Watch the site's directory, `packages/*`, root manifests, lockfile, Node version and shared tooling. Exclude other sites. Enable branch previews and Preview URLs. Anyone with the URL can view a preview, so keep private content out and verify `X-Robots-Tag: noindex`. GitHub Actions checks the builds but never deploys.

## License

The source code and developer documentation are available under the [MIT License](LICENSE). This license does not cover site copy, articles, artwork, screenshots, logos or other brand assets. All rights to those materials are reserved by their respective owners. Third-party assets, including fonts, retain their own licenses.
