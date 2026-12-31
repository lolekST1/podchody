// Gra sylwestrowa: 12 kart, zadania ruchowe i zespołowe, zegar z literami, hasło i odliczanie.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { nagrywajMowe, mowa, zrzut } from './pomoc.mjs';

const gra = JSON.parse(readFileSync('app/gry/sylwester-polnocek.json', 'utf8'));
test.beforeEach(async ({ page }) => { await nagrywajMowe(page); await page.clock.install(); });

async function zacznij(page, { tryb, wariant = 'dom', zaloga = '' }) {
  await page.goto(`./?g=${gra.id}`);
  await page.locator(`[data-tryb="${tryb}"]`).click();
  await page.locator(`[data-wariant="${wariant}"]`).click();
  await page.locator('#pin').fill('2580');
  await page.locator('#zaloga').fill(zaloga);
  await page.getByRole('button', { name: /Zaczynamy/ }).click();
  await expect(page.locator('[data-szukana="1"]')).toBeVisible();
}
const skanuj = (page, s) => page.goto(`./?g=${gra.id}&s=${s.nr}&t=${s.token}`);

// Jak dzieci wykonują każdy rodzaj zadania. p = panel zadania.
const ROZWIAZ = {
  async obrazki(page, p, z) { await p.locator(`[data-opcja="${z.poprawna}"]`).click(); },
  async tekst(page, p, z) { await p.locator('input').fill(z.odpowiedzi[0]); await p.locator('button[type=submit]').click(); },
  async wyzwanie(page, p, z) {
    for (const k of z.kroki) {
      await p.locator('[data-krok]').click();
      if (k.sekundy) { await expect(p.locator('.tarcza')).toHaveText(String(k.sekundy)); await page.clock.runFor(k.sekundy * 1000 + 100); }
    }
  },
  async balony(page, p, z) {
    await p.locator('[data-start]').click();
    for (let i = 0; i < z.ile; i++) {
      await p.locator('[data-balon]').first().dispatchEvent('pointerdown');
      await page.clock.runFor(300);
    }
  },
  async kolejnosc(page, p, z) {
    await p.locator(`[data-kolej="${z.elementy.length - 1}"]`).click();
    await expect(p.locator('.dobry'), 'zła kolejność nie przechodzi').toHaveCount(0);
    for (let i = 0; i < z.elementy.length; i++) await p.locator(`[data-kolej="${i}"]`).click();
  },
  async znajdz(page, p, z) {
    await expect(p.locator('[data-cel]')).toHaveCount(z.ile);
    await p.locator('.pole-siatki:not([data-cel])').first().click();
    for (let i = 0; i < z.ile; i++) await p.locator('[data-cel]').nth(i).click();
  },
  async sejf(page, p, z) {
    for (const c of '3'.repeat(z.kod.length)) await p.locator(`[data-sejf="${c}"]`).click();
    await expect(p.locator('.komunikat')).toContainText('na swoim miejscu: 1');
    await page.clock.runFor(800);
    for (const c of z.kod) await p.locator(`[data-sejf="${c}"]`).click();
    await page.clock.runFor(2300);
  },
  async taniec(page, p, z) {
    await p.locator('[data-start]').click();
    for (let i = 0; i < z.rundy; i++) {
      await expect(p.locator('[data-taniec="gra"]')).toBeVisible();
      for (let k = 0; k < 14 && !(await p.locator('[data-taniec="stop"]').count()); k++) await page.clock.runFor(1000);
      await expect(p.locator('[data-taniec="stop"]')).toBeVisible();
      await page.clock.runFor(4000);
    }
  },
  async memory(page, p, z) {
    await p.locator('[data-para="0"]').first().click();
    await p.locator('[data-para="1"]').first().click();
    await page.clock.runFor(1200);
    await expect(p.locator('.odkryta')).toHaveCount(0);
    for (let i = 0; i < z.obrazki.length; i++) for (const k of [0, 1]) await p.locator(`[data-para="${i}"]`).nth(k).click();
  },
  async kalambury(page, p, z) {
    await p.locator('[data-start]').click();
    for (let i = 0; i < z.ile; i++) {
      await expect(p.locator('[data-zgadli]')).toBeDisabled();
      await p.locator('[data-odkryj]').click();
      await p.locator('[data-zgadli]').click();
    }
  },
  async prawda(page, p, z) {
    await p.locator('[data-start]').click();
    for (const q of z.pytania) {
      await expect(p.locator('.zdanie')).toContainText(q.tekst);
      await p.locator('[data-bieg]').click();
      await page.clock.runFor(z.sekundy * 1000 + 100);
      await expect(p.locator('.strona.dobra')).toHaveAttribute('data-strona', String(q.prawda));
      await expect(p.locator('.komentarz')).toHaveText(q.komentarz);
      await p.locator('[data-dalej-prawda]').click();
    }
  },
  async labirynt(page, p, z) {
    // Najkrótsza droga (BFS) przez wszystkie gwiazdki do mety.
    const m = z.mapa;
    const gdzie = (znak) => m.flatMap((w, y) => [...w].flatMap((q, x) => (q === znak ? [[x, y]] : [])));
    const droga = ([ax, ay], [bx, by]) => {
      const kolejka = [[ax, ay, []]];
      const byly = new Set();
      while (kolejka.length) {
        const [x, y, t] = kolejka.shift();
        if (x === bx && y === by) return t;
        if (m[y][x] === '#' || byly.has(`${x},${y}`)) continue;
        byly.add(`${x},${y}`);
        kolejka.push([x + 1, y, [...t, 'prawo']], [x - 1, y, [...t, 'lewo']], [x, y + 1, [...t, 'dol']], [x, y - 1, [...t, 'gora']]);
      }
      throw new Error('brak drogi');
    };
    const punkty = [...gdzie('S'), ...gdzie('*'), ...gdzie('M')];
    for (let i = 1; i < punkty.length; i++) for (const k of droga(punkty[i - 1], punkty[i])) await p.locator(`[data-kierunek="${k}"]`).click();
  },
  async melodia(page, p, z) {
    await p.locator('[data-start]').click();
    for (const [i, ile] of z.poziomy.entries()) {
      await page.clock.runFor(1000 + ile * 650);
      let wzor = await p.locator('.zadanie').getAttribute('data-wzor');
      expect(wzor).toHaveLength(ile);
      if (i === 0) { // pomyłka: ta sama melodia jeszcze raz
        await p.locator(`[data-dzwonek="${(Number(wzor[0]) + 1) % 4}"]`).click();
        await page.clock.runFor(1400 + 1000 + ile * 650);
        expect(await p.locator('.zadanie').getAttribute('data-wzor')).toBe(wzor);
      }
      for (const n of wzor) await p.locator(`[data-dzwonek="${n}"]`).click();
      await page.clock.runFor(1400);
    }
  },
  async halas(page, p) { await p.locator('[data-bez-mikrofonu]').click(); },
};
const DOMYSLNY = { maluch: 'obrazki', starszak: 'tekst' };

