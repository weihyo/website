// Short editorial summaries of the corresponding public release notes.
// The unabridged change list can be opened directly under each summary.
export const highlights: Record<string, [string, string]> = {
  'v0.9.0-alpha.1': [
    'Adds editing shortcuts and fixes keyboard focus in Settings. Prebuilt macOS packages now require Apple Silicon. Linux builds require glibc 2.39 or newer.',
    '新增文本编辑快捷键，修复设置页的键盘焦点问题。macOS 预编译包仅支持 Apple Silicon，Intel Mac 停止自动更新。Linux 预编译包需要 glibc 2.39 或更高版本。',
  ],
  'v0.9.0-alpha': [
    'Choose which clipboard formats to save, or pause capture entirely. Ropy pauses capture when settings cannot be loaded and protects readable history during cleanup.',
    '可以只保存纯文本、指定要保存的格式，或暂停记录。配置读取失败时自动暂停，清理历史时会保护仍可读取的记录。',
  ],
  'v0.8.1': [
    'Reopening history clears the favorites filter. Windows and Linux gain editing shortcuts, and pinning a clip no longer shifts the list or grid.',
    '重新打开历史窗口时重置收藏筛选。Windows 和 Linux 新增复制、粘贴和剪切快捷键，置顶或收藏时列表和网格不再跳动。',
  ],
  '0.8.0': [
    'Scroll and search your entire saved history. This release also refreshes the icons and adds prerelease channels for Homebrew and Arch Linux.',
    '可以滚动浏览、搜索全部已保存的记录。更新应用和托盘图标，新增 Homebrew 与 Arch Linux 预发布渠道。',
  ],
  '0.8.0-rc.2': [
    'Reopen history faster and keep a pinned window’s size and position. Homebrew now has a prerelease channel.',
    '再次打开历史窗口更快，置顶窗口保留大小和位置。Homebrew 新增预发布渠道。',
  ],
  '0.8.0-rc.1': [
    'Refreshes icons and window opacity, and restores global shortcuts after a restart on Hyprland 0.57.',
    '统一图标和窗口透明度表现，修复 Hyprland 0.57 重启后全局快捷键失效的问题。',
  ],
  '0.8.0-beta': [
    'Updates the tray menu, improves theme contrast and fixes pasting with non-Latin keyboard layouts.',
    '更新托盘菜单，提高主题文字对比度，修复非拉丁键盘布局下的粘贴问题。',
  ],
  '0.8.0-alpha': [
    'Removes the history display limit, keeps your selection during refreshes and improves search for multiline text.',
    '取消历史显示条数限制，刷新时保留选中项，改进多行文本的搜索体验。',
  ],
  '0.7.5': [
    'Moves update checks and new Homebrew installations to weihyo.',
    '更新检查和 Homebrew 新安装改用 weihyo 名下的仓库。',
  ],
  '0.7.4': [
    'Detects Homebrew installs from Caskroom links without an extra marker in the app.',
    '通过 Caskroom 链接识别 Homebrew 安装，移除应用包内的标记文件。',
  ],
  '0.7.3': [
    'Press Enter in search to focus the history list. Ropy now reports capture failures.',
    '搜索时按回车切换到历史列表，并在剪贴板捕获失败时提示。',
  ],
  '0.7.2': [
    'Protects saved content and selects records as you move the pointer.',
    '加强历史数据保护，移动鼠标即可选中记录。',
  ],
  '0.7.1': [
    'Uses native anchored previews on Wayland and improves startup recovery.',
    'Wayland 改用原生锚定预览窗口，改进启动恢复。',
  ],
  '0.7.0': [
    'Adds a compact native preview window and the ropy-bin package for Arch Linux.',
    '新增紧凑的原生预览窗口和 Arch Linux 的 ropy-bin 安装包。',
  ],
  '0.6.2': [
    'Uses native X11 focus handling when reopening a popup.',
    '再次唤起弹窗时使用 X11 原生焦点机制。',
  ],
  '0.6.1': [
    'Cleans up the About panel and fixes error reporting for history counts.',
    '整理关于页面，修复历史记录数量读取失败时的错误提示。',
  ],
  '0.6.0': [
    'Edit and preview themes, customize keyboard shortcuts and spot conflicts.',
    '支持编辑、预览自定义主题，设置历史快捷键并定位冲突。',
  ],
  '0.5.7': [
    'Adds staged updates, startup recovery and reproducible screenshots.',
    '支持分阶段更新、启动恢复和可重复生成的宣传截图。',
  ],
  '0.5.6': [
    'Open history from the tray and recover history and hotkeys after failed operations.',
    '左键点击托盘图标打开历史窗口，操作失败后恢复历史记录和快捷键。',
  ],
  '0.5.5': ['Avoids anonymous API request limits.', '调整接口请求方式，避免匿名访问限流。'],
  '0.5.4': [
    'Adds category shortcuts and uses login items for macOS autostart.',
    '新增分类切换快捷键，macOS 使用登录项实现开机启动。',
  ],
  '0.5.3': [
    'Adds a deletion confirmation and Settings and About entries in the tray.',
    '新增删除确认，托盘菜单加入设置与关于入口。',
  ],
  '0.5.2': [
    'Hold Space to preview a clip. Ropy now starts hidden in the tray.',
    '按住空格即可预览记录，启动时默认隐藏到托盘。',
  ],
  '0.5.1': [
    'Prevents grid overscroll from hiding records and improves contrast in dark themes.',
    '修复网格滚动过度导致记录消失的问题，提高深色主题下的文字对比度。',
  ],
  '0.5.0': [
    'Adds list and masonry grid layouts, RTF and HTML support, and a redesigned storage layer.',
    '新增列表与瀑布流网格两种视图，支持 RTF 和 HTML，重构存储层。',
  ],
  '0.5.0-rc.3': [
    'Makes the grid denser and reorganizes the records list.',
    '网格布局更紧凑，重新整理记录列表模块。',
  ],
  '0.5.0-rc.2': [
    'Makes the entire card clickable and generalizes the storage layer.',
    '整张记录卡片都可点击，改进存储层的通用性。',
  ],
  '0.5.0-rc.1': [
    'Adds a masonry grid and improves window positioning on Windows.',
    '新增瀑布流网格，改进 Windows 的窗口定位。',
  ],
  '0.5.0-beta': [
    'Confirms successful settings updates and adds new status icons.',
    '新增设置保存成功提示与状态图标。',
  ],
  '0.5.0-alpha': [
    'Adds RTF and HTML support and switches the default database from sled to redb.',
    '新增 RTF 和 HTML 支持，默认数据库从 sled 切换到 redb。',
  ],
  '0.4.5': ['Adds an option to receive prerelease updates.', '可以选择接收预发布版本更新。'],
  '0.4.4': [
    'Saves settings immediately and fixes Windows resource compilation.',
    '修改配置后立即保存，修复 Windows 资源编译问题。',
  ],
  '0.4.3': [
    'Adjust window opacity or clear history while keeping pinned and favorite clips.',
    '可以调整窗口透明度，清理普通记录时保留置顶和收藏。',
  ],
  '0.4.2': [
    'Adds support for file paths and a redb storage backend.',
    '新增文件路径支持和 redb 存储后端。',
  ],
  '0.4.1': [
    'Adds themes and exempts pinned and favorite clips from history limits.',
    '新增主题，置顶和收藏的记录不再计入历史条数限制。',
  ],
  '0.4.0': [
    'Adds favorites and improves scrolling in the history list.',
    '新增收藏功能，改善历史列表的滚动体验。',
  ],
  '0.3.6': [
    'Shows update progress and improves translations across the interface.',
    '显示更新进度，改进界面多语言支持。',
  ],
  '0.3.5': [
    'Adds case-sensitive search and matching modes, and clears search when hiding the window.',
    '新增区分大小写和多种搜索匹配方式，隐藏窗口时清空搜索。',
  ],
  '0.3.4': [
    'Clarifies network errors during updates and highlights hovered and selected records.',
    '改进更新失败时的网络错误提示，以及记录悬停和选中样式。',
  ],
  '0.3.3': [
    'Filter clips by content type and confirm before clearing all history.',
    '支持按内容类型筛选，清空全部历史前增加确认。',
  ],
  '0.3.2': [
    'Adds hotkey recording, history limit validation and settings notifications.',
    '新增快捷键录制、历史条数校验和保存设置提示。',
  ],
  '0.3.1': [
    'Adds hover previews, a scrollbar and shortcut help. Back up your history before upgrading to this version.',
    '新增悬停预览、滚动条和快捷键帮助。升级到此版本前请备份历史记录。',
  ],
  '0.3.0': [
    'Adds pinning, deduplication and Vim-style keys. The database upgrade clears existing records.',
    '新增置顶、自动去重和 Vim 风格快捷键。此版数据库升级会清空已有记录。',
  ],
  '0.2.4': [
    'Fixes Windows settings buttons and improves translation consistency.',
    '修复 Windows 设置页按钮事件问题，统一多语言文案。',
  ],
  '0.2.3': [
    'Redesigns Settings and reorganizes the About panel.',
    '改进设置页布局，整理关于页面。',
  ],
  '0.2.2': [
    'Adds automatic version checks and update installation.',
    '支持自动检查版本并安装更新。',
  ],
  '0.2.1': [
    'Improves logging and fixes a Windows regression.',
    '改进日志与错误处理，修复 Windows 回归问题。',
  ],
  '0.2.0': [
    'Adds Japanese translations and window pinning on Windows.',
    '新增日语翻译和 Windows 窗口置顶支持。',
  ],
  '0.2.0-beta': [
    'Adds Linux support and preserves scroll position when deleting a record.',
    '新增 Linux 支持，删除记录时保持滚动位置。',
  ],
  '0.2.0-alpha': [
    'Adds clipboard previews, configurable hotkeys and an About panel.',
    '新增剪贴板预览、快捷键设置和关于面板。',
  ],
  '0.1.4': [
    'Improves clipboard image handling and hotkey event processing.',
    '改进剪贴板图片处理与快捷键监听。',
  ],
  '0.1.3': ['Fixes window dragging on Windows.', '修复 Windows 上的窗口拖动问题。'],
  '0.1.2': [
    'Moves clipboard copying to the background and fixes window hiding on Windows.',
    '复制操作移到后台执行，修复 Windows 隐藏窗口后的残留问题。',
  ],
  '0.1.1': [
    'Recognizes hexadecimal colors in clipboard content.',
    '支持识别剪贴板内容中的十六进制颜色。',
  ],
  '0.1.0': [
    'Introduces startup preferences and light, dark and system themes.',
    '支持开机启动，提供浅色、深色和跟随系统三种主题选项。',
  ],
};
