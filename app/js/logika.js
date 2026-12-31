// Czysta logika gry — bez DOM, żeby dało się ją testować w Node (tests/unit).

export const TRYBY = {
  maluch: 'Maluch (3–6 lat)',
  starszak: 'Starszak (7–12 lat)',
  mieszany: 'Mieszany',
};
export const WARIANTY = { dom: 'W domu', ogrod: 'W ogrodzie' };

// Motywy wbudowane w aplikację — nowa gra wybiera z tych list (nowy motyw = nowy kod i CSS).
export const MOTYWY = {
  styl: ['tygrysy', 'pilka', 'konie', 'pandy', 'jednorozce', 'sylwester'],
  gatunek: ['tygrys', 'lis', 'kon', 'panda', 'jednorozec', 'mis'],
  pojazd: ['motor', 'pilka', 'kucyk', 'panda', 'jednorozec', 'rakieta'],
  dzwiekRuchu: ['wrrum', 'gwizdek', 'patataj', 'boing', 'magia', 'swist'],
};

// Części stacji i rodzaje zadań. Bez pola "typ" maluch dostaje obrazki, a starszak pole do wpisania.
// Zadanie „wspolne” robi cała grupa, niezależnie od trybu gry.
// Kolejność na ekranie: opowieść i narrator zapowiadają zadanie wspólne, więc ono jest pierwsze.
export const CZESCI = ['wspolne', 'maluch', 'starszak'];
export const typZadania = (czesc, z) => z?.typ ?? { maluch: 'obrazki', starszak: 'tekst' }[czesc];

const lista = (t, min = 1) => Array.isArray(t) && t.length >= min;
const calkowita = (n, min = 1) => Number.isInteger(n) && n >= min;
// Dla każdego typu: warunek poprawności i opis tego, czego brakuje.
const TYPY_ZADAN = {
  tekst: [(z) => lista(z.odpowiedzi), 'brak "odpowiedzi"'],
  wyzwanie: [(z) => lista(z.kroki) && z.kroki.every((k) => k.tekst), 'potrzebne "kroki" z polem "tekst"'],
  balony: [(z) => calkowita(z.ile), 'potrzebna liczba "ile"'],
  kolejnosc: [(z) => lista(z.elementy, 3) && z.elementy.every((e) => e.nazwa), 'potrzebne min. 3 "elementy" z polem "nazwa"'],
  znajdz: [(z) => z.cel && lista(z.tlo) && !z.tlo.includes(z.cel) && calkowita(z.ile) && calkowita(z.pola, z.ile + 1), 'potrzebne "cel", "tlo" (bez celu), "ile" i większe od niego "pola"'],
  sejf: [(z) => /^\d{2,6}$/.test(z.kod ?? '') && lista(z.wskazowki) && z.wskazowki.length === z.kod.length, 'potrzebny "kod" z cyfr i po jednej "wskazowki" na cyfrę'],
  taniec: [(z) => calkowita(z.rundy), 'potrzebna liczba "rundy"'],
  memory: [(z) => lista(z.obrazki, 2) && new Set(z.obrazki).size === z.obrazki.length, 'potrzebne min. 2 różne "obrazki"'],
  kalambury: [(z) => lista(z.hasla) && z.hasla.every((x) => x.haslo) && calkowita(z.ile) && z.ile <= z.hasla.length, 'potrzebne "hasla" i "ile" nie większe od ich liczby'],
  prawda: [(z) => lista(z.pytania) && z.pytania.every((p) => p.tekst && typeof p.prawda === 'boolean' && p.komentarz), 'każde pytanie potrzebuje "tekst", "prawda" i "komentarz"'],
  labirynt: [(z) => labiryntDoPrzejscia(z.mapa), 'z "S" na mapie musi się dać dojść do każdej gwiazdki "*" i do mety "M"'],
  melodia: [(z) => lista(z.poziomy) && z.poziomy.every((p) => calkowita(p)), 'potrzebne "poziomy"'],
  halas: [(z) => z.haslo, 'brak "haslo"'],
};

