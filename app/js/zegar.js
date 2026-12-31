// Zegar sylwestrowy: tarcza, na której wracają zdobyte uderzenia (litery hasła),
// i małe zegary do szyfru drukowanego na karcie.
const K = '#2b2118';
const punkt = (godzina, r) => {
  const a = (godzina * Math.PI) / 6;
  return [100 + Math.sin(a) * r, 100 - Math.cos(a) * r].map((v) => v.toFixed(1));
};

// litery: { godzina: znak } — zdobyte; nowa: godzina, która ma właśnie wskoczyć; srodek: tekst w środku tarczy.
export function zegarLiter(litery, { nowa = null, srodek = '' } = {}) {
  const pola = Array.from({ length: 12 }, (_, i) => i + 1).map((g) => {
    const [x, y] = punkt(g, 76);
    const znak = litery[g];
    return `<g class="zg-pole ${znak ? 'zdobyte' : ''} ${g === nowa ? 'nowe' : ''}" data-godzina="${g}" style="transform-origin:${x}px ${y}px">
      <circle cx="${x}" cy="${y}" r="17" fill="${znak ? '#ffd43b' : '#3b4183'}" stroke="${K}" stroke-width="3"/>
      <text x="${x}" y="${Number(y) + (znak ? 8 : 5)}" text-anchor="middle" font-weight="800" font-size="${znak ? 23 : 14}" fill="${znak ? K : '#aab2ec'}">${znak ?? g}</text></g>`;
  }).join('');
  const opis = Object.keys(litery).length ? `Zdobyte litery: ${Object.entries(litery).map(([g, z]) => `${z} na godzinie ${g}`).join(', ')}` : 'Zegar bez uderzeń';
  return `<svg class="zegar-liter" viewBox="0 0 200 200" role="img" aria-label="${opis}">
    <circle cx="100" cy="100" r="97" fill="#fcc419" stroke="${K}" stroke-width="4"/>
    <circle cx="100" cy="100" r="50" fill="#fffbe6" stroke="${K}" stroke-width="3"/>${pola}
    <text class="zg-srodek" x="100" y="122" text-anchor="middle" font-weight="800" font-size="64" fill="#1b1f4b">${srodek}</text></svg>`;
}

// Zwykły zegar pokazujący pełną godzinę.
export function zegarGodziny(godzina) {
  const [x, y] = punkt(godzina, 40);
  const cyfry = Array.from({ length: 12 }, (_, i) => { const [cx, cy] = punkt(i + 1, 76); return `<text x="${cx}" y="${Number(cy) + 8}" text-anchor="middle" font-weight="700" font-size="22" fill="#111">${i + 1}</text>`; }).join('');
  return `<svg viewBox="0 0 200 200" role="img" aria-label="zegar"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#111" stroke-width="7"/>${cyfry}
    <path d="M100 100 L${x} ${y}" stroke="#111" stroke-width="11" stroke-linecap="round"/><path d="M100 100 V42" stroke="#111" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="8" fill="#111"/></svg>`;
}
