# weihyo websites

Two independent Astro sites live in this repository. Each has its own dependency
lock, public assets and output directory. The Ropy desktop app and its release
workflow live in [weihyo/ropy](https://github.com/weihyo/ropy).

| Site | Source | Cloudflare Worker | Build directory | Build watch paths |
| --- | --- | --- | --- | --- |
| [Personal site](https://weihyo.dev/) | [sites/personal](sites/personal/) | `weihyo-astro` | `/` | Include `*`, exclude `sites/ropy/*` |
| [Ropy demo](https://ropy-website.studentweis.workers.dev/) | [sites/ropy](sites/ropy/) | `ropy-website` | `/sites/ropy` | Include only `sites/ropy/*` |

## Local development

Use Node.js 24. From either site directory, run `npm ci`, then `npm run dev`.
Use `npm run build` and `npm run preview` there to check the generated site.

To build from the repository root, use `npm ci` for the deployment tooling and
run one of the following commands. Each installs the selected site's
locked dependencies before building it.

| Command | Output |
| --- | --- |
| `npm run build` | `sites/personal/dist` |
| `npm run build:ropy` | `sites/ropy/dist` |

After the first build, the root shortcuts `npm run dev` and `npm run dev:ropy`
start the personal and Ropy development servers respectively.

## Cloudflare Workers Builds

Both Workers use `weihyo/website`. Configure the watch paths above separately
for production and previews, relative to the repository root. Both use
`npm run build` in their respective build directories. Non-production branches
run `npx wrangler preview`. Only pushes to `main` use `npx wrangler deploy`.
Review both preview links for changes that affect both sites. In each
Worker, enable **Preview branch builds** in Settings and **Preview URL**
under Domains. A successful build can still return a 404 if the latter is off.
Preview URLs are publicly accessible. Check for `X-Robots-Tag: noindex` on
both sites and keep private content out of the build.

The root package and Wrangler config keep the existing personal deployment
working across the directory move. Root-level changes can trigger the personal
build. Its assets are restricted to `sites/personal/dist` and its route stays
`weihyo.dev/*`. Ropy builds directly inside `sites/ropy` with its own Wrangler
config and stays on workers.dev without any custom routes or domains.