for (const [tryb, wariant] of [['mieszany', 'dom'], ['maluch', 'ogrod'], ['starszak', 'dom']]) {
  test(`cała gra w trybie ${tryb} (${wariant}): od startu przez hasło do odliczania i skarbu`, async ({ page }) => {
    test.setTimeout(240_000);
    const bledy = [];
    page.on('pageerror', (e) => bledy.push(e.message));
    const obrazy = tryb === 'mieszany';
    await zacznij(page, { tryb, wariant, zaloga: 'Ala, Olek, <b>Iga</b>' });
    if (obrazy) { await page.clock.runFor(2000); await zrzut(page, 'sylwester-00-start'); }
    for (const s of gra.stacje) {
      await expect(page.locator('[data-kapitan]')).toContainText(['Ala', 'Olek', '<b>Iga</b>'][(s.nr - 1) % 3]);
      await skanuj(page, s);
      const czesci = ['wspolne', 'maluch', 'starszak'].filter((c) => s[c] && (c === 'wspolne' || tryb === 'mieszany' || tryb === c));
      await expect(page.locator('[data-czesc]')).toHaveCount(czesci.length);
      if (obrazy) await zrzut(page, `sylwester-stacja-${String(s.nr).padStart(2, '0')}`);
      // Narrator zaczyna od tego zadania, które jest na ekranie pierwsze.
      await expect(page.locator('[data-czesc]').first()).toHaveAttribute('data-czesc', czesci[0]);
      if (tryb !== 'starszak') expect((await mowa(page)).at(-1), `karta ${s.nr}`).toContain(s[czesci[0]].zagadka);
      for (const c of czesci) {
        const typ = s[c].typ ?? DOMYSLNY[c];
        await ROZWIAZ[typ](page, page.locator(`[data-czesc="${c}"]`), s[c]);
        await page.clock.runFor(700);
        if (c !== czesci.at(-1)) await expect(page.locator(`[data-czesc="${c}"]`)).toHaveClass(/zrobione/);
        if (tryb !== 'starszak' && c === 'wspolne' && czesci[1] === 'maluch') expect((await mowa(page)).at(-1)).toBe(s.maluch.zagadka);
      }
      await page.clock.runFor(1200);
      if (s.nr === gra.stacje.length) break;
      await expect(page.locator(`[data-szukana="${s.nr + 1}"]`)).toBeVisible();
      await expect(page.locator('.zg-pole.zdobyte')).toHaveCount(s.nr);
      await expect(page.locator(`[data-godzina="${s.litera.godzina}"] text`)).toHaveText(s.litera.znak);
      await expect(page.locator('[data-przerwa]')).toHaveCount(s.nr === gra.przerwa.po ? 1 : 0);
      if (obrazy && s.nr === 6) { await page.clock.runFor(2000); await page.waitForTimeout(1500); await zrzut(page, 'sylwester-06-polowa'); }
    }
    if (tryb !== 'maluch') {
      await expect(page.locator('[data-final]')).toBeVisible();
      await page.reload();
      await expect(page.locator('[data-final]'), 'hasło czeka też po odświeżeniu').toBeVisible();
      await expect(page.locator('main')).not.toContainText(gra.stacje[11].wskazowka[wariant].starszak);
      if (obrazy) { await page.waitForTimeout(1500); await zrzut(page, 'sylwester-12-haslo'); }
      await page.locator('[data-final] input').fill('stary rok');
      await page.locator('[data-final] button').click();
      await expect(page.locator('[data-final] .komunikat')).toContainText('nie to');
      await page.locator('[data-final] input').fill('nowy rok czeka');
      await page.locator('[data-final] button').click();
    }
    await expect(page.locator('[data-skarb]')).toContainText(gra.stacje[11].wskazowka[wariant][tryb === 'maluch' ? 'maluch' : 'starszak']);
    await page.locator('[data-skrzynia]').click();
    await expect(page.locator('[data-odliczanie]')).toHaveText('10');
    await page.clock.runFor(3000);
    await expect(page.locator('[data-odliczanie]')).toHaveText('7');
    await page.clock.runFor(7100);
    await expect(page.locator('.scena-skarbu')).toHaveClass(/otwarta/);
    await expect(page.locator('[data-odliczanie]')).toHaveCount(0);
    if (obrazy) { await page.clock.runFor(1500); await page.waitForTimeout(900); await zrzut(page, 'sylwester-13-skarb'); }
    expect(bledy).toEqual([]);
  });
}

