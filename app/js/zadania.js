// Zadania inne niż „dotknij obrazka” i „wpisz odpowiedź”: ruchowe, zręcznościowe i zespołowe.
// Każde to funkcja (el, zadanie, gra) — rysuje się w `el`, a po wykonaniu woła gra.zalicz($zrodlo).
// gra.zle() to wspólna reakcja na pomyłkę. Format pól sprawdza sprawdzGre() w logika.js.
import { obrazek } from './obrazki.js';
import { mow, przerwijMowe } from './mowa.js';
import { dzwiek, nuta, wibruj, wybuch, czyCisza } from './efekty.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const przycisk = (tekst, atr, klasa = '') => `<button class="przycisk ${klasa}" type="button" ${atr}>${tekst}</button>`;
function potasuj(t) {
  const w = [...t];
  for (let i = w.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [w[i], w[j]] = [w[j], w[i]]; }
  return w;
}
// Zegary zadań gasną same, gdy ekran się zmieni: `co` sprawdza, czy element jest jeszcze na stronie.
function co(el, ms, fn) {
  const id = setInterval(() => { if (!el.isConnected) clearInterval(id); else fn(id); }, ms);
  return id;
}
const za = (el, ms, fn) => setTimeout(() => { if (el.isConnected) fn(); }, ms);
function odliczaj(el, $tarcza, sekundy, koniec) {
  let zostalo = sekundy;
  $tarcza.textContent = zostalo;
  $tarcza.classList.add('tyka');
  return co(el, 1000, (id) => {
    zostalo -= 1;
    $tarcza.textContent = zostalo;
    if (zostalo > 0) { dzwiek('tik'); return; }
    clearInterval(id);
    $tarcza.classList.remove('tyka');
    koniec();
  });
}
// Zabawa pojawia się pod treścią zadania, więc przewijamy tak, żeby była widoczna w całości.
const pokazCale = (el) => el.scrollIntoView({ behavior: 'smooth', block: el.offsetHeight > innerHeight ? 'start' : 'center' });
// Przycisk wskakuje w miejsce poprzedniego: chwila przerwy, żeby podwójne dotknięcie nie nacisnęło obu.
const oddech = (el, $b) => { $b.disabled = true; za(el, 500, () => { $b.disabled = false; }); };
// Ekran „gotowi?” dla zadań, które ruszają z zegarem albo muzyką.
function poStarcie(el, etykieta, fn, uwaga = '') {
  el.innerHTML = `${uwaga}${przycisk(etykieta, 'data-start', 'przycisk-dobry')}`;
  el.querySelector('[data-start]').addEventListener('click', () => { przerwijMowe(); dzwiek('klik'); fn(); pokazCale(el); });
}

// ---------- Kroki do wykonania (niektóre na czas) ----------
function wyzwanie(el, z, gra) {
  let krok = 0;
  const rysuj = () => {
    el.innerHTML = `<ol class="kroki">${z.kroki.map((k, i) => `<li class="${i < krok ? 'gotowy' : i === krok ? 'teraz' : ''}">${esc(k.tekst)}</li>`).join('')}</ol>
      <div class="tarcza" hidden></div>${przycisk(z.kroki[krok].sekundy ? '⏱️ Start!' : 'Zrobione! 👍', 'data-krok', 'przycisk-dobry')}`;
    const $b = el.querySelector('[data-krok]');
    if (krok) oddech(el, $b);
    const dalej = () => {
      krok += 1;
      if (krok >= z.kroki.length) { $b.disabled = true; gra.zalicz($b); return; }
      dzwiek('dobrze');
      rysuj();
    };
    $b.addEventListener('click', () => {
      const { sekundy } = z.kroki[krok];
      if (!sekundy) { dalej(); return; }
      $b.disabled = true;
      const $t = el.querySelector('.tarcza');
      $t.hidden = false;
      przerwijMowe();
      odliczaj(el, $t, sekundy, () => { dzwiek('dong'); wibruj([200, 80, 200]); dalej(); });
    });
  };
  rysuj();
}

