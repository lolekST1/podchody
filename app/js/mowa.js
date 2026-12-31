// Synteza mowy po polsku. Głos systemowy bywa ładowany asynchronicznie,
// więc szukamy polskiego głosu przy każdym czytaniu, a nie raz na starcie.
const synteza = typeof window !== 'undefined' ? window.speechSynthesis : undefined;

export function mowaDostepna() {
  return Boolean(synteza && typeof SpeechSynthesisUtterance !== 'undefined');
}

function polskiGlos() {
  const glosy = synteza.getVoices?.() ?? [];
  return glosy.find((g) => g.lang?.toLowerCase().startsWith('pl') && g.localService)
    ?? glosy.find((g) => g.lang?.toLowerCase().startsWith('pl'))
    ?? null;
}

// Chrome na Androidzie gubi tekst wypowiedziany w tej samej chwili co cancel(), a czasem milknie na dobre.
// Dlatego przerywamy tylko trwające czytanie, po przerwaniu chwilę czekamy, a gdy głos nie ruszy,
// próbujemy raz jeszcze głosem domyślnym. Bez przerywania mówimy od razu, bo iOS wymaga tego w chwili dotknięcia.
const PRZERWA = 200;
const CZEKAJ_NA_GLOS = 4000;
let numer = 0; // każde nowe czytanie i każde przerwanie unieważnia poprzednie
let przerwanoO = -Infinity;
let ostatnia = null; // Chrome potrafi zgubić zdarzenia wypowiedzi, do której nic się nie odwołuje

const sygnal = (trwa) => document.dispatchEvent(new CustomEvent('mowa', { detail: { trwa } })); // rusza pyszczkiem maskotki

function przerwij() {
  numer += 1;
  try {
    if (!synteza.speaking && !synteza.pending) return;
    synteza.cancel();
    przerwanoO = performance.now();
  } catch { /* nic */ }
}

function powiedz(tekst, moj, ponowna = false) {
  if (moj !== numer) return;
  try {
    const w = new SpeechSynthesisUtterance(tekst);
    w.lang = 'pl-PL';
    const glos = ponowna ? null : polskiGlos();
    if (glos) w.voice = glos;
    w.rate = 0.9; // wolniej — trzylatek nie nadąża za domyślnym tempem
    w.pitch = 1.05;
    let straznik;
    const jeszczeRaz = () => {
      clearTimeout(straznik);
      if (ponowna || moj !== numer) return;
      synteza.cancel();
      setTimeout(powiedz, PRZERWA, tekst, moj, true);
    };
    w.onstart = () => { clearTimeout(straznik); if (moj === numer) sygnal(true); };
    w.onend = () => { clearTimeout(straznik); if (moj === numer) sygnal(false); };
    w.onerror = (e) => {
      clearTimeout(straznik);
      if (moj !== numer) return;
      sygnal(false);
      if (!['interrupted', 'canceled', 'not-allowed'].includes(e.error)) jeszczeRaz();
    };
    ostatnia = w;
    synteza.resume?.();
    synteza.speak(ostatnia);
    if (!ponowna) straznik = setTimeout(jeszczeRaz, CZEKAJ_NA_GLOS);
  } catch { /* przeglądarka bez mowy — tekst i tak jest na ekranie */ }
}

export function mow(tekst) {
  if (!mowaDostepna() || !tekst) return;
  przerwij();
  const moj = numer;
  const zostalo = PRZERWA - (performance.now() - przerwanoO);
  if (zostalo > 0) setTimeout(powiedz, zostalo, tekst, moj);
  else powiedz(tekst, moj);
}

export function przerwijMowe() {
  if (!synteza) return;
  przerwij();
  sygnal(false);
}
