import { lake } from './lake';
const canvas = document.querySelector('canvas')!;
const control = document.querySelector<HTMLElement>('.controls')!;
const menu = document.querySelector<HTMLElement>('#scenes')!;
const scene = document.querySelector<HTMLButtonElement>('#scene')!;
const phase = document.querySelector<HTMLElement>('#phase')!;
const pause = document.querySelector<HTMLButtonElement>('#pause')!;
const choices = [...menu.querySelectorAll<HTMLButtonElement>('[data-scene]')];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let stopped = motion.matches;
const skies = ['dawn', 'day', 'sunset', 'night'];
let selected = skies.indexOf(new URL(location.href).searchParams.get('scene') ?? '');
let current: number | undefined;
let frame = 0;
let timer: number | undefined;
let paint: ReturnType<typeof lake> | undefined;
const icons = [
  'M1 12h14M3 14h10M4 10a4 4 0 0 1 8 0M8 2v2M2 4l1.5 1.5M14 4l-1.5 1.5',
  'M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M8 1v2m0 10v2M1 8h2m10 0h2M3 3l1 1m8 8 1 1M3 13l1-1m8-8 1-1',
  'M1 11h14M4 14h8M4 11a4 4 0 0 1 8 0M8 1v4m-2-2 2 2 2-2',
  'M14 10A6 6 0 0 1 6 2a6 6 0 0 0 8 8M12 2v3m-1.5-1.5h3',
];
function sync() {
  const hour = new Date().getHours();
  const auto = hour < 5 || hour >= 20 ? 3 : hour < 9 ? 0 : hour < 16 ? 1 : 2;
  const next = selected < 0 ? auto : selected;
  const width = Math.round((canvas.clientWidth / canvas.clientHeight) * canvas.height);
  if (!width || !Number.isFinite(width)) return;
  if (width !== canvas.width || next !== current) {
    current = next;
    canvas.width = width;
    paint = lake(canvas, current);
    paint(frame);
  }
  phase.textContent = choices[current + 1].textContent;
  scene.title = [
    menu.getAttribute('aria-label'),
    selected < 0 && choices[0].textContent,
    phase.textContent,
  ]
    .filter(Boolean)
    .join(' · ');
  scene.setAttribute('aria-label', scene.title);
  document.querySelector('#sky')!.setAttribute('d', icons[current]);
  choices.forEach((b) =>
    b.setAttribute('aria-pressed', String(Number(b.dataset.scene) === selected)),
  );
}
function expand(open: boolean) {
  menu.hidden = !open;
  scene.setAttribute('aria-expanded', String(open));
  if (open)
    menu.querySelector<HTMLButtonElement>('[aria-pressed=true]')!.focus({ preventScroll: true });
}
scene.onclick = () => expand(menu.hasAttribute('hidden'));
choices.forEach(
  (b) =>
    (b.onclick = () => {
      selected = Number(b.dataset.scene);
      const url = new URL(location.href);
      if (selected < 0) url.searchParams.delete('scene');
      else url.searchParams.set('scene', skies[selected]);
      history.replaceState(history.state, '', url);
      sync();
      expand(false);
      scene.focus({ preventScroll: true });
    }),
);
function closeOutside(event: Event) {
  if (event.target instanceof Node && !control.contains(event.target)) expand(false);
}
document.addEventListener('pointerdown', closeOutside);
document.addEventListener('focusin', closeOutside);
control.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    expand(false);
    scene.focus({ preventScroll: true });
  }
});
function updatePauseLabel() {
  const { play, playEn, pause: stop, pauseEn } = pause.dataset;
  const english = document.documentElement.lang === 'en';
  pause.title = (stopped ? (english ? playEn : play) : english ? pauseEn : stop)!;
  pause.setAttribute('aria-label', pause.title);
}
document.addEventListener('site-language-change', () => {
  sync();
  updatePauseLabel();
});
function play() {
  clearInterval(timer);
  updatePauseLabel();
  pause
    .querySelector('path')!
    .setAttribute('d', stopped ? 'M2 1l9 5-9 5z' : 'M2 1h3v10H2zm5 0h3v10H7z');
  if (!stopped && !document.hidden)
    timer = window.setInterval(() => {
      paint?.(++frame);
    }, 125);
}
pause.onclick = () => {
  expand(false);
  stopped = !stopped;
  play();
};
motion.onchange = () => {
  stopped = motion.matches;
  play();
};
document.addEventListener('visibilitychange', () => {
  sync();
  play();
});
new ResizeObserver(sync).observe(canvas);
sync();
play();
setInterval(sync, 30000);