// ---------- Balony: wielodotyk, więc może przebijać kilka rąk naraz ----------
const BARWY = ['#fa5252', '#ffd43b', '#51cf66', '#4dabf7', '#cc5de8', '#ff922b'];
function balony(el, z, gra) {
  poStarcie(el, '🎈 Wypuść balony!', () => {
    let przebite = 0;
    el.innerHTML = `<p class="licznik" role="status">Zostało: ${z.ile}</p><div class="arena"></div>`;
    const $arena = el.querySelector('.arena');
    const dodaj = (i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'balon';
      b.dataset.balon = '';
      b.setAttribute('aria-label', 'balon');
      const ustaw = () => { b.style.left = `${Math.random() * 80}%`; };
      ustaw();
      b.style.setProperty('--czas', `${3.4 + Math.random() * 2.6}s`);
      b.style.setProperty('--opoznienie', `${-Math.random() * (i === undefined ? 0 : 3)}s`);
      b.style.setProperty('--dol', `${Math.random() * 70}%`);
      const f = BARWY[Math.floor(Math.random() * BARWY.length)];
      b.innerHTML = `<svg viewBox="0 0 60 90" aria-hidden="true"><path d="M30 64 Q38 76 30 90" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M30 60 l-6 9 h12 z" fill="${f}" stroke="#2b2118" stroke-width="3" stroke-linejoin="round"/><ellipse cx="30" cy="32" rx="26" ry="30" fill="${f}" stroke="#2b2118" stroke-width="3.500"/><ellipse cx="20" cy="20" rx="5" ry="9" fill="#fff" opacity=".6" transform="rotate(25 20 20)"/></svg>`;
      b.addEventListener('animationiteration', ustaw);
      let cale = true;
      const pyk = () => {
        if (!cale) return; // dotyk daje i pointerdown, i click
        cale = false;
        przebite += 1;
        dzwiek('pyk');
        wybuch(b, { ile: 9, vMax: 330, kolory: [f, '#fff'], zycieMin: 0.4, zycieMax: 0.8 });
        b.remove();
        el.querySelector('.licznik').textContent = `Zostało: ${z.ile - przebite}`;
        if (przebite >= z.ile) { gra.zalicz($arena); return; }
        if ($arena.childElementCount < z.ile - przebite) za(el, 250, () => dodaj());
      };
      b.addEventListener('pointerdown', pyk);
      b.addEventListener('click', pyk); // klawiatura i czytnik ekranu
      $arena.append(b);
    };
    for (let i = 0; i < Math.min(9, z.ile); i++) dodaj(i);
  });
}

// ---------- Ułóż po kolei ----------
function kolejnosc(el, z, gra) {
  const zObrazkiem = z.elementy.every((e) => e.obrazek);
  let ile = 0;
  let pomieszane = potasuj(z.elementy.map((_, i) => i));
  if (pomieszane.every((n, i) => n === i)) pomieszane = pomieszane.reverse(); // gotowa kolejność to żadna zagadka
  el.innerHTML = `<div class="kolejka ${zObrazkiem ? 'z-obrazkiem' : ''}">${pomieszane.map((n) => `<button class="element" type="button" data-kolej="${n}" aria-label="${esc(z.elementy[n].nazwa)}">
    <span class="nr" aria-hidden="true"></span>${zObrazkiem ? obrazek(z.elementy[n].obrazek) : `<span>${esc(z.elementy[n].nazwa)}</span>`}</button>`).join('')}</div>`;
  el.querySelectorAll('[data-kolej]').forEach((b) => b.addEventListener('click', () => {
    const n = Number(b.dataset.kolej);
    if (b.classList.contains('dobry')) return;
    if (n !== ile) { potrzasnij(b); gra.zle(); return; }
    ile += 1;
    b.classList.add('dobry');
    b.querySelector('.nr').textContent = ile;
    if (ile === z.elementy.length) gra.zalicz(b); else dzwiek('klik');
  }));
}
function potrzasnij(b) {
  b.classList.remove('zla');
  void b.offsetWidth;
  b.classList.add('zla');
}