test('rodzic może pominąć hasło, a cofnięcie karty zabiera literę', async ({ page }) => {
  await zacznij(page, { tryb: 'mieszany' });
  await expect(page.locator('[data-kapitan]')).toHaveCount(0);
  const panel = async () => {
    await page.getByRole('button', { name: /Rodzic/ }).click();
    for (const c of '2580') await page.locator(`[data-cyfra="${c}"]`).click();
  };
  for (let i = 0; i < 12; i++) { await panel(); await page.locator('[data-pomin]').click(); }
  await expect(page.locator('[data-final]')).toBeVisible();
  await panel();
  await page.locator('[data-cofnij]').click();
  await page.locator('[data-wroc]').click();
  await expect(page.locator('.zg-pole.zdobyte')).toHaveCount(11);
  await panel(); await page.locator('[data-pomin]').click();
  await panel(); await page.getByRole('button', { name: /Pomiń hasło/ }).click();
  await expect(page.locator('[data-skarb]')).toBeVisible();
});

for (const [ekran, width, height] of [['wąskim telefonie', 360, 740], ['tablecie pionowo', 800, 1280], ['tablecie poziomo', 1280, 800]]) test(`ekrany zadań nie przewijają się w bok, a droga mieści 12 flag na ${ekran}`, async ({ page }) => {
  await page.setViewportSize({ width, height });
  await zacznij(page, { tryb: 'mieszany' });
  for (const s of gra.stacje) {
    await page.evaluate(([id, n]) => { const k = `podchody:stan:${id}`; localStorage.setItem(k, JSON.stringify({ ...JSON.parse(localStorage.getItem(k)), aktualna: n, czesci: {} })); }, [gra.id, s.nr - 1]);
    await skanuj(page, s);
    await expect(page.locator('[data-czesc]').first()).toBeVisible();
    for (const b of await page.locator('[data-start]').all()) await b.click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `karta ${s.nr}`).toBeLessThanOrEqual(width);
    await zrzut(page, `sylwester-gra-${width}-${String(s.nr).padStart(2, '0')}`);
  }
  const flagi = await page.locator('.flaga').evaluateAll((f) => f.map((x) => x.offsetLeft));
  for (let i = 1; i < flagi.length; i++) expect(flagi[i] - flagi[i - 1]).toBeGreaterThanOrEqual(15);
});

