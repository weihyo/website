// Public release artifacts remain available when GitHub's anonymous REST quota is exhausted.
import snapshot from './data/releases.json' with { type: 'json' };
import { isDownloadList, isEntry } from './notes.mjs';

const releases = 'https://github.com/weihyo/ropy/releases';
async function read(url, signal) {
  const response = await fetch(url, { headers: { 'User-Agent': 'website-ropy' }, signal });
  if (!response.ok) throw Error('Release artifact returned ' + response.status);
  return response;
}

export async function publishedDownloads() {
  const signal = AbortSignal.timeout(5500);
  const manifest = await read('https://weihyo.github.io/ropy/updates/latest.json', signal);
  const { tag_name, draft, prerelease } = await manifest.json();
  if (
    draft !== false ||
    prerelease !== false ||
    typeof tag_name !== 'string' ||
    !/^v?\d+\.\d+\.\d+$/.test(tag_name)
  )
    throw Error('Invalid stable manifest');

  // The updater manifest omits DMGs. The same tag's size report lists every package.
  const report = await read(releases + '/download/' + tag_name + '/bench-sizes.json', signal);
  const { version, artifacts } = await report.json();
  if (version !== tag_name.replace(/^v/, '')) throw Error('Mismatched package report');
  const assets = artifacts.map(({ name, package_bytes }) => ({ name, size: package_bytes }));
  if (!isDownloadList({ tag_name, assets })) throw Error('Invalid package report');
  return { tag_name, assets };
}

export async function publishedHistory() {
  const signal = AbortSignal.timeout(10000);
  const feed = await (await read(releases + '.atom', signal)).text();
  // Read only published tags and dates. Never render the feed's HTML or follow its URLs.
  const recent = [];
  for (const [, entry] of feed.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const tag = entry.match(
      /href="https:\/\/github\.com\/weihyo\/ropy\/releases\/tag\/([^"]+)"/,
    )?.[1];
    const published = entry.match(/<updated>([^<]+)<\/updated>/)?.[1];
    const item = { tag, published, preview: tag?.includes('-'), body: '' };
    if (isEntry(item)) recent.push(item);
  }
  if (!recent.length) throw Error('No published release tags');
  const url = 'https://raw.githubusercontent.com/weihyo/ropy/' + recent[0].tag + '/CHANGELOG.md';
  const markdown = await (await read(url, signal)).text();
  const sections = new Map();
  for (const section of markdown.split(/^## /m)) {
    const version = section.match(/^\[([^\]]+)\]/)?.[1];
    if (version) sections.set(version, section.slice(section.indexOf('\n') + 1).trim());
  }
  const history = new Map(snapshot.map((entry) => [entry.tag, entry]));
  for (const entry of recent) {
    const body = sections.get(entry.tag.replace(/^v/, ''));
    if (!body) throw Error('Missing release notes for ' + entry.tag);
    history.set(entry.tag, { ...entry, body });
  }
  return [...history.values()].sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
}