// ---------- Znajdź wszystkie ----------
function znajdz(el, z, gra) {
  let zostalo = z.ile;
  const pola = potasuj(Array.from({ length: z.pola }, (_, i) => (i < z.ile ? z.cel : z.tlo[i % z.tlo.length])));
  el.innerHTML = `<p class="licznik" role="status">Zostało: ${zostalo}</p><div class="siatka">${pola.map((p) => `<button class="pole-siatki" type="button" ${p === z.cel ? 'data-cel' : ''}>${obrazek(p)}</button>`).join('')}</div>`;
  el.querySelectorAll('.pole-siatki').forEach((b) => b.addEventListener('click', () => {
    if (b.classList.contains('dobry')) return;
    if (!('cel' in b.dataset)) { potrzasnij(b); gra.zle(); return; }
    b.classList.add('dobry');
    zostalo -= 1;
    el.querySelector('.licznik').textContent = `Zostało: ${zostalo}`;
    if (zostalo) { dzwiek('boing'); wybuch(b, { ile: 8, vMax: 260 }); } else gra.zalicz(b);
  }));
}

// ---------- Sejf na kod ----------
function sejf(el, z, gra) {
  let wpisany = '';
  let bledy = 0;
  el.innerHTML = `<ol class="kroki">${z.wskazowki.map((w) => `<li>${esc(w)}</li>`).join('')}</ol>
    <div class="wyswietlacz" aria-live="polite"></div>
    <div class="klawiatura">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((c) => przycisk(c, `data-sejf="${c}"`, 'przycisk-jasny')).join('')}
      <span></span>${przycisk(0, 'data-sejf="0"', 'przycisk-jasny')}${przycisk('⌫', 'data-sejf-kasuj aria-label="Skasuj cyfrę"', 'przycisk-jasny')}</div>
    <p class="komunikat" role="status"></p>`;
  const $w = el.querySelector('.wyswietlacz');
  const $k = el.querySelector('.komunikat');
  const rysuj = () => { $w.textContent = [...wpisany.padEnd(z.kod.length, '–')].join(' '); };
  rysuj();
  el.querySelector('[data-sejf-kasuj]').addEventListener('click', () => { if (wpisany.length < z.kod.length) { wpisany = wpisany.slice(0, -1); rysuj(); } });
  el.querySelectorAll('[data-sejf]').forEach((b) => b.addEventListener('click', () => {
    if (wpisany.length >= z.kod.length) return;
    wpisany += b.dataset.sejf;
    dzwiek('tik');
    rysuj();
    if (wpisany.length < z.kod.length) return;
    if (wpisany === z.kod) {
      $w.classList.add('otwarty');
      $k.className = 'komunikat dobrze';
      $k.textContent = z.poOtwarciu ?? 'Sejf otwarty!';
      dzwiek('skrzynia');
      za(el, z.poOtwarciu ? 2200 : 300, () => gra.zalicz($w));
      return;
    }
    bledy += 1;
    // Ile cyfr już się zgadza, wystarcza do poprawki, a nie zdradza odpowiedzi.
    const dobre = [...wpisany].filter((c, i) => c === z.kod[i]).length;
    $k.className = 'komunikat zle';
    $k.textContent = bledy >= 3 ? `Podpowiedź: ostatnia cyfra to ${z.kod.at(-1)}.` : `Zamek zgrzytnął. Dobrych cyfr na swoim miejscu: ${dobre}.`;
    potrzasnij($w);
    gra.zle();
    za(el, 700, () => { wpisany = ''; rysuj(); });
  }));
}