const otworz = async (page, nr) => {
  await zacznij(page, { tryb: 'mieszany' });
  await page.evaluate(([id, n]) => { const k = `podchody:stan:${id}`; localStorage.setItem(k, JSON.stringify({ ...JSON.parse(localStorage.getItem(k)), aktualna: n - 1 })); }, [gra.id, nr]);
  await skanuj(page, gra.stacje[nr - 1]);
};

for (const [ekran, width, height] of [['telefonie', 412, 760], ['tablecie pionowo', 800, 1200], ['tablecie poziomo', 1280, 640]]) test(`po starcie balony widać w całości na ${ekran}`, async ({ page }) => {
  await page.setViewportSize({ width, height });
  await otworz(page, 2);
  await page.locator('[data-czesc="wspolne"] [data-start]').click();
  await expect(page.locator('.arena')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.licznik')).toBeInViewport({ ratio: 1 });
});

test('wielokrotne dotknięcie „Biegniemy!” uruchamia jedno odliczanie, a gra idzie dalej', async ({ page }) => {
  await otworz(page, 8);
  const p = page.locator('[data-czesc="wspolne"]');
  const z = gra.stacje[7].wspolne;
  await p.locator('[data-start]').click();
  for (const q of z.pytania) {
    await expect(p.locator('.zdanie')).toContainText(q.tekst);
    await expect(p.locator('[data-bieg]')).toBeEnabled();
    await p.locator('[data-bieg]').evaluate((b) => { for (let i = 0; i < 5; i++) b.click(); });
    await expect(p.locator('[data-bieg]')).toBeHidden();
    await page.clock.runFor(2000);
    expect(Number(await p.locator('.tarcza').textContent())).toBeGreaterThanOrEqual(z.sekundy - 3);
    await page.clock.runFor(z.sekundy * 1000);
    await expect(p.locator('[data-dalej-prawda]')).toHaveCount(1);
    await expect(p.locator('.komentarz')).toHaveText(q.komentarz);
    await p.locator('[data-dalej-prawda]').click();
  }
  await page.clock.runFor(2000);
  await expect(page.locator('[data-szukana="9"]')).toBeVisible();
});

test('hałasomierz mierzy prawdziwy dźwięk i wyłącza mikrofon po zadaniu', async ({ page }) => {
  await page.addInitScript(() => {
    // Zamiast mikrofonu ciągły ton o głośności krzyku: pasek ma dojść do końca bez dotykania przycisku.
    navigator.mediaDevices.getUserMedia = async () => {
      const ac = new AudioContext();
      const osc = ac.createOscillator(); const g = ac.createGain(); const cel = ac.createMediaStreamDestination();
      g.gain.value = 0.5; osc.connect(g).connect(cel); osc.start();
      window.__mikrofon = cel.stream;
      return cel.stream;
    };
  });
  await zacznij(page, { tryb: 'maluch' });
  await page.evaluate((id) => { const k = `podchody:stan:${id}`; localStorage.setItem(k, JSON.stringify({ ...JSON.parse(localStorage.getItem(k)), aktualna: 11 })); }, gra.id);
  await skanuj(page, gra.stacje[11]);
  await page.locator('[data-czesc="wspolne"] [data-start]').click();
  await expect(page.locator('[data-czesc="wspolne"]')).toHaveCount(0, { timeout: 15_000 });
  await expect(page.locator('[data-skarb]')).toBeVisible();
  expect(await page.evaluate(() => window.__mikrofon.getTracks()[0].readyState)).toBe('ended');
});
