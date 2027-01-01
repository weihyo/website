import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker.mjs';

const stable = {
  tag_name: 'v1.2.3',
  prerelease: false,
  draft: false,
  assets: [{ name: 'ropy.zip', size: 123, browser_download_url: 'https://example.com/' }],
  published_at: '2026-12-30T04:00:00Z',
  body: 'Fixed search',
};

function setup(t, upstream) {
  t.mock.method(console, 'warn', () => {});
  const fetch = t.mock.method(globalThis, 'fetch', upstream);
  const entries = new Map();
  const cache = {
    async match(key) {
      return entries.get(key.url)?.clone();
    },
    async put(key, response) {
      entries.set(key.url, response);
    },
  };
  globalThis.caches = { default: cache };
  t.after(() => delete globalThis.caches);
  const env = { ASSETS: { fetch: () => new Response('static') } };
  async function request(path, method = 'GET') {
    const req = new Request(new URL(path, 'https://ropy.weihyo.dev'), { method });
    const pending = [];
    const response = await worker.fetch(req, env, { waitUntil: (p) => pending.push(p) });
    await Promise.all(pending);
    return response;
  }
  return { request, fetch, entries, cache };
}

await test('caches each feed for 600 seconds at the edge, scoped to the host', async (t) => {
  const preview = { ...stable, tag_name: 'v1.3.0-alpha', prerelease: true };
  const { request, fetch, entries } = setup(t, (url) =>
    Response.json(url.endsWith('/latest') ? stable : [preview, stable]),
  );
  const first = await request('/api/releases/latest?x=1');
  assert.equal(first.headers.get('X-Release-Cache'), 'MISS');
  assert.equal(first.headers.get('Cache-Control'), 'no-store');
  assert.deepEqual(await first.json(), {
    tag_name: stable.tag_name,
    assets: [{ name: 'ropy.zip', size: 123 }],
  });
  const feed = await request('/api/releases');
  assert.deepEqual(
    (await feed.json()).map((r) => r.tag),
    [preview.tag_name, stable.tag_name],
  );
  assert.equal(entries.size, 2);
  for (const [url, response] of entries) {
    assert.equal(response.headers.get('Cache-Control'), 'public, max-age=600');
    const repeat = await request(url + '?x=2');
    assert.equal(repeat.headers.get('X-Release-Cache'), 'HIT');
    assert.equal(repeat.headers.get('Cache-Control'), 'no-store');
    assert.deepEqual(await repeat.json(), await response.clone().json());
  }
  assert.equal(fetch.mock.callCount(), 2);
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, 'https://api.github.com/repos/weihyo/ropy/releases/latest');
  assert.equal(options.redirect, 'manual');
  assert.equal(options.headers['User-Agent'], 'website-ropy');
  const other = await request('https://preview.example.com/api/releases');
  assert.equal(other.headers.get('X-Release-Cache'), 'MISS');
  entries.clear(); // Cache API returns no match for expired or evicted entries.
  fetch.mock.mockImplementation(() => Response.json({ ...stable, tag_name: 'v1.2.4' }));
  assert.equal((await (await request('/api/releases/latest')).json()).tag_name, 'v1.2.4');
});

await test('never caches errors, empty feeds, incomplete pagination or invalid stable releases', async (t) => {
  const { request, entries, fetch } = setup(
    t,
    () => new Response(null, { status: 403, headers: { 'X-RateLimit-Remaining': '0' } }),
  );
  for (const path of ['/api/releases', '/api/releases/latest']) {
    const error = await request(path);
    assert.equal(error.status, 502);
    assert.equal(error.headers.get('Cache-Control'), 'no-store');
    assert.equal(error.headers.get('X-Release-Cache'), 'BYPASS');
  }
  for (const bad of [
    { prerelease: true },
    { draft: true },
    { tag_name: 'v2.0.0-beta' },
    { assets: [null] },
  ]) {
    fetch.mock.mockImplementation(() => Response.json({ ...stable, ...bad }));
    assert.equal((await request('/api/releases/latest')).status, 502);
  }
  fetch.mock.mockImplementation(() => Response.json([]));
  assert.equal((await request('/api/releases')).status, 502);
  fetch.mock.mockImplementation((url) =>
    url.endsWith('page=1')
      ? Response.json(Array(100).fill(stable))
      : new Response(null, { status: 503 }),
  );
  assert.equal((await request('/api/releases')).status, 502);
  assert.equal(entries.size, 0);
});

await test('on REST rate limits, caches only verified release artifacts and keeps older notes', async (t) => {
  const { request, entries, fetch } = setup(t, (url) => {
    if (url.startsWith('https://api.github.com/'))
      return new Response(null, { status: 403, headers: { 'X-RateLimit-Remaining': '0' } });
    if (url.endsWith('/updates/latest.json')) return Response.json(stable);
    if (url.endsWith('/download/v1.2.3/bench-sizes.json'))
      return Response.json({
        version: '1.2.3',
        artifacts: [{ name: 'ropy.dmg', package_bytes: 987 }],
      });
    if (url.endsWith('/releases.atom'))
      return new Response(`<feed><entry><updated>2027-01-01T00:00:00Z</updated>
        <link href="https://github.com/weihyo/ropy/releases/tag/v1.4.0-beta"/>
        <content>untrusted markup</content></entry></feed>`);
    if (url.endsWith('/v1.4.0-beta/CHANGELOG.md'))
      return new Response('## Unreleased\nFuture\n## [1.4.0-beta] - 2026-12-31\n### Fixes\n- Test');
    throw Error('Unexpected URL');
  });
  const downloads = await request('/api/releases/latest');
  assert.equal(downloads.headers.get('X-Release-Source'), 'artifacts');
  assert.deepEqual((await downloads.json()).assets, [{ name: 'ropy.dmg', size: 987 }]);
  const history = await (await request('/api/releases')).json();
  assert.equal(history[0].tag, 'v1.4.0-beta');
  assert.equal(history[0].preview, true);
  assert.equal(history[0].body, '### Fixes\n- Test');
  assert.ok(history.some((item) => item.tag === 'v0.8.1'));
  assert.equal(entries.size, 2);

  entries.clear();
  fetch.mock.mockImplementation((url) => {
    if (url.startsWith('https://api.github.com/')) return new Response(null, { status: 429 });
    return Response.json(url.endsWith('latest.json') ? stable : { version: '0.8.1' });
  });
  assert.equal((await request('/api/releases/latest')).status, 502);
  assert.equal(entries.size, 0);
});

await test('cache failures still serve live data and other paths never fetch GitHub', async (t) => {
  const { request, cache, fetch } = setup(t, () => Response.json(stable));
  assert.equal((await request('/api/releases', 'POST')).status, 405);
  assert.equal(await (await request('/changelog')).text(), 'static');
  assert.equal(await (await request('/api/releases/unknown')).text(), 'static');
  assert.equal(fetch.mock.callCount(), 0);
  cache.match = cache.put = async () => {
    throw Error('cache unavailable');
  };
  assert.equal((await (await request('/api/releases/latest')).json()).tag_name, stable.tag_name);
});