// ---------- Taniec-stop: muzyka milknie w losowych chwilach ----------
const MELODIA = [523, 0, 659, 784, 659, 0, 587, 523, 587, 0, 698, 880, 784, 659, 587, 0];
const BASY = [131, 131, 175, 196];
function taniec(el, z, gra) {
  poStarcie(el, '🎵 Muzyka!', () => {
    let runda = 1;
    el.innerHTML = `<div class="scena-tanca" data-taniec="gra"><p class="wielki" role="status"></p></div><p class="licznik"></p>`;
    const $s = el.querySelector('.scena-tanca');
    const $n = el.querySelector('.wielki');
    const graj = () => {
      $s.dataset.taniec = 'gra';
      $n.textContent = '💃 TAŃCZYMY!';
      el.querySelector('.licznik').textContent = `Runda ${runda} z ${z.rundy}`;
      let takt = 0;
      const muzyka = co(el, 190, () => {
        const f = MELODIA[takt % 16] * (takt % 64 >= 32 ? 1.122 : 1);
        if (f) nuta(f, 0.2, { typ: 'square', glosnosc: 0.06, filtr: 2200 });
        if (takt % 2 === 0) nuta(BASY[Math.floor(takt / 4) % 4], 0.16, { glosnosc: 0.2 });
        takt += 1;
      });
      za(el, 6000 + Math.random() * 6000, () => {
        clearInterval(muzyka);
        $s.dataset.taniec = 'stop';
        $n.textContent = '🧊 STOP!';
        wibruj(300);
        za(el, 4000, () => {
          runda += 1;
          if (runda > z.rundy) { $n.textContent = '🎉 Brawa dla rzeźb!'; gra.zalicz($s); } else graj();
        });
      });
    };
    graj();
  }, czyCisza() ? '<p class="uwaga">Dźwięki są wyciszone. Włączcie je przyciskiem 🔇 na górze, bo bez muzyki nie będzie tańca.</p>' : '');
}

// ---------- Memory ----------
function memory(el, z, gra) {
  let odkryta = null;
  let czekaj = false;
  let pary = 0;
  el.innerHTML = `<div class="siatka memory">${potasuj([...z.obrazki, ...z.obrazki]).map((o, i) => `<button class="pole-siatki" type="button" data-para="${z.obrazki.indexOf(o)}" aria-label="karta ${i + 1}"><span class="rewers" aria-hidden="true">?</span><span class="awers">${obrazek(o)}</span></button>`).join('')}</div>`;
  el.querySelectorAll('[data-para]').forEach((b) => b.addEventListener('click', () => {
    if (czekaj || b.classList.contains('odkryta')) return;
    b.classList.add('odkryta');
    if (!odkryta) { odkryta = b; dzwiek('klik'); return; }
    const a = odkryta;
    odkryta = null;
    if (a.dataset.para === b.dataset.para) {
      a.classList.add('dobry');
      b.classList.add('dobry');
      pary += 1;
      if (pary === z.obrazki.length) gra.zalicz(b); else { dzwiek('dobrze'); wybuch(b, { ile: 12, vMax: 300 }); }
    } else {
      czekaj = true;
      dzwiek('klik');
      za(el, 1100, () => { a.classList.remove('odkryta'); b.classList.remove('odkryta'); czekaj = false; });
    }
  }));
}

