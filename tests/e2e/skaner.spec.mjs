// Skaner w aplikacji na „prawdziwym” obrazie z kamery: Chromium podmienia aparat nagraniem
// z kodem QR karty nr 1 (tworzy je tests/e2e/przygotuj.mjs).
import { test, expect } from '@playwright/test';
import { gra, nagrywajMowe, ustawGre, zrzut } from './pomoc.mjs';
import { PLIK_KAMERY } from './przygotuj.mjs';

test.use({
  permissions: ['camera'],
  launchOptions: {
    ...(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {}),
    args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-video-capture=${PLIK_KAMERY}`],
  },
});

test('przycisk „Skanuj kartę” czyta kod z aparatu i otwiera zagadkę', async ({ page }) => {
  await nagrywajMowe(page);
  await ustawGre(page, { tryb: 'maluch' });
  expect(await page.evaluate(() => typeof window.jsQR), 'czytnik nie obciąża startu gry').toBe('undefined');
  await page.getByRole('button', { name: /Skanuj kartę/ }).click();
  await expect(page.locator('#skaner')).toBeVisible();
  await expect(page.locator('[data-opcja]')).toHaveCount(gra.stacje[0].maluch.opcje.length, { timeout: 15_000 });
  await expect(page.locator('#skaner')).toBeHidden();
  // Po skanie w aplikacji mowa rusza sama — dotknięcie przycisku już było.
  expect(await page.evaluate(() => window.__mowa)).toContain(gra.stacje[0].maluch.zagadka);
  await zrzut(page, 'skaner-01-po-skanie');
});

for (const [opis, wykryj] of [
  ['zgłasza błąd', () => Promise.reject(new Error('Barcode detection service unavailable'))],
  ['nie odpowiada', () => new Promise(() => {})],
  ['nic nie widzi', () => Promise.resolve([])],
]) {
  test(`tablet bez usług Google: gdy wbudowany czytnik ${opis}, kod czyta jsQR`, async ({ page }) => {
    await page.addInitScript(`window.BarcodeDetector = class {
      static getSupportedFormats() { return Promise.resolve(['qr_code']); }
      detect() { return (${wykryj})(); }
    };`);
    await nagrywajMowe(page);
    await ustawGre(page, { tryb: 'maluch' });
    await page.getByRole('button', { name: /Skanuj kartę/ }).click();
    await expect(page.locator('[data-opcja]')).toHaveCount(gra.stacje[0].maluch.opcje.length, { timeout: 15_000 });
  });
}

test.describe('bez czytnika', () => {
test.use({ serviceWorkers: 'block' }); // inaczej jsQR przyszedłby z pamięci offline
test('gdy czytnika kodów nie da się wczytać, skaner mówi o tym i pozwala wrócić', async ({ page }) => {
  await page.addInitScript(() => { delete window.BarcodeDetector; });
  await page.route('**/vendor/jsQR.js', (r) => r.abort());
  await nagrywajMowe(page);
  await ustawGre(page, { tryb: 'maluch' });
  await page.getByRole('button', { name: /Skanuj kartę/ }).click();
  await expect(page.locator('#skaner-info')).toContainText('Nie mogę włączyć czytnika');
  await page.locator('#skaner-zamknij').click();
  await expect(page.locator('#skaner')).toBeHidden();
});
});

test('zamknięcie skanera, zanim aparat ruszy, nie zostawia włączonej kamery', async ({ page }) => {
  await page.addInitScript(() => {
    const prawdziwe = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (c) => {
      await new Promise((r) => setTimeout(r, 800));
      window.__strumien = await prawdziwe(c);
      return window.__strumien;
    };
  });
  await nagrywajMowe(page);
  await ustawGre(page, { tryb: 'maluch' });
  await page.getByRole('button', { name: /Skanuj kartę/ }).click();
  await page.locator('#skaner-zamknij').click();
  await expect.poll(() => page.evaluate(() => window.__strumien?.getTracks()[0].readyState)).toBe('ended');
  await expect(page.locator('#skaner')).toBeHidden();
});
