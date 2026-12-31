// Maskotki gier — własne rysunki z jednego szablonu „pluszaka”. Każdy gatunek to zestaw
// kolorów i dodatków (uszy, grzywa, róg, koszulka…), a części mają wspólne klasy mk-* i stawy,
// więc te same animacje z css/postacie.css działają dla wszystkich.
// Nastrój ustawia klasa na .maskotka: macha | mowi | cieszy | smutny | tanczy | zdziwiony | mysli,
// klasa gest uruchamia popis gatunku, a i-… drobne zajęcia w wolnej chwili.
// Wzrok i obrót głowy za palcem przychodzą w zmiennych --ox i --oy.
import { K, lagodnie, lancuch, staw } from './rysuj.js';

export const GATUNKI = {
  tygrys: {
    imie: 'Tygrysek', futro: '#f08c00', futroJasne: '#ffb455', brzuch: '#fff8f0', konczyny: '#f59f1a', teczowka: '#74b816',
    uszy: 'okragle', ucho: '#ffc9b9', ogon: 'pregowany', pregi: true, gogle: true, wasy: true, baki: '#fff8f0',
  },
  lis: {
    imie: 'Lisek Strzelec', futro: '#e8590c', futroJasne: '#ff9a3d', brzuch: '#fff', konczyny: '#e8590c', teczowka: '#e67700',
    uszy: 'szpiczaste', ucho: '#fff', ogon: 'lisi', koszulka: { kolor: '#1971c2', pas: '#fff', numer: '10' }, pilka: true, wasy: true, baki: '#fff', maska: true,
  },
  kon: {
    imie: 'Kucyk Iskierka', futro: '#b5652e', futroJasne: '#d9965a', brzuch: '#f6dcc0', konczyny: '#b5652e', teczowka: '#8a5a2b',
    uszy: 'konskie', ucho: '#f6dcc0', ogon: 'konski', grzywa: ['#4a2511', '#6b3a1c', '#58301a', '#7a4526'], pyszczek: 'kon', kopyta: '#4a2511', gwiazdka: true,
  },
  panda: {
    imie: 'Panda Pyzia', futro: '#ffffff', futroJasne: '#ffffff', brzuch: '#ffffff', konczyny: '#3a3029',
    uszy: 'okragle', uszyKolor: '#3a3029', ucho: '#5c5148', ogon: 'krotki', laty: true, bambus: true, poduszki: '#8d8178',
  },
  jednorozec: {
    imie: 'Jednorożka Gwiazdka', futro: '#f8e8ff', futroJasne: '#ffffff', brzuch: '#fff0f6', konczyny: '#fbefff', teczowka: '#9c36b5',
    uszy: 'konskie', ucho: '#fcc2d7', ogon: 'teczowy', grzywa: ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa'],
    pyszczek: 'kon', kopyta: '#cc5de8', rog: true, rzesy: true,
  },
  mis: {
    imie: 'Miś Północek', futro: '#d9ecf8', futroJasne: '#ffffff', brzuch: '#ffffff', konczyny: '#eaf5fc', teczowka: '#1c7ed6',
    uszy: 'okragle', ucho: '#a9cde6', ogon: 'krotki', czarnyNos: true, poduszki: '#8fb8d4', czapeczka: true, szalik: true,
  },
};

const lustro = (x) => `${x}<g transform="matrix(-1 0 0 1 200 0)">${x}</g>`;

