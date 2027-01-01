import snapshot from './data/releases.json';
import { highlights } from './data/highlights';
import { isEntry } from './notes.mjs';
import { repository } from './release';
import { $, all, tr, localized, setVersion } from './site';

type Entry = (typeof snapshot)[number];
const list = $('#entries');
const template = $<HTMLTemplateElement>('#entry');
const search = $<HTMLInputElement>('#find');
const more = $('#more');
const channels = all('[data-channel]');
const batch = 8;
const expanded = new Set<string>();
let entries = snapshot,
  selected = 'all',
  limit = batch;
let offline = false;

// Render the subset used in Ropy's notes without accepting HTML or arbitrary URLs.
function inline(node: HTMLElement, line: string) {
  const tokens =
    /\x60([^\x60]+)\x60|\*\*([^*]+)\*\*|\[(#\d+)\]\(https:\/\/github\.com\/(?:StudentWeis|weihyo)\/ropy\/(pull|issues)\/(\d+)\)/gi;
  let start = 0;
  for (const m of line.matchAll(tokens)) {
    node.append(line.slice(start, m.index));
    const part = document.createElement(m[1] ? 'code' : m[2] ? 'strong' : 'a');
    part.textContent = m[1] || m[2] || m[3];
    if (part instanceof HTMLAnchorElement) part.href = repository + '/' + m[4] + '/' + m[5];
    node.append(part);
    start = m.index! + m[0].length;
  }
  node.append(line.slice(start));
}
function fillNotes(box: HTMLElement, body: string) {
  let ul: HTMLUListElement | undefined;
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (/^[-*] /.test(line)) {
      if (!ul) {
        ul = document.createElement('ul');
        box.append(ul);
      }
      const item = document.createElement('li');
      inline(item, line.slice(2));
      ul.append(item);
    } else {
      ul = undefined;
      const block = document.createElement(/^#{1,6} /.test(line) ? 'h3' : 'p');
      inline(block, line.replace(/^#{1,6} /, ''));
      box.append(block);
    }
  }
}
function row(entry: Entry, stable: string | undefined) {
  const { tag, preview, published, body } = entry;
  const item = template.content.firstElementChild!.cloneNode(true) as HTMLElement;
  item.id = tag;
  item.classList.toggle('preview', preview);
  const date = item.querySelector('time')!;
  date.dateTime = published;
  date.textContent = new Date(published).toLocaleDateString(tr('en-US', 'zh-CN'), {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const version = item.querySelector<HTMLAnchorElement>('.tag')!;
  version.textContent = tag;
  version.href = '#' + tag;
  item.querySelector('.channel')!.textContent = preview
    ? tr('Prerelease', '预发布版')
    : tag === stable
      ? tr('Latest stable', '最新稳定版')
      : tr('Stable', '稳定版');
  const source = item.querySelector<HTMLAnchorElement>('.external')!;
  source.href = repository + '/releases/tag/' + tag;
  source.title = tr('View ' + tag + ' on GitHub', '在 GitHub 查看 ' + tag);
  source.setAttribute('aria-label', source.title);
  const summary = highlights[tag];
  const highlight = item.querySelector<HTMLElement>('.highlight')!;
  if (summary) highlight.textContent = tr(...summary);
  else highlight.hidden = true;
  const details = item.querySelector('details')!;
  details.hidden = !body;
  const label = details.querySelector('summary span')!;
  function updateDisclosure() {
    label.textContent = details.open
      ? tr('Hide notes', '收起原文')
      : tr('Release notes', '查看发布原文');
    if (details.open) {
      const box = details.querySelector<HTMLElement>('.notes')!;
      if (!box.childElementCount) fillNotes(box, body);
    }
  }
  details.open = expanded.has(tag) || (!summary && !!body);
  updateDisclosure();
  details.ontoggle = () => {
    if (!details.isConnected) return;
    if (details.open) expanded.add(tag);
    else expanded.delete(tag);
    updateDisclosure();
  };
  return item;
}

function render() {
  const stable = entries.find((e) => !e.preview)?.tag;
  if (stable) setVersion(stable);
  const term = search.value.trim().toLowerCase();
  const matches = term
    ? entries.filter((e) =>
        [e.tag, e.body, ...(highlights[e.tag] || [])].some((v) => v.toLowerCase().includes(term)),
      )
    : entries;
  const inChannel = (e: Entry, name: string) =>
    name === 'all' || (name === 'preview') === e.preview;
  for (const button of channels) {
    const name = button.dataset.channel!;
    button.setAttribute('aria-pressed', String(selected === name));
    button.querySelector('.total')!.textContent = String(
      matches.filter((e) => inChannel(e, name)).length,
    );
  }
  const filtered = matches.filter((e) => inChannel(e, selected));
  list.replaceChildren(...filtered.slice(0, limit).map((e) => row(e, stable)));
  more.hidden = filtered.length <= limit;
  $('.nothing').hidden = filtered.length > 0;
  const placeholder = tr('Version or keyword', '搜索版本或关键词');
  search.placeholder = placeholder;
  search.setAttribute('aria-label', placeholder);
  const date = entries[0].published.slice(0, 10);
  $('.sync').textContent = offline
    ? tr(
        'Showing saved releases through ' + date + '. Live updates are unavailable.',
        '暂时无法获取最新版本，当前显示截至 ' + date + ' 的发布记录。',
      )
    : '';
}

function refilter() {
  limit = batch;
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  render();
}
search.oninput = refilter;
for (const button of channels)
  button.onclick = () => {
    selected = button.dataset.channel!;
    refilter();
  };
$('#reset').onclick = () => {
  search.value = '';
  selected = 'all';
  refilter();
  search.focus();
};
more.onclick = () => {
  const firstNew = limit;
  limit += batch;
  render();
  list.children[firstNew]?.querySelector<HTMLAnchorElement>('.tag')?.focus({ preventScroll: true });
};
function reveal() {
  const tag = location.hash.slice(1);
  const i = entries.findIndex((e) => e.tag === tag);
  if (i < 0) return;
  selected = 'all';
  search.value = '';
  limit = Math.max(limit, i + 1);
  expanded.add(tag);
  render();
  document.getElementById(tag)?.scrollIntoView({ block: 'start', behavior: 'instant' });
}
window.addEventListener('hashchange', reveal);
document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest('a');
  if (link?.hash && link.pathname === location.pathname && link.hash === location.hash) {
    e.preventDefault();
    reveal();
  }
});
$('#filters').hidden = false;
localized(render);
reveal();
// Keep the bundled list visible until a complete feed is available.
async function refreshReleases() {
  const response = await fetch('/api/releases', { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw Error('Release feed unavailable');
  const live: Entry[] = await response.json();
  if (!Array.isArray(live) || !live.length || !live.every(isEntry))
    throw Error('Invalid release feed');
  if (JSON.stringify(live) === JSON.stringify(entries)) return;
  const oldTarget = entries.some((e) => e.tag === location.hash.slice(1));
  entries = live;
  render();
  if (!oldTarget) reveal();
}
refreshReleases().catch(() => {
  offline = true;
  render();
});
