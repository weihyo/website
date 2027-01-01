// Stage a single level of assets for the dashboard's multiple-file picker.
// Copy only static assets, never the Worker bundle or deployment metadata.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';

const out = process.argv[2] || 'preview';
await mkdir(out); // Require an unused directory to avoid publishing stale assets.
const assets = await readdir('.cloudflare/output/v1/workers/default/assets', {
  recursive: true,
  withFileTypes: true,
});
const names = new Set();
for (const entry of assets) {
  if (!entry.isFile()) continue;
  const name = basename(entry.name);
  if (names.has(name)) throw Error('Conflicting asset ' + name);
  names.add(name);
  const file = join(entry.parentPath, name);
  const data = ['.html', '.css', '.js'].includes(extname(name))
    ? (await readFile(file, 'utf8')).replaceAll('/_astro/', '/')
    : await readFile(file);
  await writeFile(join(out, name), data);
}
