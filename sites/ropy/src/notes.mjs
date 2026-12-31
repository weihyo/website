// Public GitHub Releases only. Preserve the original tags, including older tags without "v".
export function normalize(releases) {
  if (!Array.isArray(releases)) throw Error('Invalid release feed');
  const entries = [];
  for (const r of releases) {
    if (
      r?.draft !== false ||
      typeof r.prerelease !== 'boolean' ||
      !/^v?\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(r.tag_name) ||
      !r.published_at ||
      !Number.isFinite(Date.parse(r.published_at))
    )
      continue;
    const notes = typeof r.body === 'string' ? r.body : '';
    entries.push({
      tag: r.tag_name,
      published: r.published_at,
      preview: r.prerelease,
      // Legacy releases end with a repeated download matrix. Keep binaries on GitHub.
      body: notes
        .replace(/\r/g, '')
        .replace(/^## Release Notes\s*/i, '')
        .split(/^## Download ropy\b/im)[0]
        .trim(),
    });
  }
  return entries;
}

export async function publicReleases() {
  const entries = new Map();
  for (let page = 1; ; page++) {
    const response = await fetch(
      'https://api.github.com/repos/weihyo/ropy/releases?per_page=100&page=' + page,
      {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(12000),
      },
    );
    if (!response.ok) throw Error('GitHub Releases returned ' + response.status);
    const data = await response.json();
    for (const item of normalize(data)) entries.set(item.tag, item);
    if (data.length < 100) break;
  }
  if (!entries.size) throw Error('Empty release feed');
  return Array.from(entries.values()).sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
}