export function labiryntDoPrzejscia(mapa) {
  if (!lista(mapa) || mapa.join('').split('S').length !== 2 || mapa.join('').split('M').length !== 2) return false;
  const y0 = mapa.findIndex((w) => w.includes('S'));
  const byly = new Set();
  const kolejka = [[mapa[y0].indexOf('S'), y0]];
  while (kolejka.length) {
    const [x, y] = kolejka.pop();
    if ((mapa[y]?.[x] ?? '#') === '#' || byly.has(`${x},${y}`)) continue;
    byly.add(`${x},${y}`);
    kolejka.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  return mapa.every((w, y) => [...w].every((z, x) => !'*M'.includes(z) || byly.has(`${x},${y}`)));
}

// ł nie rozkłada się w NFD na „l + znak diakrytyczny”, więc trzeba go zamienić ręcznie.
export function normalizuj(tekst) {
  return String(tekst ?? '')
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Odległość Damerau–Levenshteina (wariant OSA): przestawienie sąsiednich liter
// („tgyrys”) liczy się jako jedna literówka, nie dwie.
export function odleglosc(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const koszt = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + koszt);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

// Krótkie słowa bez tolerancji: przy „10” albo „kot” jedna literówka to już inna odpowiedź.
export function tolerancja(dlugosc) {
  if (dlugosc <= 3) return 0;
  if (dlugosc <= 6) return 1;
  return 2;
}

// Dziecko często pisze całe zdanie („to jest tygrys”), więc oprócz całości
// porównujemy każdy fragment o tej samej liczbie słów co odpowiedź wzorcowa.
export function czyPoprawna(wpisana, odpowiedzi) {
  const w = normalizuj(wpisana);
  if (!w) return false;
  const slowa = w.split(' ');
  return odpowiedzi.some((odp) => {
    const wzor = normalizuj(odp);
    if (!wzor) return false;
    const tol = tolerancja(wzor.length);
    if (odleglosc(w, wzor) <= tol) return true;
    const ile = wzor.split(' ').length;
    for (let i = 0; i + ile <= slowa.length; i++) {
      if (odleglosc(slowa.slice(i, i + ile).join(' '), wzor) <= tol) return true;
    }
    return false;
  });
}

export function podpowiedzLiter(odpowiedzi) {
  const pierwsza = String(odpowiedzi[0] ?? '');
  return { litera: pierwsza.charAt(0).toUpperCase(), dlugosc: pierwsza.replace(/\s/g, '').length };
}

// Sprawdza plik gry i zwraca listę problemów po polsku (pusta lista = gra poprawna).
export function sprawdzGre(gra) {
  const bledy = [];
  const wymagane = (war, opis) => { if (!war) bledy.push(opis); };
  wymagane(gra && typeof gra === 'object', 'Plik gry nie jest obiektem JSON');
  if (!gra || typeof gra !== 'object') return bledy;
  wymagane(/^[a-z0-9-]+$/.test(gra.id ?? ''), 'Pole "id" musi mieć tylko małe litery, cyfry i myślniki');
  wymagane(gra.tytul, 'Brak pola "tytul"');
  wymagane(gra.motyw?.ikona, 'Brak "motyw.ikona"');
  wymagane(gra.motyw?.skarb?.tytul, 'Brak "motyw.skarb.tytul"');
  const znane = (wartosc, lista, pole) => wymagane(wartosc === undefined || lista.includes(wartosc),
    `"${pole}" = "${wartosc}" — dozwolone: ${lista.join(', ')}`);
  znane(gra.motyw?.styl, MOTYWY.styl, 'motyw.styl');
  znane(gra.motyw?.maskotka?.gatunek, MOTYWY.gatunek, 'motyw.maskotka.gatunek');
  znane(gra.motyw?.pojazd, MOTYWY.pojazd, 'motyw.pojazd');
  znane(gra.motyw?.dzwiekRuchu, MOTYWY.dzwiekRuchu, 'motyw.dzwiekRuchu');
  for (const w of Object.keys(WARIANTY)) {
    sprawdzWskazowke(gra.start?.[w], `start.${w}`, bledy);
  }
  wymagane(Array.isArray(gra.stacje) && gra.stacje.length >= 1, 'Brak listy "stacje"');
  const tokeny = new Set();
  (gra.stacje ?? []).forEach((s, i) => {
    const gdzie = `stacja ${i + 1}`;
    wymagane(s.nr === i + 1, `${gdzie}: "nr" musi wynosić ${i + 1}`);
    wymagane(/^[a-z0-9]{4,}$/.test(s.token ?? ''), `${gdzie}: "token" musi mieć min. 4 znaki (a-z, 0-9)`);
    wymagane(!tokeny.has(s.token), `${gdzie}: token powtarza się`);
    tokeny.add(s.token);
    // Zadanie wspólne wystarcza każdemu trybowi; bez niego stacja musi mieć coś i dla malucha, i dla starszaka.
    const klasyczna = !s.wspolne;
    if (klasyczna || s.maluch) sprawdzMalucha(s, gdzie, bledy);
    if (klasyczna || s.starszak) {
      wymagane(s.starszak?.zagadka, `${gdzie}: brak "starszak.zagadka"`);
      sprawdzZadanie(s.starszak, 'starszak', gdzie, bledy);
    }
    if (s.wspolne) {
      wymagane(s.wspolne.zagadka, `${gdzie}: brak "wspolne.zagadka"`);
      sprawdzZadanie(s.wspolne, 'wspolne', gdzie, bledy);
    }
    // W trybie mieszanym obie zagadki są na jednym ekranie: gdy odpowiedź jest ta sama,
    // starszak tylko przepisuje to, co maluch już wskazał obrazkiem.
    const nazwaMalucha = s.maluch?.opcje?.[s.maluch?.poprawna]?.nazwa;
    wymagane(!(nazwaMalucha && Array.isArray(s.starszak?.odpowiedzi) && czyPoprawna(nazwaMalucha, s.starszak.odpowiedzi)),
      `${gdzie}: starszak ma tę samą odpowiedź co maluch („${nazwaMalucha}”) — w trybie mieszanym to powtórka, wymyśl inną zagadkę`);
    if (gra.final) {
      wymagane(/^[A-Z]$/.test(s.litera?.znak ?? '') && calkowita(s.litera?.godzina) && s.litera.godzina <= 12, `${gdzie}: gra z hasłem końcowym potrzebuje "litera": znak i godzina 1–12`);
    }
    for (const w of Object.keys(WARIANTY)) sprawdzWskazowke(s.wskazowka?.[w], `${gdzie}: wskazowka.${w}`, bledy);
  });
  if (gra.final && !bledy.length) {
    const zZegara = Object.values(literyNaZegarze(gra, gra.stacje.length)).join('');
    wymagane(zZegara === String(gra.final.haslo ?? '').replace(/\s/g, ''), `Litery z kart dają „${zZegara}”, a hasło to „${gra.final.haslo}”`);
  }
  return bledy;
}
function sprawdzZadanie(z, czesc, gdzie, bledy) {
  const regula = TYPY_ZADAN[typZadania(czesc, z)];
  if (!regula) bledy.push(`${gdzie}: nieznany typ zadania „${z?.typ}” — dozwolone: ${Object.keys(TYPY_ZADAN).join(', ')}`);
  else if (!z || !regula[0](z)) bledy.push(`${gdzie}: ${czesc}: ${regula[1]}`);
}
function sprawdzMalucha(s, gdzie, bledy) {
  if (!s.maluch?.zagadka) bledy.push(`${gdzie}: brak "maluch.zagadka"`);
  if (typZadania('maluch', s.maluch) !== 'obrazki') { sprawdzZadanie(s.maluch, 'maluch', gdzie, bledy); return; }
  const opcje = s.maluch?.opcje ?? [];
  if (opcje.length < 3 || opcje.length > 4) bledy.push(`${gdzie}: maluch musi mieć 3–4 obrazki`);
  if (!opcje.every((o) => o.obrazek && o.nazwa)) bledy.push(`${gdzie}: każdy obrazek potrzebuje "obrazek" i "nazwa"`);
  if (!(Number.isInteger(s.maluch?.poprawna) && s.maluch.poprawna >= 0 && s.maluch.poprawna < opcje.length)) {
    bledy.push(`${gdzie}: "maluch.poprawna" musi wskazywać numer obrazka (od 0)`);
  }
}
function sprawdzWskazowke(w, gdzie, bledy) {
  if (!w) { bledy.push(`${gdzie}: brak wskazówki`); return; }
  for (const pole of ['schowek', 'obrazek', 'maluch', 'starszak']) {
    if (!w[pole]) bledy.push(`${gdzie}: brak pola "${pole}"`);
  }
}

// ---- Stan gry (postęp) ----
// aktualna = ile stacji już zaliczono; dzieci szukają karty nr aktualna + 1.

export function nowyStan({ tryb, wariant, pin, zaloga = [] }) {
  return { tryb, wariant, pin: String(pin), aktualna: 0, otwarta: null, czesci: {}, start: Date.now(), koniec: null, pominiete: [], zaloga, final: false };
}

export function ocenSkan(gra, stan, nr, token) {
  const stacja = gra.stacje.find((s) => s.nr === nr);
  if (!stacja || stacja.token !== token) return { typ: 'obca' };
  if (!stan) return { typ: 'nie-rozpoczeta' };
  if (stan.aktualna >= gra.stacje.length) return { typ: 'koniec' };
  if (nr <= stan.aktualna) return { typ: 'juz-byla', nr };
  if (nr > stan.aktualna + 1) return { typ: 'za-wczesnie', nr };
  return { typ: 'stacja', nr };
}

// Bez podanej stacji zwraca to, co wynika z samego trybu; ze stacją — tylko części, które ona naprawdę ma.
export function potrzebneCzesci(tryb, stacja) {
  const zTrybu = tryb === 'maluch' ? ['maluch'] : tryb === 'starszak' ? ['starszak'] : ['maluch', 'starszak'];
  if (!stacja) return zTrybu;
  return CZESCI.filter((c) => stacja[c] && (c === 'wspolne' || zTrybu.includes(c)));
}

// Zalicza część zagadki; zwraca true, gdy cała stacja jest rozwiązana i postęp przesunął się dalej.
export function zaliczCzesc(stan, nr, czesc, stacja) {
  if (nr !== stan.aktualna + 1) return false;
  const zrobione = new Set(stan.czesci[nr] ?? []);
  zrobione.add(czesc);
  stan.czesci[nr] = [...zrobione];
  if (potrzebneCzesci(stan.tryb, stacja).every((c) => zrobione.has(c))) {
    przesun(stan, nr);
    return true;
  }
  return false;
}

function przesun(stan, nr) {
  stan.aktualna = nr;
  stan.otwarta = null;
  stan.ostatnioRozwiazana = nr;
}

export function pominStacje(stan, liczbaStacji) {
  if (stan.aktualna >= liczbaStacji) return false;
  const nr = stan.aktualna + 1;
  stan.pominiete = [...new Set([...(stan.pominiete ?? []), nr])];
  przesun(stan, nr);
  if (stan.aktualna >= liczbaStacji) stan.koniec = Date.now();
  return true;
}

export function cofnijStacje(stan) {
  if (stan.aktualna <= 0) return false;
  delete stan.czesci[stan.aktualna];
  stan.pominiete = (stan.pominiete ?? []).filter((n) => n !== stan.aktualna);
  stan.aktualna -= 1;
  stan.otwarta = null;
  stan.ostatnioRozwiazana = stan.aktualna || null;
  stan.koniec = null;
  stan.final = false;
  return true;
}

// Wskazówka, gdzie leży karta, której dzieci teraz szukają (albo skarb po ostatniej stacji).
export function biezacaWskazowka(gra, stan) {
  if (stan.aktualna === 0) return gra.start[stan.wariant];
  return gra.stacje[stan.aktualna - 1].wskazowka[stan.wariant];
}

// ---- Załoga: każde dziecko choć raz jest kapitanem ----
export function czytajZaloge(tekst) {
  return String(tekst ?? '').split(/[,;\n]+/).map((i) => i.trim().slice(0, 30)).filter(Boolean).slice(0, 40);
}
// Dzieci mniej niż kart: kolejka się powtarza. Dzieci więcej: przy części kart jest dwoje kapitanów.
export function kapitanowie(zaloga, nr, liczbaKart) {
  if (!zaloga?.length) return [];
  if (zaloga.length <= liczbaKart) return [zaloga[(nr - 1) % zaloga.length]];
  return zaloga.filter((_, i) => i % liczbaKart === nr - 1);
}

// ---- Hasło końcowe: każda karta oddaje jedną literę na swojej godzinie ----
export function literyNaZegarze(gra, ileKart) {
  return Object.fromEntries(gra.stacje.slice(0, ileKart).filter((s) => s.litera).map((s) => [s.litera.godzina, s.litera.znak]));
}
// Małe dzieci nie czytają, więc w trybie „Maluch” gra przechodzi od razu do skarbu.
export const czekaFinal = (gra, stan) => Boolean(gra.final && stan && !stan.final && stan.tryb !== 'maluch' && stan.aktualna >= gra.stacje.length);
export const czyHaslo = (wpisane, haslo) => czyPoprawna(wpisane, [haslo]) || normalizuj(wpisane).replaceAll(' ', '') === normalizuj(haslo).replaceAll(' ', '');

export function adresKarty(baza, gra, stacja) {
  const b = baza.endsWith('/') ? baza : baza + '/';
  return `${b}?g=${encodeURIComponent(gra.id)}&s=${stacja.nr}&t=${encodeURIComponent(stacja.token)}`;
}

export function czytajAdres(adres) {
  try {
    const u = new URL(adres);
    const g = u.searchParams.get('g'), s = Number(u.searchParams.get('s')), t = u.searchParams.get('t');
    if (!g || !Number.isInteger(s) || s < 1 || !t) return null;
    return { g, s, t };
  } catch {
    return null;
  }
}
