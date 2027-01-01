# Contributing

For a focused change, open a pull request directly. Discuss changes to branding, site ownership or deployment first. Use a task branch and follow the [contribution workflow](.agents/skills/contribute/SKILL.md). Keep product code in its own repository.

## Checks

Install dependencies as described in [Local development](README.md#local-development). Run these commands from the repository root:

```sh
pnpm run check
pnpm build
pnpm check:workers
pnpm exec playwright install --only-shell chromium
pnpm check:browser
```

The first command runs Vite+ formatting, lint and type checks, each site's `astro check`, and the Ropy release and Worker tests. Use `pnpm run fmt` to format, then review the diff. `pnpm check:workers` checks the production artifacts with `cf deploy --prebuilt --dry-run` and verifies static pages and the Ropy Worker entrypoint. No Cloudflare login or deployment is needed. CI also builds in preview mode and checks that production domains and routes are absent.

Install the Chromium headless shell once per Playwright version, or use an installed Chrome with `PLAYWRIGHT_CHANNEL=chrome pnpm check:browser`. The browser tests start both built Worker previews on localhost ports 4321 and 4322. They stub remote images and simulate a release feed outage. Check real images and live release data on the branch preview.

For visible changes, check the affected pages on desktop and mobile, including both languages and themes. Include verification results and any gaps in the PR. Do not publish private content in previews.

## Git hooks

For local pre-commit checks, install hk 2.19 or newer, uv, Python 3, arbitre and ShellCheck. Run `hk install` once, then `hk check --all` to check file hygiene, workflow definitions and the site workspace. Review and stage any hook fixes yourself.

## Merging

Wait for Actions lint, Check and build sites, and the final CI gate. Use rebase merge. Site edits need no release or changelog entry. Changes to Ropy release notes belong in the product repository.
