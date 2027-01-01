# Website

This workspace contains the personal site and product websites, not the products themselves. Use English for developer documentation. Preserve bilingual copy and each site's visual identity.

## Changes

Read [contribute](.agents/skills/contribute/SKILL.md) before preparing a change. Keep the vendored skill and its lock unchanged except for verified upgrades or rollbacks. Follow [CONTRIBUTING.md](CONTRIBUTING.md) for checks and merge requirements. The sites have no release changelog; Ropy's release history comes from the app.

## Boundaries

- Use the [workspace commands](README.md#local-development) from the root. Share source through `packages/`, not cross-site imports. Keep one pnpm lockfile.
- Keep private drafts, credentials and production data out of source and previews. Do not deploy or change Cloudflare or GitHub settings without explicit authorization.
- For shared UI changes check both sites, including persisted language and theme, accessible labels and the no-JavaScript fallback. Verify Worker routes against the Cloudflare adapter's local preview after building. Keep production routes out of preview configurations.
