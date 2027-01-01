export const repository = 'https://github.com/weihyo/ropy';
export const platforms = {
  mac: {
    name: 'macOS',
    install: 'brew install --cask weihyo/tap/ropy',
    channel: 'Homebrew',
    docs: 'macos-installation.md',
  },
  win: {
    name: 'Windows',
    install: 'scoop bucket add extras\nscoop install ropy',
    channel: 'Scoop',
    docs: 'README.md',
  },
  linux: {
    name: 'Linux',
    install: 'yay -S ropy-bin',
    channel: 'Arch Linux · AUR',
    docs: 'wayland.md',
  },
};
export type Platform = keyof typeof platforms;
export const targets = [
  { os: 'mac', arch: 'Apple Silicon', file: 'ropy-aarch64-apple-darwin.dmg' },
  { os: 'mac', arch: 'Intel', file: 'ropy-x86_64-apple-darwin.dmg' },
  { os: 'win', arch: 'x64', file: 'ropy-x86_64-pc-windows-msvc.zip' },
  { os: 'linux', arch: 'x64', file: 'ropy-x86_64-unknown-linux-gnu.tar.xz' },
  { os: 'linux', arch: 'ARM64', file: 'ropy-aarch64-unknown-linux-gnu.tar.xz' },
] as const;

// Last checked stable GitHub release, used if the public API is unavailable.
export const fallback = {
  tag_name: 'v0.8.1',
  assets: targets.map(({ file }, i) => ({
    name: file,
    size: [9896489, 10945543, 8775491, 10196100, 9035288][i],
  })),
};
export type Release = typeof fallback;
export const packageURL = (version: string, file: string) =>
  repository + '/releases/download/' + encodeURIComponent(version) + '/' + file;