// ---------- Kalambury: hasło widać tylko po odkryciu ----------
function kalambury(el, z, gra) {
  poStarcie(el, '🎭 Zaczynamy kalambury', () => {
    const hasla = potasuj(z.hasla);
    let i = 0;
    let zgadniete = 0;
    const rysuj = () => {
      const h = hasla[i % hasla.length];
      el.innerHTML = `<p class="licznik">Odgadnięte: ${zgadniete} z ${z.ile}</p>
        <button class="haslo-karta" type="button" data-odkryj><span>🙈 Hasło jest zakryte.<br>Odkrywa je tylko osoba, która pokazuje.</span></button>
        <div class="dwa-przyciski">${przycisk('Zgadli! 🎉', 'data-zgadli disabled', 'przycisk-dobry')}${przycisk('Inne hasło', 'data-inne', 'przycisk-jasny')}</div>`;
      const $o = el.querySelector('[data-odkryj]');
      const $z = el.querySelector('[data-zgadli]');
      $o.addEventListener('click', () => {
        const widac = $o.classList.toggle('odkryte');
        $o.innerHTML = widac ? `${h.obrazek ? `<span class="haslo-obrazek">${obrazek(h.obrazek)}</span>` : ''}<strong>${esc(h.haslo)}</strong><small>Dotknij, żeby zakryć</small>` : '<span>🙈 Zakryte.<br>Dotknij, żeby zerknąć jeszcze raz.</span>';
        $z.disabled = false;
      });
      $z.addEventListener('click', () => {
        zgadniete += 1;
        i += 1;
        if (zgadniete >= z.ile) { $z.disabled = true; gra.zalicz($z); return; }
        dzwiek('dobrze');
        wybuch($z, { ile: 20 });
        rysuj();
      });
      el.querySelector('[data-inne]').addEventListener('click', () => { i += 1; dzwiek('klik'); rysuj(); });
    };
    rysuj();
  });
}

// ---------- Prawda czy zmyślenie: odpowiada się bieganiem, więc nie ma przegranych ----------
function prawda(el, z, gra) {
  poStarcie(el, '🏃 Ustawcie się na środku!', () => {
    let i = 0;
    const pytaj = () => {
      const p = z.pytania[i];
      el.innerHTML = `<p class="licznik">Zdanie ${i + 1} z ${z.pytania.length}</p><p class="zdanie">„${esc(p.tekst)}”</p>
        <div class="strony"><div class="strona" data-strona="true">⬅️<br>PRAWDA</div><div class="tarcza">?</div><div class="strona" data-strona="false">➡️<br>ZMYŚLONE</div></div>
        <p class="komentarz" role="status"></p>${przycisk('🏃 Biegniemy!', 'data-bieg', 'przycisk-dobry')}`;
      mow(p.tekst);
      const $b = el.querySelector('[data-bieg]');
      oddech(el, $b);
      $b.addEventListener('click', () => {
        $b.disabled = true; // jedno odliczanie, choćby dotknęło kilkoro dzieci naraz
        $b.hidden = true;
        przerwijMowe();
        odliczaj(el, el.querySelector('.tarcza'), z.sekundy ?? 8, () => {
          dzwiek('dong');
          el.querySelector('.tarcza').textContent = '!';
          el.querySelectorAll('[data-strona]').forEach((s) => s.classList.add(s.dataset.strona === String(p.prawda) ? 'dobra' : 'zgaszona'));
          el.querySelector('.komentarz').textContent = p.komentarz;
          mow(p.komentarz);
          i += 1;
          const ostatnie = i >= z.pytania.length;
          const $d = document.createElement('button');
          $d.type = 'button';
          $d.className = 'przycisk przycisk-dobry';
          $d.dataset.dalejPrawda = '';
          $d.textContent = ostatnie ? '🏁 Koniec biegania!' : 'Następne zdanie';
          $d.addEventListener('click', () => { if (ostatnie) { $d.disabled = true; gra.zalicz($d); } else { dzwiek('klik'); pytaj(); } });
          $b.replaceWith($d);
        });
      });
    };
    pytaj();
  });
}

