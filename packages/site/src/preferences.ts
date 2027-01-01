type Language = 'zh-CN' | 'en';

const root = document.documentElement;

export const tr = (en: string, zh: string) => (root.lang === 'zh-CN' ? zh : en);

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Preferences still work for the current page when storage is blocked.
  }
}

export function bindPreferences(keys: { language: string; theme: string }, refresh: () => void) {
  const language = document.querySelector<HTMLButtonElement>('#language')!;
  const theme = document.querySelector<HTMLButtonElement>('#theme')!;
  const texts = document.querySelectorAll<HTMLElement>('[data-en][data-zh]');

  function apply(lang: Language) {
    root.lang = lang;
    for (const node of texts) node.textContent = tr(node.dataset.en!, node.dataset.zh!);
    language.lang = tr('zh-CN', 'en');
    refresh();
  }

  theme.addEventListener('click', () => {
    save(keys.theme, root.classList.toggle('dark') ? 'dark' : 'light');
  });
  language.addEventListener('click', () => {
    const next = root.lang === 'en' ? 'zh-CN' : 'en';
    save(keys.language, next);
    apply(next);
  });
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    let lang, mode;
    try {
      lang = localStorage.getItem(keys.language);
      mode = localStorage.getItem(keys.theme);
    } catch {
      return;
    }
    if (mode) root.classList.toggle('dark', mode === 'dark');
    if (lang === 'en' || lang === 'zh-CN') apply(lang);
  });
  apply(root.lang === 'zh-CN' ? 'zh-CN' : 'en');
  language.hidden = false;
  theme.hidden = false;
}
