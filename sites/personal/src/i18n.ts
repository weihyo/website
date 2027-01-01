export type Translation = readonly [zh: string, en: string];

export const copy = {
  nav: ['主导航', 'Main navigation'],
  home: ['weihyo 首页', 'weihyo home'],
  projects: ['项目', 'Projects'],
  about: ['关于', 'About'],
  notFound: ['找不到这个页面', 'Page not found'],
  missingPage: [
    '这个链接可能已经失效，或者地址写错了。',
    'The link may be out of date, or the address may be incorrect.',
  ],
  backHome: ['返回首页', 'Back home'],
  theme: ['切换网页明暗模式', 'Toggle light and dark mode'],
  top: ['回顶部', 'Back to top'],
  switchLanguage: ['Switch to English', '切换到中文'],
  language: ['EN', '中文'],
  lake: {
    description: [
      '远山和松林倒映在湖中，小木屋旁的栈桥伸向湖面。',
      'Mountains and pines reflect in the lake. A wooden pier stretches out from a lakeside cabin.',
    ],
    auto: ['自动', 'Auto'],
    choose: ['选择湖景', 'Choose a lake scene'],
    phases: [
      ['跟随本地时间', 'Local time'],
      ['清晨', 'Dawn'],
      ['正午', 'Noon'],
      ['黄昏', 'Sunset'],
      ['深夜', 'Night'],
    ],
    pause: ['暂停动画', 'Pause animation'],
    play: ['播放动画', 'Play animation'],
  },
  intro: ['喜欢用 Rust 做自己每天都会用的小工具。', 'I build everyday tools with Rust.'],
  beforeRopy: ['最近在打磨 ', 'Lately I’ve been working on '],
  afterRopy: ['，一个跨平台的剪贴板管理器。', ', a cross-platform clipboard manager.'],
  openSource: ['开源项目', 'Open source'],
  seeProjects: ['查看项目', 'View projects'],
  projectIntro: [
    '从剪贴板到编辑器，这些工具都来自日常写代码时的小麻烦。',
    'I built these tools to fix small annoyances in my daily coding routine.',
  ],
  ropy: ['让复制过的文字和图片随时找得到。', 'Find text and images you copied earlier.'],
  mdref: [
    '在命令行里查找 Markdown 链接和引用。',
    'Find Markdown links and references in the terminal.',
  ],
  mdlive: ['在 Neovim 里边写边预览 Markdown。', 'Preview Markdown as you type in Neovim.'],
  meruni: ['在终端里用字符绘制 Mermaid 图表。', 'Render Mermaid diagrams as text in the terminal.'],
  clipkit: ['读写系统剪贴板，监听内容变化。', 'Read, write, and watch the system clipboard.'],
  motto: ['永远保持好奇。', 'Stay curious.'],
  bioBeforeRopy: [
    '我喜欢做自己每天都会用的小工具，从管理剪贴板的 ',
    'I like building tools I reach for every day. ',
  ],
  bioAfterRopy: [
    '，到检查 Markdown 引用的 mdref。',
    ' keeps track of my clipboard history, and mdref helps me check references in Markdown.',
  ],
} as const;

export function label([zh, en]: Translation) {
  return { 'aria-label': zh, 'data-label-en': en };
}
