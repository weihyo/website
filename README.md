# weihyo.dev

Astro static blog preview. Use Node 24 and npm ci, then npm run dev.
Add Markdown or MDX files under src/content/blog with title, date and tags.
Run npm run build && npm run preview to test Pagefind search, RSS and the sitemap.
Publish dist as static assets. Set SITE_URL at build time for a different host.
Remove the noindex meta tag from Base.astro before public indexing.
