// Własne obrazki zagadek i wskazówek. Pliki gier nadal zapisują je jako emoji (wygodne do edycji),
// a tutaj każde emoji ma rysunek w stylu maskotek — na każdym telefonie wygląda tak samo.
// Emoji bez rysunku pokazuje się jak dawniej, więc nowa gra zadziała od razu.

const K = '#2b2118'; // kontur, ten sam co w maskotkach
const BEZ = 'stroke="none"';

const kolo = (x, y, r, f = 'none', a = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`;
const elipsa = (x, y, rx, ry, f = 'none', a = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${a}/>`;
const ksztalt = (d, f = 'none', a = '') => `<path d="${d}" fill="${f}" ${a}/>`;
const prost = (x, y, w, h, r, f, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const linia = (d, w = 3, k = K) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}"/>`;
const lustro = (s) => `${s}<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;
const obrot = (kat, s, x = 50, y = 50) => `<g transform="rotate(${kat} ${x} ${y})">${s}</g>`;
const blik = (x, y, rx = 9, ry = 5, kat = -35) => elipsa(x, y, rx, ry, '#fff', `${BEZ} opacity=".5" transform="rotate(${kat} ${x} ${y})"`);
const cien = (d) => ksztalt(d, '#000', `${BEZ} opacity=".12"`);
const oczy = (y = 48, dx = 14, r = 4.5) => [50 - dx, 50 + dx].map((x) => kolo(x, y, r, K, BEZ) + kolo(x + 1.5, y - 1.7, r * 0.35, '#fff', BEZ)).join('');
const usmiech = (y, s = 7) => linia(`M${50 - s} ${y} q${s} ${s * 0.9} ${s * 2} 0`);
const rumience = (y, dx = 24) => [50 - dx, 50 + dx].map((x) => kolo(x, y, 5, '#ff8787', `${BEZ} opacity=".5"`)).join('');

const TECZA = ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa'];

// Głowa kucyka z przodu; jednorożec to ten sam rysunek z rogiem i tęczową grzywą.
function glowaKonia({ futro, pysk, grzywa, rog = '' }) {
  const [a, b, c] = grzywa;
  return lustro(ksztalt('M32 34 L28 8 L46 24 Z', futro))
    + ksztalt('M34 18 Q8 26 14 58 Q16 74 24 80 Q34 60 32 34 Z', a) + linia('M22 34 Q18 52 24 66', 3, b)
    + ksztalt('M66 18 Q92 26 86 58 Q84 74 76 80 Q66 60 68 34 Z', c) + linia('M78 34 Q82 52 76 66', 3, b)
    + ksztalt('M28 40 Q28 20 50 20 Q72 20 72 40 Q72 56 68 64 L32 64 Q28 56 28 40 Z', futro)
    + elipsa(50, 74, 25, 18, pysk) + elipsa(41, 70, 2.8, 4, K, BEZ) + elipsa(59, 70, 2.8, 4, K, BEZ) + usmiech(80)
    + oczy(46, 12) + rumience(58, 19) + rog
    + ksztalt('M36 24 Q44 10 56 16 Q66 18 66 30 Q56 26 50 36 Q46 26 36 24 Z', b);
}

function kwiat(platek, srodek, ile = 8) {
  return linia('M50 56 Q54 76 50 94', 5, '#2f9e44') + ksztalt('M51 80 Q66 64 78 72 Q70 86 51 86 Z', '#51cf66')
    + Array.from({ length: ile }, (_, i) => obrot((360 / ile) * i, elipsa(50, 18, 9.5, 15, platek), 50, 38)).join('') + kolo(50, 38, 12, srodek) + blik(46, 34, 4, 2.5);
}

const RYSUNKI = {
  // ---------- Zwierzęta ----------
  '🐮': lustro(ksztalt('M32 28 Q20 22 20 8 Q34 8 40 22 Z', '#ffe8cc') + obrot(-14, elipsa(15, 40, 13, 8, '#fff') + elipsa(16, 41, 7, 4, '#ffc9c9', BEZ), 15, 40))
    + ksztalt('M24 38 Q26 18 50 18 Q74 18 76 38 Q80 60 72 76 Q50 90 28 76 Q20 60 24 38 Z', '#fff')
    + ksztalt('M25 36 Q28 19 47 18 Q50 42 38 56 Q28 60 23 52 Q22 44 25 36 Z', '#495057', BEZ)
    + elipsa(50, 74, 28, 17, '#ffc9c9') + elipsa(40, 71, 3.2, 4.5, K, BEZ) + elipsa(60, 71, 3.2, 4.5, K, BEZ) + usmiech(80)
    + [36, 64].map((x) => kolo(x, 46, 6.5, '#fff', BEZ) + kolo(x, 47, 4.5, K, BEZ) + kolo(x + 1.5, 45, 1.5, '#fff', BEZ)).join(''),
  '🐯': lustro(kolo(22, 26, 13, '#f08c00') + kolo(22, 26, 6, '#ffc9b9', BEZ)) + elipsa(50, 54, 41, 36, '#ff922b')
    + cien('M12 64 Q50 108 88 64 Q80 90 50 90 Q20 90 12 64 Z')
    + linia('M50 19 V32 M40 21 L42 31 M60 21 L58 31', 4.5) + lustro(linia('M10 48 H20 M11 58 H20 M16 68 H23', 4.5))
    + elipsa(50, 68, 20, 14, '#fff8f0', BEZ) + ksztalt('M43 60 H57 L50 67 Z', '#e64980') + linia('M50 67 V71 M50 71 Q45 77 39 72 M50 71 Q55 77 61 72') + oczy(48, 16, 5.5) + rumience(62, 28),
  '🐷': lustro(ksztalt('M20 36 L18 12 Q34 12 42 24 Z', '#f783ac')) + elipsa(50, 54, 40, 36, '#ffa8c5') + cien('M13 64 Q50 108 87 64 Q78 90 50 90 Q22 90 13 64 Z')
    + elipsa(50, 62, 19, 13, '#f783ac') + elipsa(43, 62, 3.4, 5, K, BEZ) + elipsa(57, 62, 3.4, 5, K, BEZ) + usmiech(79) + oczy(44, 18, 5) + rumience(62, 30) + blik(32, 30),
  '🐸': elipsa(50, 60, 42, 30, '#69db7c') + lustro(kolo(28, 28, 15, '#69db7c') + kolo(28, 28, 9.5, '#fff') + kolo(30, 29, 5.5, K, BEZ) + kolo(32, 27, 1.8, '#fff', BEZ))
    + ksztalt('M20 66 Q50 98 80 66 Q50 74 20 66 Z', '#d8f5a2', BEZ) + linia('M20 62 Q50 84 80 62', 4) + kolo(45, 52, 1.8, K, BEZ) + kolo(55, 52, 1.8, K, BEZ) + rumience(58, 34),
  '🐼': lustro(kolo(20, 24, 13, K)) + elipsa(50, 54, 41, 36, '#fff') + cien('M12 64 Q50 108 88 64 Q80 90 50 90 Q20 90 12 64 Z')
    + lustro(elipsa(33, 50, 11, 14, K, `${BEZ} transform="rotate(24 33 50)"`)) + [35, 65].map((x) => kolo(x, 49, 5.5, '#fff', BEZ) + kolo(x, 50, 3.4, K, BEZ)).join('')
    + elipsa(50, 64, 6.5, 4.5, K, BEZ) + linia('M50 68 V72 M50 72 Q45 78 40 73 M50 72 Q55 78 60 73'),
  '🐴': glowaKonia({ futro: '#c47a3f', pysk: '#f6dcc0', grzywa: ['#5c2d12', '#7a4526', '#5c2d12'] }),
  '🦄': glowaKonia({ futro: '#fff', pysk: '#fcc2d7', grzywa: ['#ff8787', '#ffd43b', '#74c0fc'],
    rog: ksztalt('M42 24 L50 -4 L58 24 Z', '#fcc419') + linia('M45 14 L54 10 M47 6 L52 3', 2.5, '#e67700') }),
  '🐔': ksztalt('M10 44 Q2 26 16 24 Q24 34 34 44 Z', '#e67700') + linia('M44 84 V94 M37 95 H51 M60 84 V94 M53 95 H67', 4, '#f08c00')
    + ksztalt('M12 46 Q34 52 48 40 Q50 18 68 18 Q84 20 82 42 Q88 86 50 86 Q16 84 12 46 Z', '#fff') + ksztalt('M30 56 Q44 48 58 58 Q54 74 40 74 Q30 70 30 56 Z', '#ffe8cc')
    + ksztalt('M56 20 Q54 6 62 10 Q66 2 71 10 Q80 6 78 20 Q68 14 56 20 Z', '#fa5252') + ksztalt('M82 32 L96 38 L82 44 Z', '#fcc419') + elipsa(82, 50, 4.5, 6.5, '#fa5252') + kolo(71, 32, 4, K, BEZ) + kolo(72.5, 30.5, 1.3, '#fff', BEZ),
  '🐟': ksztalt('M66 50 Q80 26 95 24 Q88 50 95 76 Q80 74 66 50 Z', '#1c7ed6') + ksztalt('M34 28 Q48 10 62 32 Z M38 74 Q48 90 58 70 Z', '#1c7ed6') + ksztalt('M5 52 Q22 24 48 26 Q68 30 76 50 Q66 74 46 76 Q20 76 5 52 Z', '#4dabf7')
    + linia('M34 32 Q44 50 34 70', 3) + linia('M48 42 q6 5 0 11 M58 46 q5 5 0 10', 3, '#1864ab') + kolo(21, 46, 6, '#fff') + kolo(20, 46, 2.8, K, BEZ) + linia('M9 58 Q15 62 20 59') + blik(46, 34),
  '🧸': lustro(kolo(29, 17, 10, '#c98a4b') + kolo(29, 17, 4.5, '#ffe8cc', BEZ) + elipsa(20, 60, 10, 15, '#c98a4b', 'transform="rotate(28 20 60)"') + elipsa(28, 86, 14, 11, '#c98a4b') + elipsa(27, 87, 7, 5.5, '#ffe8cc', BEZ))
    + elipsa(50, 70, 25, 23, '#c98a4b') + elipsa(50, 72, 14, 14, '#ffe8cc', BEZ) + elipsa(50, 32, 28, 24, '#c98a4b') + elipsa(50, 41, 12, 9, '#ffe8cc', BEZ) + elipsa(50, 37, 4.5, 3.2, K, BEZ) + usmiech(42, 4) + oczy(29, 11, 3.6),

  // ---------- Owoce, warzywa, jedzenie ----------
  '🍎': linia('M50 28 Q50 14 58 6', 5, '#7a4526') + ksztalt('M54 20 Q64 4 82 12 Q74 28 54 20 Z', '#51cf66') + ksztalt('M50 28 Q34 16 18 30 Q6 50 22 78 Q34 96 50 88 Q66 96 78 78 Q94 50 82 30 Q66 16 50 28 Z', '#fa5252') + cien('M82 30 Q94 50 78 78 Q66 96 50 88 Q80 78 82 30 Z') + blik(27, 42, 11, 6, -60),
  '🍌': ksztalt('M18 14 Q24 8 30 14 Q30 58 84 64 Q94 68 90 76 Q74 96 44 82 Q14 64 18 14 Z', '#ffd43b') + linia('M25 24 Q26 66 80 72', 3, '#e8a200') + ksztalt('M18 14 Q24 8 30 14 L29 23 L18 23 Z', '#7a4526') + ksztalt('M84 64 Q94 68 90 76 L84 78 Z', '#7a4526'),
  '🍊': kolo(50, 56, 38, '#ff922b') + cien('M87 48 Q90 88 52 94 Q26 94 16 74 Q60 90 87 48 Z') + ksztalt('M50 22 Q58 4 80 8 Q74 26 50 22 Z', '#40c057') + kolo(50, 24, 4, '#2b8a3e') + [[36, 62], [58, 72], [66, 52], [48, 48]].map(([x, y]) => kolo(x, y, 1.8, '#d9630a', BEZ)).join('') + blik(29, 42, 11, 6),
  '🍓': ksztalt('M16 36 Q50 16 84 36 Q86 70 50 96 Q14 70 16 36 Z', '#fa5252') + [[34, 46], [50, 50], [66, 46], [40, 62], [60, 62], [50, 76]].map(([x, y]) => elipsa(x, y, 2, 3.2, '#ffe066', BEZ)).join('') + ksztalt('M50 26 L30 40 Q24 32 14 32 Q24 18 40 20 Q42 8 50 4 Q58 8 60 20 Q76 18 86 32 Q76 32 70 40 Z', '#40c057'),
  '🍋': obrot(-25, ksztalt('M8 52 Q14 44 22 40 Q50 14 78 40 Q86 44 92 52 Q86 60 78 64 Q50 90 22 64 Q14 60 8 52 Z', '#ffe066') + cien('M78 64 Q50 90 22 64 Q54 74 80 42 Q88 54 78 64 Z') + blik(38, 38, 12, 5, -15)),
  '🍇': linia('M50 26 Q48 12 56 5', 5, '#7a4526') + ksztalt('M54 18 Q70 2 88 14 Q80 30 54 24 Z', '#51cf66') + [[24, 34], [42, 32], [60, 32], [77, 36], [32, 50], [50, 50], [68, 52], [41, 67], [59, 68], [50, 84]].map(([x, y]) => kolo(x, y, 11, '#9775fa') + blik(x - 3, y - 4, 3.5, 2.2)).join(''),
  '🥕': ksztalt('M54 34 Q44 14 52 4 Q60 10 60 24 Q70 6 82 8 Q82 20 68 30 Q84 26 94 36 Q84 46 66 44 Z', '#51cf66') + ksztalt('M50 32 Q66 34 70 50 Q56 78 10 94 Q6 94 7 88 Q24 44 50 32 Z', '#ff922b') + linia('M40 42 L49 50 M29 58 L38 66 M56 58 L48 52', 3, '#d9630a') + blik(35, 52, 9, 3.5, -52),
  '🥦': ksztalt('M40 56 L36 86 Q50 96 64 86 L60 56 Z', '#b2f2bb') + linia('M50 66 V80', 3, '#69db7c') + kolo(26, 46, 18, '#37b24d') + kolo(74, 46, 18, '#37b24d') + kolo(50, 28, 22, '#40c057') + kolo(50, 52, 16, '#40c057', BEZ) + linia('M36 58 Q50 70 64 58 M40 30 q6 -8 12 -2 M18 44 q5 -6 10 -1 M68 42 q5 -6 10 -1', 3),
  '🥒': obrot(-38, prost(4, 34, 92, 33, 16, '#51cf66') + linia('M16 45 H40 M52 45 H80 M22 57 H56 M68 57 H84', 3, '#2b8a3e') + [[30, 51], [47, 51], [64, 51], [80, 50]].map(([x, y]) => kolo(x, y, 1.8, '#d8f5a2', BEZ)).join('')),
  '🌰': ksztalt('M50 8 Q58 20 76 30 Q94 44 88 66 L12 66 Q6 44 24 30 Q42 20 50 8 Z', '#8a4b22') + ksztalt('M12 64 Q50 54 88 64 Q84 92 50 92 Q16 92 12 64 Z', '#e0b184') + blik(32, 42, 11, 5, -45),
  '🥩': ksztalt('M14 58 Q8 30 34 22 Q60 6 82 26 Q100 48 82 72 Q62 94 42 84 Q18 80 14 58 Z', '#fff5f5') + ksztalt('M22 56 Q18 36 38 30 Q58 16 76 32 Q88 48 75 66 Q60 82 44 76 Q26 72 22 56 Z', '#f06565', BEZ) + kolo(60, 44, 10, '#fff') + kolo(60, 44, 4, '#ffd8a8', BEZ) + linia('M32 50 Q40 46 44 54 M42 66 Q52 60 60 66', 3.5, '#ffc9c9'),
  '🍕': ksztalt('M8 26 Q50 2 92 26 L50 96 Z', '#ffd43b') + ksztalt('M8 26 Q50 2 92 26 L87 36 Q50 14 13 36 Z', '#d9914a') + kolo(38, 42, 8, '#fa5252') + kolo(62, 44, 8, '#fa5252') + kolo(50, 66, 7.5, '#fa5252') + ksztalt('M48 32 q6 -4 8 2 q-4 4 -8 -2 Z M46 54 q-5 -3 -7 2 q3 4 7 -2 Z', '#40c057', 'stroke-width="2.5"'),
  '🍫': obrot(12, prost(22, 6, 56, 86, 6, '#8a4b22') + [16, 34].map((y) => [30, 53].map((x) => prost(x, y, 17, 13, 2, '#a9673a', 'stroke-width="3"')).join('')).join('') + ksztalt('M18 54 L28 49 L38 54 L48 49 L58 54 L68 49 L82 54 V94 H18 Z', '#fa5252') + prost(18, 68, 64, 12, 0, '#ffd43b')),
  '🍭': linia('M50 58 V96', 9) + linia('M50 58 V95', 4, '#fff') + kolo(50, 34, 30, '#f783ac') + linia('M50 34 Q58 30 57 39 Q50 48 40 41 Q32 28 45 19 Q62 12 71 28 Q76 46 62 56', 6, '#fff') + blik(34, 20, 8, 4),
  '🧁': ksztalt('M22 54 H78 L70 92 Q50 98 30 92 Z', '#74c0fc') + linia('M37 58 L41 92 M50 58 V94 M63 58 L59 92', 3, '#1c7ed6') + ksztalt('M16 56 Q8 40 26 36 Q26 20 44 20 Q50 8 58 20 Q76 20 74 36 Q92 40 84 56 Q50 66 16 56 Z', '#fcc2d7') + kolo(51, 12, 8, '#fa5252') + [[32, 44, '#ffd43b'], [48, 34, '#69db7c'], [64, 46, '#4dabf7'], [48, 52, '#9775fa']].map(([x, y, f]) => prost(x, y, 8, 4, 2, f, BEZ)).join(''),
  '🎂': elipsa(50, 88, 44, 7, '#dee2e6') + prost(14, 50, 72, 36, 7, '#fcc2d7') + ksztalt('M14 58 V54 Q14 46 24 46 H76 Q86 46 86 54 V58 Q80 70 74 60 Q66 74 58 60 Q50 74 42 60 Q34 74 26 60 Q20 70 14 58 Z', '#fff') + [[30, '#4dabf7'], [50, '#69db7c'], [70, '#ff922b']].map(([x, f]) => prost(x - 4, 26, 8, 21, 2, f) + ksztalt(`M${x} 6 Q${x + 9} 17 ${x} 24 Q${x - 9} 17 ${x} 6 Z`, '#ffd43b', 'stroke-width="3"')).join('') + [26, 42, 58, 74].map((x) => kolo(x, 78, 3, '#e64980', BEZ)).join(''),

  // ---------- Rośliny, pogoda, przyroda ----------
  '🌳': ksztalt('M42 56 L38 94 H62 L58 56 Z', '#a9673a') + ksztalt('M22 66 Q2 60 10 42 Q8 24 28 22 Q38 2 58 8 Q78 8 78 26 Q98 32 90 50 Q92 68 72 66 Q50 78 22 66 Z', '#51cf66') + cien('M90 50 Q92 68 72 66 Q50 78 22 66 Q66 66 78 26 Q98 32 90 50 Z') + linia('M30 36 q6 -8 13 -2 M54 28 q7 -6 13 1 M34 54 q8 -6 14 0', 3, '#2b8a3e'),
  '🌴': ksztalt('M46 38 Q38 66 40 92 H56 Q52 66 56 38 Z', '#c98a4b') + linia('M43 54 H53 M41 66 H52 M41 79 H53', 3, '#7a4526') + ksztalt('M50 34 Q26 14 6 36 Q26 32 32 42 Q16 46 14 64 Q32 44 50 38 Z', '#40c057') + ksztalt('M50 34 Q74 14 94 36 Q74 32 68 42 Q84 46 86 64 Q68 44 50 38 Z', '#51cf66') + ksztalt('M50 36 Q36 16 48 3 Q66 12 50 36 Z', '#69db7c') + kolo(43, 42, 6, '#a9673a') + kolo(56, 43, 6, '#a9673a') + elipsa(48, 93, 32, 5, '#ffe066'),
  '🌷': linia('M50 50 V94', 6, '#2f9e44') + lustro(ksztalt('M50 92 Q20 86 20 54 Q42 62 50 92 Z', '#51cf66')) + ksztalt('M24 14 L38 26 L50 6 L62 26 L76 14 Q84 54 50 56 Q16 54 24 14 Z', '#f06595') + linia('M38 26 Q38 42 50 54 M62 26 Q62 42 50 54', 3),
  '🌼': kwiat('#fff', '#fcc419'),
  '🌿': linia('M50 96 Q48 50 54 10', 5, '#2b8a3e') + [[50, 80], [49, 58], [51, 38]].map(([x, y]) => ksztalt(`M${x} ${y} Q${x - 14} ${y - 24} ${x - 38} ${y - 16} Q${x - 28} ${y + 4} ${x} ${y} Z`, '#51cf66') + ksztalt(`M${x} ${y - 6} Q${x + 14} ${y - 30} ${x + 38} ${y - 22} Q${x + 28} ${y - 2} ${x} ${y - 6} Z`, '#69db7c')).join('') + ksztalt('M54 24 Q40 12 54 0 Q68 12 54 24 Z', '#8ce99a'),
  '🌱': ksztalt('M10 92 Q14 70 50 70 Q86 70 90 92 Z', '#8a4b22') + linia('M50 74 Q52 56 50 40', 6, '#2f9e44') + ksztalt('M50 46 Q46 16 10 16 Q12 48 50 46 Z', '#69db7c') + ksztalt('M50 42 Q54 8 90 8 Q90 42 50 42 Z', '#40c057') + kolo(28, 84, 2.5, '#c98a4b', BEZ) + kolo(68, 82, 2.5, '#c98a4b', BEZ),
  '🌊': ksztalt('M4 62 Q12 14 52 10 Q86 10 88 42 Q74 26 60 38 Q50 52 66 62 Q80 68 96 60 V94 H4 Z', '#339af0') + ksztalt('M52 10 Q86 10 88 42 Q74 26 60 38 Q50 30 38 36 Q36 18 52 10 Z', '#fff') + linia('M14 72 q9 -7 18 0 t18 0 t18 0 t18 0 M20 84 q9 -6 18 0 t18 0 t18 0', 4, '#d0ebff'),
  '☀': Array.from({ length: 8 }, (_, i) => obrot(i * 45, ksztalt('M41 22 L50 2 L59 22 Z', '#ff922b'))).join('') + kolo(50, 50, 27, '#ffd43b') + oczy(47, 10, 3.6) + usmiech(56, 8) + rumience(56, 17),
  '🌙': ksztalt('M62 6 Q24 10 22 50 Q24 90 66 94 Q82 92 90 78 Q54 80 52 48 Q52 20 74 10 Q68 6 62 6 Z', '#ffe066') + kolo(36, 48, 3.8, K, BEZ) + linia('M36 62 Q42 68 48 64') + kolo(34, 60, 4, '#ff8787', `${BEZ} opacity=".5"`),
  '🌈': TECZA.map((f, i) => ksztalt(`M${6 + i * 5.5} 74 A${44 - i * 5.5} ${50 - i * 5.5} 0 0 1 ${94 - i * 5.5} 74`, 'none', `stroke="${f}" stroke-width="6" stroke-linecap="butt"`)).join('') + linia('M3 74 A47 53 0 0 1 97 74 M37 74 A13 19 0 0 1 63 74', 3.5) + lustro(ksztalt('M6 88 Q-2 76 8 72 Q12 60 24 66 Q38 62 40 76 Q44 88 34 88 Z', '#fff')),
  '💧': ksztalt('M50 4 Q84 46 82 64 Q78 94 50 94 Q22 94 18 64 Q16 46 50 4 Z', '#4dabf7') + ksztalt('M30 62 Q32 80 46 84', 'none', 'stroke="#fff" stroke-width="6"') + blik(42, 34, 7, 3.5, -60),
  '🔥': ksztalt('M52 4 Q58 22 74 34 Q92 54 80 76 Q70 94 50 94 Q28 94 20 76 Q12 56 28 40 Q32 50 38 50 Q34 22 52 4 Z', '#ff6b35') + ksztalt('M52 42 Q56 54 64 62 Q72 78 60 86 Q50 92 40 86 Q28 76 38 62 Q42 66 46 64 Q44 52 52 42 Z', '#ffd43b'),
  '🧊': ksztalt('M50 6 L88 26 V72 L50 94 L12 72 V26 Z', '#a5d8ff') + ksztalt('M50 6 L88 26 L50 48 L12 26 Z', '#e7f5ff') + linia('M50 48 V94') + linia('M22 42 V58 M62 60 L74 53', 5, '#fff'),
  '🪨': ksztalt('M8 82 Q6 60 24 48 Q32 24 54 24 Q76 26 82 50 Q96 62 92 82 Q50 92 8 82 Z', '#adb5bd') + cien('M82 50 Q96 62 92 82 Q50 92 8 82 Q62 80 66 28 Q78 36 82 50 Z') + linia('M38 42 L46 54 L40 64 M66 60 L74 66', 3, '#6c757d') + blik(36, 40, 8, 4),
  '⭐': ksztalt('M50 5 L63 35 L96 38 L71 60 L79 92 L50 75 L21 92 L29 60 L4 38 L37 35 Z', '#ffd43b') + oczy(50, 9, 3.6) + usmiech(58, 6) + rumience(58, 16) + blik(43, 26, 6, 3, -65),
  '⛄': kolo(50, 70, 26, '#fff') + kolo(50, 38, 19, '#fff') + linia('M25 64 L8 50 M10 58 L8 50 L16 48 M75 64 L92 50 M90 58 L92 50 L84 48', 4, '#7a4526') + ksztalt('M50 40 L68 45 L50 48 Z', '#ff922b', 'stroke-width="3"') + oczy(34, 7, 3) + ksztalt('M33 52 Q50 62 67 52 L68 60 Q50 70 32 60 Z M58 62 L68 60 L70 78 H60 Z', '#fa5252') + prost(36, 4, 28, 17, 2, '#495057') + linia('M29 22 H71', 7) + kolo(47, 74, 2.8, K, BEZ) + kolo(47, 84, 2.8, K, BEZ),

  // ---------- Dom ----------
  '🛋': prost(10, 24, 80, 44, 13, '#4dabf7') + linia('M50 28 V54', 3) + prost(16, 50, 68, 22, 7, '#74c0fc') + linia('M50 52 V70', 3) + lustro(prost(3, 40, 19, 38, 9, '#339af0') + prost(11, 78, 8, 11, 2, '#7a4526')) + obrot(-10, prost(26, 36, 21, 19, 5, '#ffd43b'), 36, 45),
  '🚪': prost(14, 4, 72, 90, 4, '#ffe8cc') + prost(22, 11, 56, 83, 2, '#c47a3f') + prost(31, 20, 38, 24, 3, '#a5d8ff') + linia('M50 20 V44', 3) + prost(31, 54, 38, 30, 3, '#a9673a') + kolo(70, 50, 4.5, '#ffd43b') + linia('M8 95 H92', 6),
  '🛁': linia('M76 46 V22 Q76 12 66 12 Q58 12 58 22', 9) + linia('M76 46 V22 Q76 12 66 12 Q58 12 58 22', 4, '#ced4da') + lustro(linia('M25 82 L20 93', 7)) + kolo(24, 38, 9, '#e7f5ff') + kolo(40, 34, 12, '#e7f5ff') + kolo(56, 40, 8, '#e7f5ff') + kolo(34, 14, 5, '#d0ebff') + prost(4, 44, 92, 11, 5, '#fff') + ksztalt('M10 55 H90 Q88 84 68 84 H32 Q12 84 10 55 Z', '#74c0fc') + blik(27, 66, 9, 4, 30),
  '🧺': linia('M22 46 Q26 8 50 8 Q74 8 78 46', 9) + linia('M22 46 Q26 8 50 8 Q74 8 78 46', 4, '#e0a96d') + ksztalt('M18 46 Q26 26 40 36 Q52 22 62 36 Q76 28 82 46 Z', '#74c0fc') + ksztalt('M12 46 H88 L80 92 H20 Z', '#e0a96d') + linia('M15 60 H85 M18 75 H82 M34 48 L38 90 M50 48 V90 M66 48 L62 90', 3, '#8a5a2b') + prost(8, 41, 84, 11, 5, '#c98a4b'),
  '🪑': prost(24, 4, 52, 46, 7, '#e0a96d') + linia('M38 12 V42 M50 12 V42 M62 12 V42', 4, '#8a4b22') + ksztalt('M22 62 L18 95 H28 L32 62 Z M78 62 L82 95 H72 L68 62 Z', '#c47a3f') + ksztalt('M20 50 H80 L88 64 H12 Z', '#fa5252'),
  '🪣': linia('M16 34 Q50 -14 84 34', 5, '#6c757d') + ksztalt('M14 34 H86 L76 92 Q50 98 24 92 Z', '#4dabf7') + elipsa(50, 34, 36, 9, '#1c7ed6') + linia('M19 58 Q50 68 81 58', 4, '#1864ab') + blik(30, 74, 9, 3.5, 78),
  '🛏': linia('M8 20 V90 M92 48 V90', 9) + linia('M8 20 V90 M92 48 V90', 4, '#c47a3f') + prost(8, 58, 84, 20, 3, '#c47a3f') + prost(14, 38, 28, 18, 8, '#fff') + ksztalt('M34 62 Q36 40 54 42 H84 Q92 42 92 54 V68 H34 Z', '#9775fa') + linia('M34 60 Q46 52 48 43', 3) + ksztalt('M70 48 l2.5 5 5.5 .8 -4 4 1 5.4 -5 -2.6 -5 2.6 1 -5.4 -4 -4 5.5 -.8 Z', '#ffe066', BEZ),
  '🪟': prost(10, 8, 80, 78, 4, '#fff') + prost(18, 16, 64, 62, 2, '#a5d8ff') + kolo(64, 32, 8, '#ffe066', BEZ) + ksztalt('M18 78 V64 Q34 50 50 64 Q66 52 82 64 V78 Z', '#69db7c', BEZ) + linia('M50 16 V78 M18 46 H82', 5) + lustro(ksztalt('M8 6 H34 Q32 46 10 70 Z', '#f783ac') + linia('M18 8 Q18 34 11 56', 2.5)) + prost(4, 3, 92, 8, 4, '#c47a3f') + prost(5, 86, 90, 9, 3, '#fff'),
  '🎁': prost(14, 42, 72, 50, 5, '#ffd43b') + prost(8, 28, 84, 19, 5, '#ffe066') + prost(41, 28, 18, 64, 0, '#fa5252') + lustro(ksztalt('M50 27 Q36 2 20 10 Q14 28 50 27 Z', '#fa5252') + elipsa(32, 18, 5, 3.5, '#c92a2a', BEZ)) + kolo(50, 26, 7, '#fa5252'),
  '🏆': lustro(ksztalt('M26 18 H8 Q8 48 34 50 V40 Q19 38 18 27 H26 Z', '#fcc419')) + ksztalt('M24 8 H76 Q78 60 50 62 Q22 60 24 8 Z', '#ffd43b') + ksztalt('M44 60 H56 L60 78 H40 Z', '#fcc419') + prost(26, 76, 48, 17, 4, '#8a4b22') + ksztalt('M50 18 l4.5 9.5 10.5 1.2 -8 7 2.4 10.3 -9.4 -5.4 -9.4 5.4 2.4 -10.3 -8 -7 10.5 -1.2 Z', '#fff3bf', 'stroke-width="2.5"') + ksztalt('M31 16 Q30 36 38 48', 'none', 'stroke="#fff" stroke-width="4" opacity=".8"'),

  // ---------- Zima i sylwester ----------
  '🐧': lustro(ksztalt('M22 48 Q4 62 10 80 Q22 76 28 64 Z', K)) + lustro(elipsa(36, 93, 13, 5, '#ff922b')) + ksztalt('M50 6 Q80 8 80 48 Q86 90 50 92 Q14 90 20 48 Q20 8 50 6 Z', '#3a4257') + ksztalt('M50 32 Q60 18 70 30 Q74 42 68 50 Q76 86 50 86 Q24 86 32 50 Q26 42 30 30 Q40 18 50 32 Z', '#fff', BEZ) + oczy(36, 10, 4) + ksztalt('M41 45 H59 L50 55 Z', '#ff922b', 'stroke-width="3"') + rumience(50, 17),
  '🎈': linia('M50 74 Q60 84 50 96', 3) + ksztalt('M50 68 L43 78 H57 Z', '#e03131') + ksztalt('M50 4 Q82 4 82 36 Q80 62 50 70 Q20 62 18 36 Q18 4 50 4 Z', '#fa5252') + blik(34, 24, 11, 6, -55),
  '🕛': kolo(50, 50, 45, '#ffd43b') + kolo(50, 50, 35, '#fff') + Array.from({ length: 12 }, (_, i) => obrot(i * 30, linia(i % 3 ? 'M50 19 V21' : 'M50 19 V25', 4))).join('') + linia('M50 50 V24', 4.5) + linia('M50 50 V34', 8) + kolo(50, 50, 4.5, '#fa5252', BEZ),
  '🎄': prost(43, 80, 14, 16, 2, '#8a4b22') + ksztalt('M50 40 L86 84 Q50 92 14 84 Z', '#2f9e44') + ksztalt('M50 24 L78 60 Q50 68 22 60 Z', '#37b24d') + ksztalt('M50 10 L70 38 Q50 46 30 38 Z', '#40c057') + [[40, 34, '#fa5252'], [60, 54, '#ffd43b'], [36, 56, '#4dabf7'], [32, 78, '#ffd43b'], [52, 74, '#fa5252'], [70, 78, '#cc5de8']].map(([x, y, f]) => kolo(x, y, 4.5, f, 'stroke-width="2.5"')).join('') + ksztalt('M50 -3 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1 Z', '#ffd43b', 'stroke-width="3"'),
  '❄': Array.from({ length: 6 }, (_, i) => obrot(i * 60, linia('M50 50 V8 M38 14 L50 26 L62 14 M42 32 L50 40 L58 32', 11) + linia('M50 50 V8 M38 14 L50 26 L62 14 M42 32 L50 40 L58 32', 5, '#74c0fc'))).join('') + kolo(50, 50, 6, '#e7f5ff'),
  '🔔': linia('M50 16 V6', 8) + kolo(50, 84, 9, '#e67700') + ksztalt('M50 12 Q74 14 75 44 Q76 64 90 76 H10 Q24 64 25 44 Q26 14 50 12 Z', '#ffd43b') + linia('M17 68 H83', 3, '#e67700') + blik(37, 32, 9, 4.5, -65),
  '🎆': prost(2, 2, 96, 96, 18, '#1b1f4b') + [[34, 38, 22, '#ffd43b'], [70, 30, 16, '#ff8787'], [64, 70, 20, '#74c0fc']].map(([x, y, r, f]) => Array.from({ length: 8 }, (_, i) => obrot(i * 45, linia(`M${x} ${y - r * 0.4} V${y - r}`, 4, f), x, y)).join('') + kolo(x, y, 3, '#fff', BEZ)).join('') + [[14, 72], [28, 86], [88, 52]].map(([x, y]) => kolo(x, y, 2, '#fff', BEZ)).join(''),
  '🧥': lustro(ksztalt('M28 20 L8 40 L10 84 H24 V46 Z', '#1c7ed6')) + ksztalt('M36 10 L24 20 V92 H76 V20 L64 10 Q50 22 36 10 Z', '#339af0') + ksztalt('M36 10 Q50 26 64 10 L70 22 L50 34 L30 22 Z', '#ffd43b') + linia('M50 34 V92') + lustro(prost(30, 62, 13, 14, 2, '#1c7ed6', 'stroke-width="3"')) + [44, 56, 72].map((y) => kolo(55, y, 2.4, K, BEZ)).join(''),
  '🍲': linia('M36 14 q-7 -7 0 -14 M52 14 q-7 -7 0 -14 M67 14 q-7 -7 0 -14', 3.5, '#adb5bd') + lustro(ksztalt('M16 48 H2 V60 H16 Z', '#495057')) + ksztalt('M12 40 H88 L84 82 Q82 94 70 94 H30 Q18 94 16 82 Z', '#fa5252') + elipsa(50, 36, 42, 9, '#dee2e6') + kolo(50, 24, 6, '#495057') + blik(28, 66, 5, 13, 0),
  '🪞': ksztalt('M42 82 H58 L66 96 H34 Z', '#e0a96d') + elipsa(50, 44, 37, 43, '#e0a96d') + elipsa(50, 44, 28, 34, '#d0ebff') + linia('M36 48 L54 24 M44 60 L64 32', 5, '#fff'),
  '📚': prost(8, 72, 84, 20, 4, '#fa5252') + prost(16, 50, 74, 22, 4, '#ffd43b') + prost(10, 28, 72, 22, 4, '#4dabf7') + obrot(-7, prost(22, 7, 62, 20, 4, '#51cf66')) + linia('M22 72 V92 M30 50 V72 M24 28 V50', 4) + linia('M42 82 H78 M42 61 H76 M36 39 H68', 4, '#fff'),
  '📬': prost(44, 56, 12, 40, 1, '#8a4b22') + ksztalt('M8 58 V34 Q8 16 26 16 H72 Q92 16 92 36 V58 Z', '#4dabf7') + ksztalt('M8 58 V34 Q8 16 26 16 Q44 16 44 34 V58 Z', '#1c7ed6') + prost(15, 34, 22, 6, 2, K) + ksztalt('M68 40 V6 H86 V18 H74 V40 Z', '#fa5252') + ksztalt('M50 34 H80 V52 H50 Z', '#fff') + linia('M50 34 L65 45 L80 34', 3),
  '🐦': linia('M44 80 V94 M56 80 V94', 4, '#e67700') + ksztalt('M30 52 Q10 58 2 76 Q22 80 38 72 Z', '#1c7ed6') + ksztalt('M22 58 Q20 20 58 16 Q86 18 84 50 Q82 84 50 84 Q26 82 22 58 Z', '#4dabf7') + ksztalt('M50 82 Q82 80 80 48 Q56 48 50 82 Z', '#ffe066', BEZ) + ksztalt('M30 52 Q48 44 56 60 Q48 74 32 70 Z', '#1c7ed6') + ksztalt('M82 34 L99 41 L82 47 Z', '#ff922b') + kolo(68, 34, 5, K, BEZ) + kolo(69.5, 32, 1.7, '#fff', BEZ),

  // ---------- Ubrania ----------
  '🧦': ksztalt('M34 6 H68 V48 Q68 56 60 62 L40 86 Q26 98 14 86 Q6 74 16 64 L34 46 Z', '#4dabf7') + prost(30, 4, 42, 15, 4, '#fff') + linia('M35 28 H67 M35 38 H67', 5, '#ffd43b') + ksztalt('M14 86 Q6 74 16 64 L22 59 Q36 66 37 88 Q26 98 14 86 Z', '#fa5252') + linia('M52 49 Q56 58 63 58', 3),
  '👟': ksztalt('M8 34 Q14 42 30 32 L36 26 Q46 30 52 42 Q66 56 84 58 Q96 62 94 76 H8 Q4 54 8 34 Z', '#fa5252') + ksztalt('M6 72 H95 Q96 86 86 86 H14 Q6 86 6 72 Z', '#fff') + linia('M42 42 L52 34 M50 50 L60 43 M59 56 L68 49', 5, '#fff') + ksztalt('M14 62 Q30 66 40 52', 'none', 'stroke="#ffd43b" stroke-width="6"') + linia('M22 80 H80', 2.5, '#adb5bd'),
  '👢': ksztalt('M30 8 H66 L62 50 Q64 60 80 64 Q94 70 92 84 H28 Q26 50 30 8 Z', '#a9673a') + ksztalt('M26 82 H93 V91 H48 V88 H44 V95 H27 Z', '#5c2d12') + ksztalt('M29 8 Q48 18 67 8 L66 20 Q48 28 29 20 Z', '#e0a96d') + ksztalt('M47 34 l3.5 7 8 1 -6 5.5 1.5 8 -7 -4 -7 4 1.5 -8 -6 -5.5 8 -1 Z', '#ffd43b', 'stroke-width="2.5"'),
  '👒': elipsa(50, 66, 46, 18, '#ffe066') + ksztalt('M24 60 Q22 20 50 20 Q78 20 76 60 Q50 72 24 60 Z', '#ffec99') + ksztalt('M24 48 Q50 60 76 48 L76 60 Q50 72 24 60 Z', '#f06595') + kolo(72, 56, 9, '#fff') + kolo(72, 56, 3.8, '#fcc419', BEZ) + linia('M36 32 Q40 27 46 26', 3, '#fff'),
  '🧤': ksztalt('M30 74 L26 34 Q26 26 32 26 Q38 26 39 34 L40 20 Q40 11 47 11 Q54 11 54 20 V18 Q55 9 62 9 Q69 10 68 20 V26 Q70 19 76 21 Q82 23 81 32 L76 74 Z', '#51cf66') + ksztalt('M30 60 Q14 54 11 43 Q12 34 20 37 L32 47 Z', '#51cf66') + linia('M41 46 L40 32 M54 44 V20 M67 46 L68 26', 3) + prost(26, 72, 53, 20, 5, '#fff') + linia('M38 73 V91 M52 73 V91 M66 73 V91', 3, '#2b8a3e'),

  // ---------- Pojazdy, narzędzia, zabawki ----------
  '🏍': [22, 78].map((x) => kolo(x, 70, 17, '#495057') + kolo(x, 70, 8, '#dee2e6')).join('') + linia('M22 70 L40 48 M78 70 L66 28', 6) + prost(38, 52, 24, 18, 4, '#adb5bd') + ksztalt('M10 38 H40 Q46 28 58 30 L70 34 Q70 52 54 52 H32 Q14 50 10 38 Z', '#fa5252') + ksztalt('M10 38 H40 L38 45 H16 Z', '#495057') + linia('M56 22 H70', 6) + kolo(74, 38, 6, '#ffe066') + linia('M60 66 H36', 6, '#ced4da'),
  '🛞': kolo(50, 50, 43, '#495057') + kolo(50, 50, 25, '#dee2e6') + Array.from({ length: 5 }, (_, i) => obrot(i * 72, linia('M50 50 V28', 5, '#868e96'))).join('') + kolo(50, 50, 8, '#fff') + Array.from({ length: 12 }, (_, i) => obrot(i * 30, linia('M50 11 V18', 4, '#adb5bd'))).join(''),
  '🚀': ksztalt('M38 74 Q50 104 62 74 Z', '#ffd43b') + ksztalt('M44 74 Q50 90 56 74 Z', '#ff6b35', BEZ) + lustro(ksztalt('M32 48 Q12 58 14 82 L34 72 Z', '#fa5252')) + ksztalt('M50 2 Q76 26 66 76 H34 Q24 26 50 2 Z', '#fff') + ksztalt('M50 2 Q62 13 66 28 H34 Q38 13 50 2 Z', '#fa5252') + kolo(50, 43, 10, '#74c0fc') + blik(47, 39, 4, 2.4) + linia('M34 64 H66', 3),
  '🚗': ksztalt('M22 48 L32 24 Q34 20 40 20 H62 Q67 20 70 25 L82 48 Z', '#a5d8ff') + linia('M52 20 V48', 4) + ksztalt('M4 62 Q4 48 18 48 H82 Q96 48 96 62 V76 H4 Z', '#fa5252') + [26, 74].map((x) => kolo(x, 76, 13, '#495057') + kolo(x, 76, 5.5, '#dee2e6', BEZ)).join('') + kolo(90, 58, 4.5, '#ffe066') + linia('M44 57 H54', 4),
  '⚽': kolo(50, 50, 44, '#fff') + cien('M93 42 Q98 88 52 94 Q24 94 12 72 Q70 90 93 42 Z') + ksztalt('M50 32 L67 44 L60 64 H40 L33 44 Z', K) + linia('M50 32 V14 M67 44 L84 37 M60 64 L71 80 M40 64 L29 80 M33 44 L16 37', 4) + [0, 72, 144, 216, 288].map((k) => obrot(k, ksztalt('M39 8 Q50 4 61 8 L57 16 H43 Z', K))).join(''),
  '🔑': kolo(28, 32, 23, '#ffd43b') + kolo(28, 32, 9, '#fff') + ksztalt('M40 50 L48 42 L92 84 V94 H80 L78 84 L68 82 L66 72 L57 69 Z', '#ffd43b') + blik(16, 22, 6, 3),
  '🔧': obrot(-45, ksztalt('M41 40 V88 Q41 96 50 96 Q59 96 59 88 V40 Q74 34 72 16 L62 6 V22 H38 V6 L28 16 Q26 34 41 40 Z', '#adb5bd') + kolo(50, 86, 4, '#fff') + linia('M50 48 V72', 4, '#e9ecef')),
  '🔨': obrot(35, prost(43, 34, 14, 62, 5, '#e0a96d') + ksztalt('M22 12 H68 Q84 14 90 30 Q76 28 68 36 H22 Z', '#868e96') + prost(12, 9, 16, 30, 4, '#adb5bd') + linia('M34 18 H60', 4, '#dee2e6')),
  '🧱': prost(5, 24, 90, 56, 4, '#e8743b') + ksztalt('M5 42 H95 M5 61 H95 M50 24 V42 M27 42 V61 M73 42 V61 M50 61 V80', 'none', 'stroke-width="4"') + linia('M14 32 H34 M60 32 H78 M36 51 H52 M14 70 H30', 3.5, '#ffb38a'),
  '❤': ksztalt('M50 92 Q6 60 6 34 Q8 10 30 10 Q44 10 50 26 Q56 10 70 10 Q92 10 94 34 Q94 60 50 92 Z', '#fa5252') + cien('M94 34 Q94 60 50 92 Q34 80 24 68 Q72 72 82 14 Q93 22 94 34 Z') + blik(25, 28, 9, 5),
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// FE0F to niewidoczny znacznik „pokaż jako emoji” — raz jest w pliku gry, raz go nie ma.
const znaki = (tekst) => [...String(tekst ?? '').replaceAll('\uFE0F', '')];

export const maRysunek = (tekst) => znaki(tekst).length > 0 && znaki(tekst).every((z) => Object.hasOwn(RYSUNKI, z));

// HTML obrazka: rysunek (albo kilka obok siebie, np. trzy piłki), a gdy go brak — samo emoji.
export function obrazek(tekst) {
  if (!maRysunek(tekst)) return esc(tekst);
  return znaki(tekst).map((z) => `<svg class="obr" viewBox="-4 -4 108 108" aria-hidden="true"><g stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${RYSUNKI[z]}</g></svg>`).join('');
}

export const RYSOWANE = Object.keys(RYSUNKI);
