// Wspólne klocki do rysowania postaci, które mają stawy (maskotki i pojazdy na drodze).
export const K = '#2b2118'; // kontur

// Łańcuch członów: ramię → łokieć, ogon, noga, kosmyk grzywy, szalik. Każdy człon obraca się wokół
// swojego początku i niesie następne, więc wystarczy obracać klasy `kl`. Najpierw rysujemy
// wszystkie kontury, potem wypełnienia — dzięki temu w zgięciu nie widać kreski.
// Człon: { d: ścieżka zaczynająca się w stawie, w: grubość, kolor, kl: klasa, na: dodatki na wierzchu }.
export function lancuch(czlony, kontur = 8) {
  const warstwa = (tlo) => czlony.reduceRight((dalej, c) => {
    const [x, y] = c.d.match(/-?[\d.]+/g);
    return `<g class="${c.kl}" style="transform-origin:${x}px ${y}px"><path d="${c.d}" fill="none" stroke="${tlo ? K : c.kolor}" stroke-width="${c.w + (tlo ? kontur : 0)}" stroke-linecap="round" stroke-linejoin="round"/>${tlo ? '' : c.na ?? ''}${dalej}</g>`;
  }, '');
  return warstwa(true) + warstwa(false);
}

// Grupa obracana wokół punktu (staw bez własnej kreski).
export const staw = (kl, x, y, tresc) => `<g class="${kl}" style="transform-origin:${x}px ${y}px">${tresc}</g>`;

// Zmiana klasy, która włącza albo ucina animację, bez skoku: stawy płynnie przechodzą
// z pozy, w której były, do nowego ruchu (koniec przejścia jest pusty, więc liczy się na bieżąco).
export function lagodnie(el, zmiana) {
  if (!el.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) { zmiana(); return; }
  const stawy = [...el.querySelectorAll('[class^="mk-ramie"], [class^="mk-lokiec"], .mk-glowa, .mk-gora, .mk-grzywa, .mk-grzywa2, .pj-udo, .pj-lydka, .pj-ramie, .pj-lokiec, .pj-glowa, .pj-biegacz, .pj-galop, .pj-szyja, .pj-kon-udo, .pj-kon-lydka, .pj-wlos, .pj-wlos2, .pj-szal, .pj-szal2, .pj-ogon2, .pj-ogon3, .pj-skrzydlo, .pj-ucho')]
    .map((czesc) => {
      const { rotate, translate } = getComputedStyle(czesc);
      // Od „none” Chrome nie umie przejść płynnie, stąd jawne zera.
      return [czesc, { rotate: rotate === 'none' ? '0deg' : rotate, translate: translate === 'none' ? '0px' : translate }];
    });
  zmiana();
  getComputedStyle(el.querySelector('svg')).rotate; // nowe animacje CSS muszą powstać przed przejściem, żeby je przykryło
  stawy.forEach(([czesc, poza]) => czesc.animate([poza, {}], { duration: 260, easing: 'ease-out' }));
}
