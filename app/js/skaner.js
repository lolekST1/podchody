// Skaner QR w aplikacji. Ważniejszy, niż wygląda: gdy dzieci skanują w aplikacji,
// zostają na tej samej stronie (ten sam zapis postępu, mowa działa bez dodatkowego dotknięcia).
// BarcodeDetector jest szybki, ale go nie ma w Safari i Firefoksie — wtedy jsQR.
// Na Androidzie bez usług Google (Huawei) istnieje, lecz zgłasza błąd albo milczy: wtedy też jsQR.
const $skaner = document.getElementById('skaner');
const $wideo = document.getElementById('skaner-wideo');
const $info = document.getElementById('skaner-info');
const $zamknij = document.getElementById('skaner-zamknij');

// jsQR waży ćwierć megabajta, więc dociągamy go dopiero tam, gdzie brakuje BarcodeDetector
// (service worker i tak trzyma go offline). Po błędzie następna próba zaczyna od nowa.
let jsQR = null;
function wczytajJsQR() {
  jsQR ??= new Promise((ok, blad) => {
    const s = document.createElement('script');
    s.src = 'vendor/jsQR.js';
    s.onload = () => ok(window.jsQR);
    s.onerror = () => { s.remove(); jsQR = null; blad(new Error('jsQR')); };
    document.head.append(s);
  });
  return jsQR;
}

let strumien = null;
// Każde otwarcie i zamknięcie zmienia numer. Kto czekał na aparat albo czytnik i wraca
// ze starym numerem, sprząta po sobie i nie rusza nowszego skanera.
let sesja = 0;

function zamknij() {
  sesja += 1;
  strumien?.getTracks().forEach((t) => t.stop());
  strumien = null;
  $wideo.srcObject = null;
  $skaner.hidden = true;
}
$zamknij.addEventListener('click', zamknij);

const zLimitem = (obietnica, ms) => Promise.race([
  obietnica, new Promise((_, blad) => setTimeout(() => blad(new Error('limit czasu')), ms)),
]);
const CIERPLIWOSC = 3000; // tyle czekamy na wbudowany czytnik, zanim zastąpi go jsQR

async function detektor() {
  if ('BarcodeDetector' in window) {
    try {
      const formaty = await zLimitem(window.BarcodeDetector.getSupportedFormats(), CIERPLIWOSC);
      if (formaty.includes('qr_code')) {
        const d = new window.BarcodeDetector({ formats: ['qr_code'] });
        const start = Date.now();
        let zapas = null;
        return async (zrodlo) => {
          if (zapas) return zapas(zrodlo);
          let tekst = null;
          let zawiodl = false;
          try { tekst = (await zLimitem(d.detect(zrodlo), CIERPLIWOSC))[0]?.rawValue ?? null; } catch { zawiodl = true; }
          if (tekst) return tekst;
          if (zawiodl || Date.now() - start > CIERPLIWOSC) zapas = await czytnikJsQR();
          return null;
        };
      }
    } catch { /* spadamy do jsQR */ }
  }
  return czytnikJsQR();
}

async function czytnikJsQR() {
  const odczytaj = await wczytajJsQR();
  const plotno = document.createElement('canvas');
  const ctx = plotno.getContext('2d', { willReadFrequently: true });
  return async (zrodlo) => {
    const w = zrodlo.videoWidth, hh = zrodlo.videoHeight;
    if (!w || !hh) return null;
    const skala = Math.min(1, 640 / Math.max(w, hh)); // mniejsza klatka = płynniej na starszych telefonach
    plotno.width = Math.round(w * skala);
    plotno.height = Math.round(hh * skala);
    ctx.drawImage(zrodlo, 0, 0, plotno.width, plotno.height);
    const obraz = ctx.getImageData(0, 0, plotno.width, plotno.height);
    return odczytaj(obraz.data, obraz.width, obraz.height, { inversionAttempts: 'dontInvert' })?.data ?? null;
  };
}

export async function otworzSkaner(poOdczycie) {
  zamknij();
  const moja = sesja;
  $skaner.hidden = false;
  $info.textContent = 'Włączam aparat…';
  try {
    const nowy = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    if (moja !== sesja) { nowy.getTracks().forEach((t) => t.stop()); return; }
    strumien = nowy;
  } catch {
    if (moja !== sesja) return;
    $info.textContent = 'Nie mogę włączyć aparatu. Zamknij to okno i zeskanuj kartę zwykłym aparatem telefonu.';
    return;
  }
  $wideo.srcObject = strumien;
  await $wideo.play().catch(() => {});
  let czytaj;
  try { czytaj = await detektor(); } catch {
    if (moja !== sesja) return;
    zamknij();
    $skaner.hidden = false;
    $info.textContent = 'Nie mogę włączyć czytnika kodów. Zamknij to okno i zeskanuj kartę zwykłym aparatem telefonu.';
    return;
  }
  if (moja !== sesja) return; // zamknięty, zanim czytnik się wczytał
  $info.textContent = 'Wyceluj w kod na karcie';
  let zly = '';
  const petla = async () => {
    if (moja !== sesja) return;
    let tekst = null;
    try { tekst = await czytaj($wideo); } catch { /* klatka nieczytelna */ }
    if (tekst && moja === sesja && tekst !== zly) {
      if (poOdczycie(tekst)) { zamknij(); return; }
      // Cudzy kod: zostajemy w skanerze i ignorujemy go, dopóki nie pojawi się inny.
      zly = tekst;
      $info.textContent = 'To nie jest karta z tej gry. Spróbuj inną!';
    }
    setTimeout(petla, 150);
  };
  petla();
}