// ---------- Labirynt dla czterech pilotów ----------
const KIERUNKI = { gora: [0, -1, '⬆️', 'W górę'], lewo: [-1, 0, '⬅️', 'W lewo'], prawo: [1, 0, '➡️', 'W prawo'], dol: [0, 1, '⬇️', 'W dół'] };
function labirynt(el, z, gra) {
  const mapa = z.mapa.map((w) => [...w]);
  let y = mapa.findIndex((w) => w.includes('S'));
  let x = mapa[y].indexOf('S');
  let gwiazdki = mapa.flat().filter((p) => p === '*').length;
  el.innerHTML = `<p class="licznik" role="status"></p><div class="mapa" style="--kol:${mapa[0].length};--wie:${mapa.length}">
      ${mapa.map((w, wy) => w.map((p, wx) => `<span class="${p === '#' ? 'sciana' : ''}" data-pole="${wx},${wy}">${p === '*' ? obrazek('⭐') : p === 'M' ? obrazek('🕛') : ''}</span>`).join('')).join('')}
      <span class="lotnik">${obrazek('🚀')}</span></div>
    <div class="strzalki">${Object.entries(KIERUNKI).map(([k, [, , znak, opis]]) => `<button type="button" class="strzalka s-${k}" data-kierunek="${k}" aria-label="${opis}">${znak}</button>`).join('')}</div>`;
  const $l = el.querySelector('.lotnik');
  const $licznik = el.querySelector('.licznik');
  let koniec = false;
  const ustaw = () => {
    $l.style.setProperty('--x', x);
    $l.style.setProperty('--y', y);
    $licznik.textContent = gwiazdki ? `Gwiazdki do zebrania: ${gwiazdki}` : 'Teraz do zegara!';
  };
  ustaw();
  el.querySelectorAll('[data-kierunek]').forEach((b) => b.addEventListener('click', () => {
    if (koniec) return;
    const [dx, dy] = KIERUNKI[b.dataset.kierunek];
    if ((mapa[y + dy]?.[x + dx] ?? '#') === '#') { dzwiek('boing'); wibruj(60); potrzasnij(b); return; }
    x += dx;
    y += dy;
    if (mapa[y][x] === '*') {
      mapa[y][x] = '.';
      gwiazdki -= 1;
      const $p = el.querySelector(`[data-pole="${x},${y}"]`);
      $p.textContent = '';
      wybuch($p, { ile: 14, vMax: 280, ksztalt: 'gwiazda' });
      dzwiek('magia');
    } else dzwiek('tik');
    ustaw();
    if (mapa[y][x] === 'M' && !gwiazdki) { koniec = true; gra.zalicz($l); }
  }));
}

// ---------- Echo dzwonków: powtórz melodię ----------
const DZWONKI = [['#fa5252', 523, 'czerwony'], ['#ffd43b', 659, 'żółty'], ['#51cf66', 784, 'zielony'], ['#4dabf7', 1047, 'niebieski']];
function melodia(el, z, gra) {
  poStarcie(el, '🔔 Zagraj melodię', () => {
    let poziom = 0;
    let wzor = [];
    let ile = 0;
    let slucham = false;
    el.innerHTML = `<p class="licznik" role="status"></p><div class="dzwonki">${DZWONKI.map(([f, , n], i) => `<button type="button" class="dzwonek" data-dzwonek="${i}" aria-label="dzwonek ${n}" style="--barwa:${f}">${obrazek('🔔')}</button>`).join('')}</div>`;
    const $p = [...el.querySelectorAll('[data-dzwonek]')];
    const $licznik = el.querySelector('.licznik');
    const zadzwon = (n) => {
      nuta(DZWONKI[n][1], 0.5, { typ: 'sine', glosnosc: 0.25 });
      $p[n].classList.add('swieci');
      za(el, 380, () => $p[n].classList.remove('swieci'));
    };
    const pokaz = () => {
      slucham = false;
      ile = 0;
      el.dataset.wzor = wzor.join('');
      el.dataset.kolej = 'telefon';
      $licznik.textContent = `Melodia ${poziom + 1} z ${z.poziomy.length}: słuchajcie…`;
      wzor.forEach((n, i) => za(el, 800 + i * 650, () => zadzwon(n)));
      za(el, 800 + wzor.length * 650, () => { slucham = true; el.dataset.kolej = 'gracze'; $licznik.textContent = 'Teraz wy!'; });
    };
    const nowa = () => { wzor = Array.from({ length: z.poziomy[poziom] }, () => Math.floor(Math.random() * 4)); pokaz(); };
    $p.forEach((b, n) => b.addEventListener('click', () => {
      if (!slucham) return;
      zadzwon(n);
      if (n !== wzor[ile]) {
        slucham = false;
        gra.zle();
        $licznik.textContent = 'Prawie! Posłuchajcie jeszcze raz.';
        za(el, 1300, pokaz);
        return;
      }
      ile += 1;
      if (ile < wzor.length) return;
      slucham = false;
      poziom += 1;
      if (poziom >= z.poziomy.length) { gra.zalicz(b); return; }
      $licznik.textContent = 'Świetnie!';
      za(el, 500, () => dzwiek('dobrze'));
      za(el, 1300, nowa);
    }));
    nowa();
  });
}

