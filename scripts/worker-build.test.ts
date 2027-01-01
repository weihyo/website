import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';

// A successful cf dry run alone also accepts a static site with a missing API.
const preview = process.env.CLOUDFLARE_PREVIEW_BUILD === 'true';

async function output(site: string) {
  const root = join('sites', site, '.cloudflare/output/v1');
  const context = JSON.parse(await readFile(join(root, 'config.json'), 'utf8'));
  assert.equal(context.buildContext.isPreview, preview, `Wrong build mode for ${site}`);

  const dir = join(root, 'workers/default');
  const worker = JSON.parse(await readFile(join(dir, 'worker.config.json'), 'utf8'));
  assert.equal(worker.name, `website-${site}`, 'Build targets the wrong Worker');
  const assets = join(dir, 'assets');
  assert.match(await readFile(join(assets, '_headers'), 'utf8'), /X-Robots-Tag: noindex/);
  if (preview) {
    assert.equal(worker.domains?.length ?? 0, 0);
    assert.equal(worker.triggers?.length ?? 0, 0);
  }
  return { dir, worker, assets };
}

await test('the personal site publishes static pages without a server bundle', async () => {
  const { worker, assets } = await output('personal');
  assert.equal(worker.manifest, undefined);
  for (const file of [
    'index.html',
    'projects/index.html',
    'about/index.html',
    'sitemap-index.xml',
  ]) {
    assert.ok((await stat(join(assets, file))).size > 0, file);
  }
});

await test('Ropy ships the release Worker alongside both prerendered pages', async () => {
  const { dir, worker, assets } = await output('ropy');
  assert.equal(worker.env.ASSETS.type, 'assets');
  assert.ok(worker.manifest?.mainModule, 'Missing Worker entrypoint for /api/releases');
  assert.ok((await stat(join(dir, 'bundle', worker.manifest.mainModule))).size > 0);
  for (const file of ['index.html', 'changelog.html']) {
    assert.ok((await stat(join(assets, file))).size > 0, file);
  }
});
