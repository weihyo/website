// Public GitHub Releases only. Preserve the original tags, including older tags without "v".
export function isEntry(entry) {
  return (
    typeof entry?.tag === 'string' &&
    /^v?\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(entry.tag) &&
    typeof entry.preview === 'boolean' &&
    typeof entry.published === 'string' &&
    Number.isFinite(Date.parse(entry.published)) &&
    typeof entry.body === 'string'
  );
}

export function normalize(releases) {
  if (!Array.isArray(releases)) throw Error('Invalid release feed');
  const entries = [];
  for (const r of releases) {
    if (r?.draft !== false) continue;
    const notes = typeof r.body === 'string' ? r.body : '';
    const entry = {
      tag: r.tag_name,
      published: r.published_at,
      preview: r.prerelease,
      // Legacy releases end with a repeated download matrix. Keep binaries on GitHub.
      body: notes
        .replace(/\r/g, '')
        .replace(/^## Release Notes\s*/i, '')
        .split(/^## Download ropy\b/im)[0]
        .trim(),
    };
    if (isEntry(entry)) entries.push(entry);
  }
  return entries;
}

async function github(suffix, signal) {
  const response = await fetch('https://api.github.com/repos/weihyo/ropy/releases' + suffix, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'website-ropy' },
    redirect: 'manual',
    signal,
  });
  if (!response.ok) {
    if (response.status === 429 || response.headers.get('X-RateLimit-Remaining') === '0')
      throw Error('GitHub API rate limit', { cause: 'rate-limited' });
    throw Error('GitHub Releases returned ' + response.status);
  }
  return response.json();
}

export function isDownloadList(release) {
  return (
    typeof release?.tag_name === 'string' &&
    /^v?\d+\.\d+\.\d+$/.test(release.tag_name) &&
    Array.isArray(release.assets) &&
    release.assets.length > 0 &&
    release.assets.every(
      (a) => typeof a?.name === 'string' && Number.isSafeInteger(a.size) && a.size >= 0,
    )
  );
}

export async function latestRelease() {
  const release = await github('/latest', AbortSignal.timeout(5000));
  if (!isDownloadList(release) || release.draft !== false || release.prerelease !== false)
    throw Error('Invalid stable release');
  const { tag_name, assets } = release;
  return { tag_name, assets: assets.map(({ name, size }) => ({ name, size })) };
}

export async function publicReleases() {
  const entries = new Map();
  const signal = AbortSignal.timeout(12000);
  for (let page = 1; ; page++) {
    const data = await github('?per_page=100&page=' + page, signal);
    for (const item of normalize(data)) entries.set(item.tag, item);
    if (data.length < 100) break;
  }
  if (!entries.size) throw Error('Empty release feed');
  return Array.from(entries.values()).sort(
    (a, b) => Date.parse(b.published) - Date.parse(a.published),
  );
}
