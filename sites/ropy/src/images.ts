const base = 'https://raw.githubusercontent.com/weihyo/images/main/ropy';

export const images = {
  logo: `${base}/logo.svg`,
  social: `${base}/social.png`,
  hero: `${base}/hero.webp`,
};

export const screenshots = [
  {
    preview: images.hero,
    original: `${base}/hero.png`,
    width: 1760,
    height: 1320,
    alt: 'Ropy clipboard history in light list view and dark grid view',
    altZh: 'Ropy 浅色列表和深色网格中的剪贴板历史',
  },
  {
    preview: `${base}/search-preview.webp`,
    original: `${base}/search-preview.png`,
    width: 1740,
    height: 1240,
    alt: 'Ropy search results for review with a full text preview',
    altZh: 'Ropy 搜索 review 的结果与右侧完整文本预览',
  },
] as const;