function ogon(g) {
  const kl = ['mk-ogon', 'mk-ogon2', 'mk-ogon3'];
  switch (g.ogon) {
    case 'lisi':
      return lancuch([
        { d: 'M140 200 Q154 204 164 196', w: 14, kolor: g.futro, kl: kl[0] },
        { d: 'M164 196 Q178 186 182 168', w: 27, kolor: g.futro, kl: kl[1], na: `<path d="M166 188 Q174 180 176 168" stroke="${g.futroJasne}" stroke-width="7" fill="none" stroke-linecap="round"/>` },
        { d: 'M182 168 Q184 152 178 138', w: 23, kolor: g.futro, kl: kl[2], na: '<path d="M181 146 L178 138 L172 124" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>' },
      ]).replace(/(d="M182 168 Q184 152 178 138)/, '$1 L172 124'); // kontur obejmuje też białą kitę
    case 'konski':
    case 'teczowy':
      return g.grzywa.slice(0, 5).map((c, i, t) => {
        const o = (i - (t.length - 1) / 2) * 5;
        return lancuch([
          { d: `M142 ${190 + o * 0.5} Q${158 + o} ${180 + o} ${168 + o} ${188 + o}`, w: 9, kolor: c, kl: `${kl[0]} mk-kosmyk` },
          { d: `M${168 + o} ${188 + o} Q${178 + o} ${196 + o * 0.6} ${178 + o} ${210 + o * 0.4}`, w: 9, kolor: c, kl: `${kl[1]} mk-kosmyk` },
          { d: `M${178 + o} ${210 + o * 0.4} Q${178 + o} ${222} ${188 + o} ${226}`, w: 6, kolor: c, kl: `${kl[2]} mk-kosmyk` },
        ], 6);
      }).join('');
    case 'krotki':
      return staw('mk-ogon', 142, 206, `<circle cx="152" cy="206" r="14" fill="#fff" stroke="${K}" stroke-width="4"/>`);
    default: {
      const czlon = (d, k, na = '') => ({ d, w: 13, kolor: g.futro, kl: k, na: `<path d="${d}" fill="none" stroke="${K}" stroke-width="13" stroke-dasharray="5 9" stroke-dashoffset="-6"/>${na}` });
      return lancuch([
        czlon('M140 198 Q162 202 174 188', kl[0]),
        czlon('M174 188 Q186 174 184 156', kl[1]),
        czlon('M184 156 Q182 140 172 132', kl[2], `<circle cx="172" cy="132" r="7" fill="${K}"/>`),
      ]);
    }
  }
}

function uszy(g) {
  const kolor = g.uszyKolor ?? g.futro;
  const para = (rys, x, y) => `<g class="mk-ucho-l" style="transform-origin:${x}px ${y}px">${rys}</g>
    <g transform="matrix(-1 0 0 1 200 0)"><g class="mk-ucho-p" style="transform-origin:${x}px ${y}px">${rys}</g></g>`;
  if (g.uszy === 'szpiczaste') {
    return para(`<path d="M42 84 C34 60 32 36 38 14 C58 22 76 36 86 52 Z" fill="${kolor}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M38 14 C34 28 34 38 36 46 L58 28 C52 22 46 17 38 14 Z" fill="${K}"/>
      <path d="M49 68 C44 54 43 44 45 34 C56 40 64 46 70 54 Z" fill="${g.ucho}"/><path d="M50 62 l6 -12 M56 60 l5 -10" stroke="${K}" stroke-width="1.6" opacity=".35" stroke-linecap="round"/>`, 62, 66);
  }
  if (g.uszy === 'konskie') {
    return para(`<path d="M56 66 C40 46 42 20 54 4 C70 16 80 34 80 54 Z" fill="${kolor}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M59 54 C52 40 52 26 56 16 C65 26 70 38 70 50 Z" fill="${g.ucho}"/>`, 68, 58);
  }
  return para(`<circle cx="50" cy="54" r="22" fill="${kolor}" stroke="${K}" stroke-width="4"/><circle cx="51" cy="56" r="12" fill="${g.ucho}"/>
    ${g.pregi ? `<path d="M34 42 Q42 32 54 33" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>` : ''}`, 60, 66);
}

// Grzywa: kosmyki za głową (każdy z dwóch członów, falują z opóźnieniem) i grzywka na czole.
function grzywaTyl(g) {
  if (!g.grzywa) return '';
  const kosmyk = (c, i, strona) => {
    const x = (v) => (strona < 0 ? v : 200 - v);
    const s = strona < 0 ? 0 : 1;
    return lancuch([
      { d: `M${x(70 - i * 6)} ${46 + i * 4} C${x(44 - i * 5)} ${58 + i * 8} ${x(36 - i * 4)} ${82 + i * 7} ${x(38 - i * 3)} ${104 + i * 6}`, w: 15, kolor: c, kl: `mk-grzywa g${i}` },
      { d: `M${x(38 - i * 3)} ${104 + i * 6} C${x(40 - i * 3)} ${122 + i * 5} ${x(52 - i * 6)} ${132 + i * 5} ${x(44 - i * 7)} ${(s ? 138 : 154) + i * 5}`, w: 11, kolor: c, kl: `mk-grzywa2 g${i}` },
    ], 7);
  };
  return [3, 2, 1, 0].map((i) => kosmyk(g.grzywa[i % g.grzywa.length], i, -1)).join('')
    + [1, 0].map((i) => kosmyk(g.grzywa[(i + 3) % g.grzywa.length], i, 1)).join('');
}
function grzywka(g) {
  if (!g.grzywa) return '';
  const [a, b, c] = g.grzywa;
  const lok = (d, f, k) => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round" class="${k}"/>`;
  return staw('mk-grzywka', 100, 42, `${lok('M106 34 C126 30 140 44 142 62 C130 56 118 58 110 66 C112 54 110 44 106 34 Z', b, '')}
    ${lok('M98 32 C76 28 60 42 56 62 C70 54 82 58 90 72 C90 56 96 44 98 32 Z', a, '')}
    ${lok('M90 34 C104 26 118 34 118 46 C110 50 106 62 108 78 C96 70 88 52 90 34 Z', c, '')}
    <path d="M70 48 Q80 42 88 44 M104 40 Q106 50 103 60 M122 44 Q128 48 131 53" stroke="#fff" stroke-width="2.5" opacity=".35" fill="none" stroke-linecap="round"/>`);
}

function oczy(g) {
  const oko = (x) => (g.laty
    ? `<g class="mk-oko" style="transform-origin:${x}px 98px"><circle cx="${x}" cy="97" r="9.500" fill="#fff"/><g class="mk-zrenice"><circle cx="${x}" cy="98" r="6.500" fill="${K}"/><circle cx="${x + 2.4}" cy="95" r="2.600" fill="#fff"/><circle cx="${x - 2.4}" cy="101" r="1.300" fill="#fff"/></g></g>`
    : `<g class="mk-oko" style="transform-origin:${x}px 99px"><g class="mk-zrenice"><ellipse cx="${x}" cy="98" rx="10" ry="12.500" fill="${K}"/><path d="M${x - 7.5} 101 a7.500 7.500 0 0 0 15 0 a9 6 0 0 1 -15 0 z" fill="${g.teczowka}"/><circle cx="${x + 3.4}" cy="93" r="3.800" fill="#fff"/><circle cx="${x - 3.4}" cy="102" r="1.900" fill="#fff" opacity=".85"/></g></g>`);
  const lata = g.laty ? lustro(`<ellipse cx="77" cy="99" rx="18" ry="22" transform="rotate(-26 77 99)" fill="${g.konczyny}"/>`) : '';
  const rzesy = g.rzesy ? lustro(`<path d="M69 92 l-7 -5 M72 87 l-5 -7 M77 85 l-2 -7" stroke="${K}" stroke-width="2.800" stroke-linecap="round"/>`) : '';
  return `${lata}<g class="mk-oczy">${oko(79)}${oko(121)}${rzesy}</g>
    <path class="mk-oczy-radosne" d="M69 101 q10 -14 20 0 M111 101 q10 -14 20 0" stroke="${g.laty ? '#fff' : K}" stroke-width="5.500" stroke-linecap="round" fill="none"/>
    <path class="mk-oczy-zamkniete" d="M69 97 q10 9 20 0 M111 97 q10 9 20 0" stroke="${g.laty ? '#fff' : K}" stroke-width="4.500" stroke-linecap="round" fill="none"/>`;
}

function pyszczek(g) {
  const kon = g.pyszczek === 'kon';
  const y = kon ? 137 : 127;
  const usta = `<g class="mk-usta-otwarte" style="transform-origin:100px ${y}px"><path d="M85 ${y} Q100 ${y + 4} 115 ${y} Q114 ${y + 21} 100 ${y + 21} Q86 ${y + 21} 85 ${y} Z" fill="#a61e4d" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>
      <path d="M91 ${y + 16} Q100 ${y + 7} 109 ${y + 16} Q105 ${y + 20} 100 ${y + 20} Q95 ${y + 20} 91 ${y + 16} Z" fill="#ff8787"/>${g.pregi || g.koszulka ? `<path d="M88 ${y + 1} l3 6 l3 -5 z M112 ${y + 1} l-3 6 l-3 -5 z" fill="#fff"/>` : `<path d="M91 ${y + 2} h18 v4 q-9 2 -18 0 z" fill="#fff"/>`}</g>
    <ellipse class="mk-usta-o" cx="100" cy="${y + 7}" rx="7" ry="8.500" style="transform-origin:100px ${y + 7}px" fill="#a61e4d" stroke="${K}" stroke-width="3.500"/>`;
  if (kon) {
    // Długi pysk z ruchomymi chrapami
    return `<path d="M66 128 C64 108 80 104 100 104 C120 104 136 108 134 128 C134 148 118 157 100 157 C82 157 66 148 66 128 Z" fill="${g.brzuch}" stroke="${K}" stroke-width="3"/>
      <path d="M74 118 Q84 109 100 109" stroke="#fff" stroke-width="5" opacity=".7" fill="none" stroke-linecap="round"/>
      <g class="mk-nos" style="transform-origin:100px 122px"><ellipse cx="86" cy="122" rx="4.500" ry="6" transform="rotate(14 86 122)" fill="${K}" opacity=".8"/><ellipse cx="114" cy="122" rx="4.500" ry="6" transform="rotate(-14 114 122)" fill="${K}" opacity=".8"/></g>
      <path class="mk-usta" d="M84 138 q16 12 32 0" stroke="${K}" stroke-width="3.500" fill="none" stroke-linecap="round"/>${usta}`;
  }
  const nos = g.laty || g.koszulka || g.czarnyNos ? K : '#e64980';
  return `<path d="M100 111 C78 104 66 116 68 128 C70 142 88 146 100 142 C112 146 130 142 132 128 C134 116 122 104 100 111 Z" fill="${g.brzuch}"/>
    <path class="mk-usta" d="M100 121 v5 M100 126 q-8 8 -15 1 M100 126 q8 8 15 1" stroke="${K}" stroke-width="3.500" fill="none" stroke-linecap="round"/>${usta}
    <g class="mk-nos" style="transform-origin:100px 114px"><path d="M90 110 Q100 105 110 110 Q109 118 100 122 Q91 118 90 110 Z" fill="${nos}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M95 111 q4 -2 7 -1" stroke="#fff" stroke-width="2.500" opacity=".75" stroke-linecap="round" fill="none"/></g>`;
}

// Dłoń na końcu ręki. Palce patrzą od łokcia, więc po uniesieniu ręki są u góry, a poduszki widać dopiero wtedy.
function dlon(g, x, y) {
  if (g.kopyta) return `<circle cx="${x}" cy="${y}" r="14" fill="${g.konczyny}" stroke="${K}" stroke-width="4"/><path d="M${x - 14} ${y + 3} a14 14 0 0 0 28 0 z" fill="${g.kopyta}" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/><path d="M${x - 7} ${y + 9} q3 3 7 3" stroke="#fff" stroke-width="2" opacity=".5" fill="none" stroke-linecap="round"/>`;
  const p = g.poduszki ?? '#ffb3a3';
  return `<circle cx="${x}" cy="${y}" r="14.500" fill="${g.konczyny}" stroke="${K}" stroke-width="4"/>
    <path class="mk-palce" d="M${x - 5} ${y + 7} v6 M${x + 5} ${y + 7} v6" stroke="${g.laty ? '#8d8178' : K}" stroke-width="2.500" stroke-linecap="round"/>
    <g class="mk-poduszki"><ellipse cx="${x}" cy="${y - 3}" rx="7" ry="5.500" fill="${p}"/><circle cx="${x - 8}" cy="${y + 5}" r="3" fill="${p}"/><circle cx="${x}" cy="${y + 8.5}" r="3.200" fill="${p}"/><circle cx="${x + 8}" cy="${y + 5}" r="3" fill="${p}"/></g>`;
}

function reka(g, strona, trzyma = '') {
  const x = (v) => (strona === 'p' ? v : 200 - v);
  const rekaw = g.koszulka ? { kolor: g.koszulka.kolor } : { kolor: g.konczyny };
  const prega = g.pregi ? `<path d="M${x(150)} 174 l${strona === 'p' ? -9 : 9} 5 M${x(156)} 184 l${strona === 'p' ? -9 : 9} 4" stroke="${K}" stroke-width="4" stroke-linecap="round"/>` : '';
  return lancuch([
    { d: `M${x(136)} 164 L${x(152)} 190`, w: 21, kl: `mk-ramie-${strona}`, na: prega, ...rekaw },
    { d: `M${x(152)} 190 L${x(140)} 215`, w: 19, kolor: g.konczyny, kl: `mk-lokiec-${strona}`, na: trzyma + dlon(g, x(140), 215) },
  ]);
}

function stopa(g, x, kl) {
  const p = g.poduszki ?? '#ffb3a3';
  const podeszwa = g.kopyta
    ? `<path d="M${x - 18} 223 a18 14 0 0 1 36 0 a18 12 0 0 1 -36 0 z" fill="${g.kopyta}" stroke="${K}" stroke-width="3.500"/><path d="M${x - 8} 226 a8 9 0 0 1 16 0" fill="none" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/>`
    : `<ellipse cx="${x}" cy="225" rx="8.500" ry="5.500" fill="${p}"/><circle cx="${x - 10}" cy="216.500" r="3.200" fill="${p}"/><circle cx="${x}" cy="213.500" r="3.400" fill="${p}"/><circle cx="${x + 10}" cy="216.500" r="3.200" fill="${p}"/>`;
  return staw(`mk-stopa-${kl}`, x, 232, `<ellipse cx="${x}" cy="220" rx="21" ry="15.500" fill="${g.konczyny}" stroke="${K}" stroke-width="4"/>${podeszwa}`);
}

const iskra = (x, y, r, f, i) => `<path class="mk-iskra i${i}" style="transform-origin:${x}px ${y}px" d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z" fill="${f}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>`;

export function maskotkaSVG({ gatunek = 'tygrys', etykieta } = {}) {
  const g = GATUNKI[gatunek] ?? GATUNKI.tygrys;
  const id = `mk-${gatunek}`;
  const koszulka = !g.koszulka ? '' : `
    <path d="M52 172 Q58 148 82 144 Q100 154 118 144 Q142 148 148 172 L151 206 Q100 224 49 206 Z" fill="${g.koszulka.kolor}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M50 198 Q100 216 150 198 L151 206 Q100 224 49 206 Z" fill="${K}" opacity=".18"/>
    <path d="M90 147 L100 160 L110 147" fill="none" stroke="${g.koszulka.pas}" stroke-width="4" stroke-linejoin="round"/>
    <text x="100" y="199" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="30" fill="${g.koszulka.pas}" stroke="${K}" stroke-width="1.500">${g.koszulka.numer}</text>`;
  const pilka = !g.pilka ? '' : `
    <g class="mk-pilka"><g class="mk-pilka-y"><g class="mk-pilka-r" style="transform-origin:28px 212px"><circle cx="28" cy="212" r="17" fill="#fff" stroke="${K}" stroke-width="4"/>
    <path d="M28 203 l8 6 -3 9 h-10 l-3 -9 z" fill="${K}"/>
    <path d="M28 203 v-8 M36 209 l8 -3 M33 218 l5 7 M23 218 l-5 7 M20 209 l-8 -3" stroke="${K}" stroke-width="2.500"/></g></g></g>`;
  const bambus = !g.bambus ? '' : staw('mk-bambus', 60, 215, `<g transform="rotate(-12 60 215)">
    <path d="M60 174 V234" stroke="${K}" stroke-width="17" stroke-linecap="round"/><path d="M60 174 V234" stroke="#69db7c" stroke-width="10" stroke-linecap="round"/><path d="M57 176 V232" stroke="#b2f2bb" stroke-width="3" stroke-linecap="round"/>
    <path d="M53 186 h14 M53 202 h14" stroke="${K}" stroke-width="3"/>
    <path d="M56 196 C42 198 32 190 28 178 C42 177 53 183 56 196 Z M56 184 C46 182 40 174 40 164 C51 166 57 173 56 184 Z" fill="#40c057" stroke="${K}" stroke-width="3" stroke-linejoin="round"/></g>`);
  const rog = !g.rog ? '' : `<g class="mk-rog">
    <path d="M88 48 L100 -4 L112 48 Q100 54 88 48 Z" fill="url(#${id}-zloto)" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>
    <path d="M90 40 Q100 42 109 34 M92.500 28 Q100 30 107 22 M95.500 15 Q100 16 104 11" stroke="#e67700" stroke-width="2.500" stroke-linecap="round" fill="none"/><path d="M98 8 L95 34" stroke="#fff" stroke-width="2.500" opacity=".8" stroke-linecap="round"/></g>`;
  const tecza = !g.rog ? '' : `<g class="mk-tecza" fill="none" stroke-width="8">${['#ff8787', '#ffc078', '#ffe066', '#8ce99a', '#74c0fc', '#b197fc'].map((c, i) => `<path pathLength="100" d="M${-14 + i * 8} 170 A${114 - i * 8} ${150 - i * 8} 0 0 1 ${214 - i * 8} 170" stroke="${c}"/>`).join('')}</g>`;
  const iskry = !g.rog && !g.czapeczka ? '' : `<g class="mk-iskry">${iskra(100, -18, 13, '#ffd43b', 0)}${iskra(66, -4, 10, '#ff8787', 1)}${iskra(134, -4, 10, '#74c0fc', 2)}${iskra(36, 22, 8, '#69db7c', 3)}${iskra(164, 22, 8, '#cc5de8', 4)}</g>`;
  const pregi = !g.pregi ? '' : `
    <path d="M95 42.500 Q100 41.500 105 42.500 L100 64 Z" fill="${K}"/>${lustro(`<path d="M76 47 Q81 44.500 86 44 L89 61 Z M37 86 L58 92 L36 96 Z M37 104 L56 107 L41 114 Z M44 122 L60 121 L51 130 Z" fill="${K}"/>`)}`;
  const jasne = g.pregi ? lustro('<ellipse cx="78" cy="82" rx="12" ry="8" fill="#fff8f0" opacity=".75"/>') : '';
  const maska = !g.maska ? '' : `<path d="M39 106 C54 100 68 104 80 114 C88 104 112 104 120 114 C132 104 146 100 161 106 C158 134 130 152 100 152 C70 152 42 134 39 106 Z" fill="#fff"/>`;
  const baki = !g.baki ? '' : lustro(`<path d="M46 96 Q34 104 25 107 Q31 114 38 116 Q33 124 26 128 Q38 134 48 132 Q50 140 47 146 Q62 146 72 142 Z" fill="${g.baki}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`);
  const pregiCiala = !g.pregi ? '' : lustro(`<path d="M47 178 Q60 180 68 174 Q60 187 47 185 Z M48 196 Q60 198 67 192 Q61 204 51 203 Z" fill="${K}"/>`);
  const gogle = !g.gogle ? '' : `
    <g class="mk-gogle"><path d="M39 76 Q100 52 161 76" fill="none" stroke="${K}" stroke-width="9"/><path d="M41 75 Q100 53 159 75" fill="none" stroke="#a0522d" stroke-width="3.500"/>
      ${lustro(`<circle cx="81" cy="65" r="15" fill="#ced4da" stroke="${K}" stroke-width="3.500"/><circle cx="81" cy="65" r="10.500" fill="url(#${id}-szklo)" stroke="${K}" stroke-width="2.500"/>`)}
      <path d="M75 62 q3 -5 8 -5 M113 62 q3 -5 8 -5" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/></g>`;
  const gwiazdka = !g.gwiazdka ? '' : `<path d="M100 74 C108 84 106 96 100 106 C94 96 92 84 100 74 Z" fill="#fff" opacity=".9"/>`;
  const wasy = !g.wasy ? '' : `<g class="mk-wasy" style="transform-origin:100px 128px">${lustro(`<path d="M70 124 Q52 118 38 120 M70 130 Q52 130 38 136" stroke="${K}" stroke-width="2.200" stroke-linecap="round" fill="none" opacity=".6"/>`)}</g>`;
  const kropki = !g.wasy ? '' : lustro(`<g fill="${K}" opacity=".45"><circle cx="78" cy="126" r="1.500"/><circle cx="83" cy="131" r="1.500"/><circle cx="76" cy="132" r="1.500"/></g>`);
  const policzki = `<g class="mk-policzki">${lustro(`<ellipse cx="59" cy="${g.laty ? 122 : 119}" rx="10" ry="7.500" fill="#ff8787" opacity="${g.laty ? 0.4 : 0.5}"/>`)}</g>`;
  const czub = g.grzywa || g.gogle || g.czapeczka ? '' : `<path d="M90 45 Q92 32 86 26 Q98 30 101 40 Q106 30 114 30 Q109 38 111 45 Z" fill="${g.futroJasne}" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>`;

  const czapeczka = !g.czapeczka ? '' : `<g class="mk-czapeczka"><path d="M70 50 L104 -14 L132 48 Q100 60 70 50 Z" fill="#3b4db8" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M80 32 Q104 42 126 34 L130 44 Q100 56 74 43 Z M92 10 Q104 16 114 9 L119 20 Q104 28 86 21 Z" fill="#ffd43b"/>
    <circle cx="104" cy="-14" r="9" fill="#ff6b6b" stroke="${K}" stroke-width="3.500"/></g>`;
  const szalik = !g.szalik ? '' : `<path d="M112 160 L132 158 L138 196 L118 198 Z" fill="#e03131" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/><path d="M116 184 L136 182" stroke="#fff" stroke-width="5"/>
    <path d="M50 150 Q100 180 150 150 L150 164 Q100 194 50 164 Z" fill="#fa5252" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;

  return `<svg class="maskotka-svg g-${gatunek}" viewBox="0 0 200 236" role="img" aria-label="${etykieta ?? g.imie}">
  <defs>
    <radialGradient id="${id}-futro" cx="42%" cy="30%" r="75%"><stop offset="0" stop-color="${g.futroJasne}"/><stop offset="1" stop-color="${g.futro}"/></radialGradient>
    <radialGradient id="${id}-szklo" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#e7f5ff"/><stop offset=".55" stop-color="#74c0fc"/><stop offset="1" stop-color="#1c7ed6"/></radialGradient>
    <linearGradient id="${id}-zloto" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3bf"/><stop offset=".5" stop-color="#fcc419"/><stop offset="1" stop-color="#f08c00"/></linearGradient>
    <radialGradient id="${id}-cien" cx="45%" cy="30%" r="72%"><stop offset=".62" stop-color="${K}" stop-opacity="0"/><stop offset="1" stop-color="${K}" stop-opacity=".24"/></radialGradient>
  </defs>
  <ellipse class="mk-cien" cx="100" cy="230" rx="64" ry="7" fill="#000" opacity=".15"/>
  ${tecza}
  <g class="mk-gora">
    ${ogon(g)}
    <g class="mk-cialo">
      <path d="M100 142 C136 142 154 168 154 194 C154 220 134 231 100 231 C66 231 46 220 46 194 C46 168 64 142 100 142 Z" fill="url(#${id}-futro)" stroke="${K}" stroke-width="4"/>
      <path d="M100 142 C136 142 154 168 154 194 C154 220 134 231 100 231 C66 231 46 220 46 194 C46 168 64 142 100 142 Z" fill="url(#${id}-cien)"/>
      ${g.laty ? `<path d="M50 176 C54 156 74 144 100 144 C126 144 146 156 150 176 C130 164 70 164 50 176 Z" fill="${g.konczyny}"/>` : `<ellipse cx="100" cy="196" rx="32" ry="31" fill="${g.brzuch}"/>`}
      <path d="M56 156 Q100 180 144 156 Q132 144 100 144 Q68 144 56 156 Z" fill="${K}" opacity=".18"/>
      ${pregiCiala}${koszulka}${szalik}
    </g>
    ${stopa(g, 72, 'l')}${stopa(g, 128, 'p')}
    <g class="mk-glowa">
      ${grzywaTyl(g)}
      <g class="mk-uszy">${uszy(g)}</g>
      ${baki}
      <ellipse cx="100" cy="98" rx="64" ry="56" fill="url(#${id}-futro)" stroke="${K}" stroke-width="4"/>
      ${maska}
      <ellipse cx="100" cy="98" rx="62" ry="54" fill="url(#${id}-cien)"/>
      <ellipse cx="66" cy="64" rx="17" ry="7" transform="rotate(-36 66 64)" fill="#fff" opacity=".38"/>
      ${pregi}${czub}
      <g class="mk-twarz">
        ${gwiazdka}${jasne}${policzki}
        ${oczy(g)}
        <g class="mk-pysk">${pyszczek(g)}${kropki}${wasy}</g>
        <path class="mk-brwi" d="M69 ${g.gogle ? 84 : 78} q10 -7 20 -1 M111 ${g.gogle ? 83 : 77} q10 -6 20 1" stroke="${g.laty ? '#868e96' : K}" stroke-width="4.500" stroke-linecap="round" fill="none"/>
      </g>
      ${grzywka(g)}${rog}${czapeczka}${iskry}${gogle}
    </g>
    ${reka(g, 'l', bambus)}${reka(g, 'p')}
  </g>
  ${pilka}
</svg>`;
}

const NASTROJE = ['cieszy', 'smutny', 'macha', 'tanczy', 'zdziwiony', 'mysli', 'gest'];
// Zajęcia w wolnej chwili: co kilka sekund inne, nigdy dwa razy to samo pod rząd.
const ZAJECIA = ['i-rozglada', 'i-przeciaga', 'i-nasluchuje', 'i-buja', 'macha'];

// Seria ruchów: ogon, mrugnięcie i — gdy maskotka nie jest akurat w żadnym nastroju — jedno zajęcie.
// Pomiędzy seriami rysunek tylko oddycha, bo ruch części SVG bez przerwy dużo kosztuje.
function ozyw(el) {
  if (el.classList.contains('gest')) return; // seria nie przerywa popisu
  const bylo = ZAJECIA.find((z) => el.classList.contains(z));
  const zajety = NASTROJE.some((n) => n !== 'macha' && el.classList.contains(n)) || el.classList.contains('mowi');
  el.classList.remove('zyje', ...ZAJECIA);
  void el.offsetWidth;
  el.classList.add('zyje');
  if (zajety) return;
  const inne = ZAJECIA.filter((z) => z !== bylo);
  const zajecie = inne[Math.floor(Math.random() * inne.length)];
  el.classList.add(zajecie);
  clearTimeout(el._zajecieTimer);
  el._zajecieTimer = setTimeout(() => el.classList.remove(zajecie), 4200); // np. ręka wraca po machaniu
}

// Popis po dotknięciu; zwraca false, gdy poprzedni jeszcze trwa.
export const CZAS_POPISU = 2600;
export function gest(el) {
  if (el.classList.contains('gest')) return false;
  lagodnie(el, () => { el.classList.remove(...ZAJECIA); el.classList.add('gest'); });
  el._gestTimer = setTimeout(() => lagodnie(el, () => el.classList.remove('gest')), CZAS_POPISU);
  return true;
}

// Chwilowy nastrój (np. radość po dobrej odpowiedzi), potem powrót do spoczynku.
export function nastroj(nastroj, ms = 1600) {
  document.querySelectorAll('.maskotka').forEach((el) => {
    [el._nastrojTimer, el._zajecieTimer, el._gestTimer].forEach(clearTimeout);
    el.classList.remove(...NASTROJE, ...ZAJECIA, 'zyje');
    void el.offsetWidth; // restart animacji, gdy ten sam nastrój przychodzi drugi raz
    el.classList.add('zyje', nastroj);
    if (ms) el._nastrojTimer = setTimeout(() => lagodnie(el, () => el.classList.remove(nastroj)), ms);
  });
}

// Strażnik na document: moduł ładuje też Node (podgląd rysunków w scripts/).
if (typeof document !== 'undefined') {
  // Wzrok i głowa idą za palcem (albo myszą) — najwyżej raz na klatkę, bez ciągłej pętli.
  let klatka = 0;
  const patrz = (e) => {
    if (klatka) return;
    klatka = requestAnimationFrame(() => {
      klatka = 0;
      document.querySelectorAll('.maskotka').forEach((el) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height * 0.4);
        const d = Math.hypot(dx, dy) || 1;
        const sila = Math.min(1, d / 60) * 4;
        el.style.setProperty('--ox', `${((dx / d) * sila).toFixed(1)}px`);
        el.style.setProperty('--oy', `${((dy / d) * sila).toFixed(1)}px`);
      });
    });
  };
  // Co 6 s jedna seria: dwa razy maskotka, raz pojazd na drodze — nigdy obie naraz, bo to kosztuje.
  let kolej = 0;
  setInterval(() => {
    if (document.hidden) return;
    kolej += 1;
    if (kolej % 3) { document.querySelectorAll('.maskotka:not(.poza-ekranem)').forEach(ozyw); return; }
    document.querySelectorAll('.motorek:not(.poza-ekranem, .jedzie)').forEach((el) => {
      el.classList.remove('zyje');
      void el.offsetWidth;
      el.classList.add('zyje');
    });
  }, 6000);
  document.addEventListener('pointermove', patrz, { passive: true });
  document.addEventListener('pointerdown', patrz, { passive: true });
  // Pyszczek rusza się, gdy telefon czyta na głos.
  document.addEventListener('mowa', (e) => {
    document.querySelectorAll('.maskotka').forEach((el) => {
      if (el.classList.contains('mowi') === e.detail.trwa) return;
      lagodnie(el, () => {
        el.classList.toggle('mowi', e.detail.trwa);
        if (e.detail.trwa) el.classList.remove(...ZAJECIA);
      });
    });
  });
}
