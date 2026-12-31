// Lektor na kapryśnym Androidzie: atrapa syntezy zachowuje się tak, jak opisują to zgłoszenia o Chrome.
import { test, expect } from '@playwright/test';
import { gra, ustawGre, adres } from './pomoc.mjs';

async function atrapa(page, tryb) {
  await page.addInitScript((t) => {
    window.__slychac = [];
    let ciecie = -1000;
    let proby = 0;
    const s = {
      speaking: false,
      pending: false,
      getVoices: () => [],
      resume() {},
      cancel() { ciecie = performance.now(); s.speaking = false; },
      speak(w) {
        proby += 1;
        if (performance.now() - ciecie < 100) return; // tekst tuż po cancel() ginie bez śladu
        if (t === 'milczy' && proby === 1) return;
        if (t === 'blad' && proby === 1) { setTimeout(() => w.onerror?.({ error: 'synthesis-failed' }), 10); return; }
        s.speaking = true;
        window.__slychac.push(w.text);
        setTimeout(() => w.onstart?.(), 5);
      },
    };
    Object.defineProperty(window, 'speechSynthesis', { value: s, configurable: true });
  }, tryb);
}
const slychac = (page) => page.evaluate(() => window.__slychac);

test('nowe czytanie w trakcie poprzedniego nie ginie', async ({ page }) => {
  await atrapa(page, 'gubi');
  await ustawGre(page, { tryb: 'maluch' });
  await page.goto(adres(1));
  const przycisk = page.locator('[data-mow]').first();
  await przycisk.click();
  await expect.poll(() => slychac(page).then((x) => x.at(-1))).toBe(gra.stacje[0].maluch.zagadka);
  const ile = (await slychac(page)).length;
  await przycisk.click();
  await expect.poll(() => slychac(page).then((x) => x.length)).toBe(ile + 1);
});

for (const [opis, tryb] of [['milczy', 'milczy'], ['zgłasza błąd', 'blad']]) {
  test(`gdy głos za pierwszym razem ${opis}, gra czyta jeszcze raz, ale tylko raz`, async ({ page }) => {
    await atrapa(page, tryb);
    await page.goto(adres(1));
    await page.evaluate(async () => { (await import('./js/mowa.js')).mow('próba głosu'); });
    await expect.poll(() => slychac(page), { timeout: 8000 }).toEqual(['próba głosu']);
    await page.waitForTimeout(4500);
    expect(await slychac(page)).toEqual(['próba głosu']);
  });
}
