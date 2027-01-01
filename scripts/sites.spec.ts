import { expect, test } from '@playwright/test';

const personal = 'http://127.0.0.1:4321';
const ropy = 'http://127.0.0.1:4322';

test.beforeEach(async ({ page }) => {
  // Keep the browser offline from GitHub while exercising real Worker asset routing.
  await page.route('https://raw.githubusercontent.com/**', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="60"/>',
    }),
  );
  await page.route('**/api/releases**', (route) => route.fulfill({ status: 502 }));
});

for (const [site, language, title] of [
  [personal, 'en', 'Open source'],
  [ropy, 'zh-CN', '复制过的'],
]) {
  test(`${site} remembers language and theme after reload`, async ({ page }) => {
    await page.goto(site);
    await page.locator('#language').click();
    await page.locator('#theme').click();
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
    await expect(page.getByRole('heading', { name: new RegExp(title) })).toBeVisible();
  });

  test(`${site} returns an unindexed 404 with a way home`, async ({ page }) => {
    const response = await page.goto(site + '/missing/nested-page');
    expect(response?.status()).toBe(404);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('main')).toContainText('404');
    await page.locator('main a[href="/"]').click();
    await expect(page).toHaveURL(site + '/');
  });
}

test('Ropy’s canonical and sharing URLs match the sitemap, not the generated filenames', async ({
  page,
}) => {
  const sitemap = await (await page.request.get(ropy + '/sitemap-0.xml')).text();
  for (const path of ['/', '/changelog']) {
    const canonical = 'https://ropy.weihyo.dev' + path;
    expect(sitemap).toContain(`<loc>${canonical}</loc>`);
    await page.goto(ropy + path);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);
  }
});

test('mobile navigation opens the saved changelog when GitHub is unavailable', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto(ropy);
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('navigation').getByText('Changelog').click();
  await expect(page).toHaveURL(ropy + '/changelog');
  await expect(page.getByText(/Showing saved releases/)).toBeVisible();
  await expect(page.getByRole('article').first()).toBeVisible();
});

test('a failed refresh leaves the stable downloads available on all platforms', async ({
  page,
}) => {
  await page.goto(ropy);
  const version = await page.locator('.version').innerText();
  expect(version).toMatch(/^v?\d+\.\d+\.\d+$/);
  for (const [os, file] of [
    ['Windows', 'ropy-x86_64-pc-windows-msvc.zip'],
    ['Linux', 'ropy-aarch64-unknown-linux-gnu.tar.xz'],
    ['macOS', 'ropy-aarch64-apple-darwin.dmg'],
  ]) {
    await page.getByRole('button', { name: os, exact: true }).click();
    const download = page.locator(`a[href$="/${file}"]`);
    await expect(download).toBeVisible();
    await expect(download).toHaveAttribute(
      'href',
      `https://github.com/weihyo/ropy/releases/download/${version}/${file}`,
    );
  }
});

test('only load the selected screenshot and open the matching original', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url().split('/').pop()!));
  await page.goto(ropy);
  expect(requests).not.toContain('search-preview.webp');
  expect(requests).not.toContain('search-preview.png');
  expect(requests).toContain('hero.webp');
  expect(requests).not.toContain('hero.png');
  await page.getByRole('button', { name: 'Search & preview' }).click();
  await expect(page.getByRole('img', { name: /Ropy search results/ })).toHaveAttribute(
    'src',
    /search-preview\.webp$/,
  );
  await page.locator('#expand').click();
  const viewer = page.getByRole('dialog');
  await expect(viewer).toBeVisible();
  await expect(viewer.getByRole('img')).toHaveAttribute('src', /search-preview\.png$/);
  await expect(viewer.getByRole('link')).toHaveAttribute('href', /search-preview\.png$/);
  await page.keyboard.press('ArrowLeft');
  await expect(viewer.getByRole('img')).toHaveAttribute('src', /hero\.png$/);
  await expect(viewer.getByRole('link')).toHaveAttribute('href', /hero\.png$/);
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 760 } });

  test('visitors can reach projects, all installers and the changelog', async ({ page }) => {
    await page.goto(personal);
    await page.getByRole('navigation').getByText('项目').click();
    await expect(page.getByRole('heading', { name: '开源项目' })).toBeVisible();
    await page.goto(ropy);
    for (const suffix of ['.dmg', '.zip', '.tar.xz']) {
      await expect(page.locator(`#install a[href$="${suffix}"]`).first()).toBeVisible();
    }
    await page.getByRole('navigation').getByText('Changelog').click();
    await expect(page.locator('a[href*="/releases/tag/"]').first()).toBeVisible();
  });
});
