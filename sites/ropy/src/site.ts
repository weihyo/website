import { bindPreferences, tr } from '@weihyo/site/preferences';

export { tr };

export const $ = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
export const all = (selector: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(selector));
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

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') menuOpen(false);
});
export function localized(refresh: () => void) {
  bindPreferences({ language: 'lang', theme: 'theme' }, () => {
    for (const node of all('[data-tip]')) {
      node.title = tr(node.dataset.tip!, node.dataset.tipZh!);
      node.setAttribute('aria-label', node.title);
    }
    document.title =
      document.body.dataset.page === 'changelog'
        ? tr('Changelog — Ropy', '更新日志 — Ropy')
        : tr('Ropy — Copy anything. Find it again.', 'Ropy — 复制过的，随时找回。');
    $('#language').setAttribute('aria-label', tr('切换到中文', 'Switch to English'));
    $('#theme').setAttribute('aria-label', tr('Toggle color scheme', '切换明暗主题'));
    $('#menu').setAttribute('aria-label', tr('Menu', '菜单'));
    for (const btn of all('[data-command]'))
      btn.setAttribute('aria-label', tr('Copy command', '复制命令'));
    refresh();
  });
}

export function setVersion(tag: string) {
  for (const link of document.querySelectorAll<HTMLAnchorElement>('.release')) {
    link.textContent = tag;
    link.href = '/changelog#' + tag;
  }
}
