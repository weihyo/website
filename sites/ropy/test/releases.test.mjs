import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalize, publicReleases } from '../src/notes.mjs';
import snapshot from '../src/data/releases.json' with { type: 'json' };
import { highlights } from '../src/data/highlights.ts';

const release = {
  tag_name: '0.8.0',
  draft: false,
  prerelease: false,
  published_at: '2026-12-21T04:27:07Z',
  body: '## Release Notes\r\n\r\n### Fixes\r\n- Fix\r\n## Download ropy 0.8.0\r\n| file |',
};

await test('keeps published versions, original tags and change text only', () => {
  assert.deepEqual(
    normalize([
      release,
      { ...release, draft: true },
      { ...release, published_at: null },
      { ...release, tag_name: '../invalid' },
      { ...release, tag_name: 'v0.9.0-alpha.1', prerelease: true, body: null },
    ]),
    [
      { tag: '0.8.0', preview: false, published: release.published_at, body: '### Fixes\n- Fix' },
      { tag: 'v0.9.0-alpha.1', preview: true, published: release.published_at, body: '' },
    ],
  );
});

await test('fetches subsequent pages, deduplicates tags and sorts by publication date', async (t) => {
  const mock = t.mock.method(globalThis, 'fetch', async (url) => {
    const page = Number(new URL(url).searchParams.get('page'));
    assert.ok(page <= 2);
    return Response.json(
      page === 1
        ? Array(100).fill(release)
        : [{ ...release, tag_name: 'v0.8.1', published_at: '2026-12-23T09:37:45Z' }],
    );
  });
  assert.deepEqual(
    (await publicReleases()).map((e) => e.tag),
    ['v0.8.1', '0.8.0'],
  );
  assert.equal(mock.mock.callCount(), 2);
});

await test('rejects rate limiting and empty feeds to preserve the bundled list', async (t) => {
  const mock = t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 403 }));
  await assert.rejects(publicReleases(), /403/);
  mock.mock.mockImplementation(async () => Response.json([]));
  await assert.rejects(publicReleases(), /Empty/);
});

await test('snapshot has distinct descending entries and all summaries link to real versions', () => {
  const tags = new Set(snapshot.map((e) => e.tag));
  assert.equal(tags.size, snapshot.length);
  assert.ok(
    snapshot.every(
      (e, i) => !i || Date.parse(e.published) <= Date.parse(snapshot[i - 1].published),
    ),
  );
  for (const [tag, summary] of Object.entries(highlights)) {
    assert.ok(tags.has(tag), tag);
    assert.ok(summary.length === 2 && summary.every(Boolean));
  }
});