// ---------- Hałasomierz: mikrofon mierzy tylko głośność, nic nie jest nagrywane ----------
const GLOSNO = 0.11;
const CZAS_KRZYKU = 2.2;
function halas(el, z, gra) {
  const reczny = '<button type="button" class="link-reczny" data-bez-mikrofonu>Mikrofon nie działa? Krzyknijcie i niech dorosły dotknie tutaj</button>';
  let skonczone = false;
  let sprzatnij = () => {};
  const koniec = ($z) => { if (skonczone) return; skonczone = true; sprzatnij(); gra.zalicz($z); };
  const podepnijReczny = () => { const b = el.querySelector('[data-bez-mikrofonu]'); b.addEventListener('click', () => koniec(b)); };
  poStarcie(el, '📣 Włącz hałasomierz', async () => {
    el.innerHTML = `<p class="krzyk">${esc(z.haslo)}</p><div class="miernik"><div class="slupek"></div></div><p class="licznik" role="status">Telefon zapyta o mikrofon. Mierzy tylko głośność i niczego nie nagrywa.</p>${reczny}`;
    podepnijReczny();
    const $licznik = el.querySelector('.licznik');
    let strumien;
    let ac;
    try {
      strumien = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      sprzatnij = () => { strumien.getTracks().forEach((t) => t.stop()); ac?.close().catch(() => {}); };
      if (skonczone || !el.isConnected) { sprzatnij(); return; }
      ac = new (window.AudioContext || window.webkitAudioContext)();
      await ac.resume();
    } catch {
      sprzatnij();
      if (!skonczone && el.isConnected) $licznik.textContent = 'Nie mam dostępu do mikrofonu. Krzyknijcie mimo to!';
      return;
    }
    const an = ac.createAnalyser();
    an.fftSize = 1024;
    ac.createMediaStreamSource(strumien).connect(an);
    const probki = new Float32Array(an.fftSize);
    let zebrane = 0;
    let ostatnio = performance.now();
    $licznik.textContent = 'Trzy, czte-ry… krzyczcie!';
    const $slupek = el.querySelector('.slupek');
    const id = setInterval(() => {
      if (!el.isConnected || skonczone) { clearInterval(id); sprzatnij(); return; }
      an.getFloatTimeDomainData(probki);
      const glosnosc = Math.sqrt(probki.reduce((s, p) => s + p * p, 0) / probki.length);
      const teraz = performance.now();
      if (glosnosc > GLOSNO) zebrane += Math.min(0.2, (teraz - ostatnio) / 1000);
      ostatnio = teraz;
      $slupek.style.scale = `${Math.min(1, zebrane / CZAS_KRZYKU)} 1`;
      if (zebrane >= CZAS_KRZYKU) koniec(el.querySelector('.miernik'));
    }, 80);
  }, reczny);
  podepnijReczny();
}

export const ZADANIA = { wyzwanie, balony, kolejnosc, znajdz, sejf, taniec, memory, kalambury, prawda, labirynt, melodia, halas };
