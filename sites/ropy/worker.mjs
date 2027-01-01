import { latestRelease, publicReleases } from './src/notes.mjs';
import { publishedDownloads, publishedHistory } from './src/published.mjs';

const routes = new Map([
  ['/api/releases/latest', [latestRelease, publishedDownloads]],
  ['/api/releases', [publicReleases, publishedHistory]],
]);

async function refresh([api, published]) {
  let data;
  let source = 'api';
  try {
    data = await api();
  } catch (error) {
    if (error.cause !== 'rate-limited') throw error;
    data = await published();
    source = 'artifacts';
  }
  return Response.json(data, {
    headers: { 'Cache-Control': 'public, max-age=600', 'X-Release-Source': source },
  });
}

// Only the edge copy gets a TTL. Browsers must not start a new 10-minute window on a hit.
function reply(response, result) {
  return new Response(response.body, {
    status: response.status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Release-Cache': result,
      'X-Release-Source': response.headers.get('X-Release-Source') || 'unavailable',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const loaders = routes.get(url.pathname);
    if (!loaders) return env.ASSETS.fetch(request);
    if (request.method !== 'GET') {
      return new Response(null, { status: 405, headers: { Allow: 'GET' } });
    }

    // Separate preview and production hosts. Neither query strings nor cookies vary the feed.
    const key = new Request(url.origin + url.pathname);
    const cache = caches.default;
    const cached = await cache.match(key).catch(() => undefined);
    if (cached) return reply(cached, 'HIT');

    let fresh;
    try {
      fresh = await refresh(loaders);
    } catch (error) {
      // Never cache an upstream failure. Both pages already have a bundled snapshot.
      console.warn('Release refresh failed', url.pathname, error.message);
      return reply(Response.json({ error: 'unavailable' }, { status: 502 }), 'BYPASS');
    }
    ctx.waitUntil(
      cache.put(key, fresh.clone()).catch(() => console.warn('Release cache write failed')),
    );
    return reply(fresh, 'MISS');
  },
};
