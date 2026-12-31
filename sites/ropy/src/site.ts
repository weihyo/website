export const $ = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
export const all = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector));
const root = document.documentElement;
export const tr = (en: string, zh: string) => (root.lang === 'zh-CN' ? zh : en);
const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};
export const pressed = (node: HTMLElement) => node.getAttribute('aria-pressed') === 'true';
const menu = $('#menu');
function menuOpen(open: boolean) {
  menu.setAttribute('aria-expanded', String(open));
  $('#nav').classList.toggle('open', open);
}
menu.onclick = () => menuOpen(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', (e) => {
  if (!(e.target as HTMLElement).closest('#menu')) menuOpen(false);
});
$('#theme').onclick = () => save('theme', root.classList.toggle('dark') ? 'dark' : 'light');

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') menuOpen(false);
});
export function localized(refresh: () => void) {
  function translate() {
    for (const node of all('[data-en]')) node.textContent = tr(node.dataset.en!, node.dataset.zh!);
    for (const node of all('[data-tip]')) {
      node.title = tr(node.dataset.tip!, node.dataset.tipZh!);
      node.setAttribute('aria-label', node.title);
    }
    document.title =
      document.body.dataset.page === 'changelog'
        ? tr('Changelog — Ropy', '更新日志 — Ropy')
        : tr('Ropy — Copy anything. Find it again.', 'Ropy — 复制过的，随时找回。');
    $('#language').lang = tr('zh-CN', 'en');
    $('#language').setAttribute('aria-label', tr('切换到中文', 'Switch to English'));
    $('#theme').setAttribute('aria-label', tr('Toggle color scheme', '切换明暗主题'));
    $('#menu').setAttribute('aria-label', tr('Menu', '菜单'));
    for (const btn of all('[data-command]'))
      btn.setAttribute('aria-label', tr('Copy command', '复制命令'));
    refresh();
  }
  $('#language').onclick = () => {
    root.lang = tr('zh-CN', 'en');
    save('lang', root.lang);
    translate();
  };
  translate();
}

export function setVersion(tag: string) {
  for (const link of document.querySelectorAll<HTMLAnchorElement>('.release')) {
    link.textContent = tag;
    link.href = '/changelog#' + tag;
  }
}
