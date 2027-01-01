import { screenshots } from './images';
import { platforms, packageURL, type Platform, type Release } from './release';
import { isDownloadList } from './notes.mjs';
import { $, all, tr, pressed, localized, setVersion } from './site';
const ua = navigator.userAgent;
const mobile =
  /iPhone|iPad|Android|Mobile/i.test(ua) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const platform: Platform | null = mobile
  ? null
  : /Windows/.test(ua)
    ? 'win'
    : /Macintosh/.test(ua)
      ? 'mac'
      : /Linux/.test(ua)
        ? 'linux'
        : null;
function selectPlatform(os: string) {
  for (const button of all('[data-os]'))
    button.setAttribute('aria-pressed', String(button.dataset.os === os));
  for (const panel of all('[data-panel]')) panel.hidden = panel.dataset.panel !== os;
}
for (const button of all('[data-os]')) button.onclick = () => selectPlatform(button.dataset.os!);
selectPlatform(platform || 'mac');
$('.os-select').hidden = false;

// Restrict download links to known binary names on the official release page.
async function updateRelease() {
  const response = await fetch('/api/releases/latest', {
    signal: AbortSignal.timeout(7000),
  });
  if (!response.ok) return;
  const release: Release = await response.json();
  if (!isDownloadList(release)) return;
  const { tag_name, assets } = release;
  setVersion(tag_name);
  for (const panel of all('.panel')) {
    let available = 0;
    for (const link of panel.querySelectorAll<HTMLAnchorElement>('[data-file]')) {
      const asset = assets.find((a) => a.name === link.dataset.file);
      link.hidden = !asset;
      if (!asset) continue;
      available++;
      link.href = packageURL(tag_name, link.dataset.file!);
      link.querySelector('span')!.textContent = (asset.size / 1e6).toFixed(1) + ' MB';
    }
    panel.querySelector<HTMLElement>('.release-fallback')!.hidden = available > 0;
  }
}
updateRelease().catch(() => {}); // Retain the verified snapshot when offline or rate-limited.

let toastTimer: ReturnType<typeof setTimeout>;
function notify(message: string) {
  const toast = $('.toast');
  clearTimeout(toastTimer);
  toast.hidden = false;
  toast.textContent = message;
  toastTimer = setTimeout(() => (toast.hidden = true), 2000);
}
for (const button of all('[data-command]')) {
  button.hidden = false;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.command!);
      notify(tr('Command copied', '已复制安装命令'));
    } catch {
      notify(tr('Select the command to copy it manually.', '请选择安装命令，手动复制。'));
    }
  };
}
const viewer = $<HTMLDialogElement>('#viewer');
const frame = $<HTMLAnchorElement>('.frame');
const preview = $<HTMLImageElement>('.frame img');
const large = $<HTMLImageElement>('#large-shot');
const shotButtons = all('[data-shot]');
const scrollPane = $('.shot-scroll');
const zoomButton = $('#zoom');
function zoom(enabled: boolean, x = 0.5, y = 0.5) {
  viewer.classList.toggle('zoomed', enabled);
  zoomButton.setAttribute('aria-pressed', String(enabled));
  scrollPane.scrollTo(
    enabled ? x * scrollPane.scrollWidth - scrollPane.clientWidth / 2 : 0,
    enabled ? y * scrollPane.scrollHeight - scrollPane.clientHeight / 2 : 0,
  );
}
zoomButton.onclick = () => zoom(!pressed(zoomButton));
$('#large-shot').onclick = (e) => {
  const rect = $('#large-shot').getBoundingClientRect();
  zoom(
    !pressed(zoomButton),
    (e.clientX - rect.left) / rect.width,
    (e.clientY - rect.top) / rect.height,
  );
};
viewer.onclose = () => zoom(false);
let selectedShot = 0;
function showShot(index: number) {
  zoom(false);
  selectedShot = (index + screenshots.length) % screenshots.length;
  const shot = screenshots[selectedShot];
  preview.width = shot.width;
  preview.height = shot.height;
  if (preview.src !== shot.preview) preview.src = shot.preview;
  preview.alt = tr(shot.alt, shot.altZh);
  frame.href = shot.original;
  shotButtons.forEach((button, i) =>
    button.setAttribute('aria-pressed', String(i === selectedShot)),
  );
  $('#shot-name').textContent = shotButtons[selectedShot].textContent;
  $<HTMLAnchorElement>('#original').href = shot.original;
  large.alt = preview.alt;
  if (viewer.open) large.src = shot.original;
}
shotButtons.forEach((button, i) => (button.onclick = () => showShot(i)));
$('.gallery-controls').hidden = false;
function openViewer() {
  large.src = frame.href;
  viewer.showModal();
}
frame.setAttribute('aria-haspopup', 'dialog');
frame.onclick = (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openViewer();
};
$('#expand').onclick = openViewer;
$('#dismiss').onclick = () => viewer.close();
$('#previous').onclick = () => showShot(selectedShot - 1);
$('#next').onclick = () => showShot(selectedShot + 1);
viewer.onclick = (e) => {
  if (e.target === viewer) viewer.close();
};

document.addEventListener('keydown', (e) => {
  if (e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
  if (viewer.open) {
    if (e.key === 'ArrowLeft') showShot(selectedShot - 1);
    if (e.key === 'ArrowRight') showShot(selectedShot + 1);
    return;
  }
});
const smallScreen = matchMedia('(max-width: 540px)');
function updateCTA() {
  $('#cta').textContent =
    platform && !smallScreen.matches
      ? tr('Download for ' + platforms[platform].name, '下载 ' + platforms[platform].name + ' 版')
      : tr('Download Ropy', '下载 Ropy');
}
smallScreen.addEventListener('change', updateCTA);
localized(() => {
  showShot(selectedShot);
  updateCTA();
});
