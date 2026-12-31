// Znaczniki postępu na drodze: tygrys na motorze, lisek z piłką, kucyk, panda-kulka, jednorożec.
// Wspólny układ: viewBox 0 -32 160 142, ziemia na y≈108. Fazy jazdy (start, pęd, hamowanie)
// i drobne ruchy na postoju są w css/postacie.css.
import { K, lancuch, staw } from './rysuj.js';

const svg = (kl, tresc) => `<svg class="${kl}" viewBox="0 -32 160 142" aria-hidden="true">${tresc}</svg>`;
const cien = (x = 80, r = 46) => `<ellipse class="pj-cien" cx="${x}" cy="108" rx="${r}" ry="4" fill="#000" opacity=".2"/>`;
const ped = '<path class="pj-ped" d="M-2 40 H-30 M2 62 H-38 M-4 84 H-26" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0"/>';

// Głowa pluszaka zwrócona w prawo; środek w (0,0), staw na karku.
function glowa({ futro, jasne, ucho, uszyKolor, szpic, pregi, gogle, laty, maska }) {
  const kol = uszyKolor ?? futro;
  const u = szpic
    ? (x, kl) => staw(kl, x, -14, `<path d="M${x - 11} -8 L${x - 7} -35 L${x + 11} -16 Z" fill="${kol}" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/><path d="M${x - 6} -14 L${x - 4} -26 L${x + 4} -17 Z" fill="${ucho}"/>`)
    : (x, kl) => staw(kl, x, -14, `<circle cx="${x}" cy="-18" r="8.500" fill="${kol}" stroke="${K}" stroke-width="3.500"/><circle cx="${x}" cy="-17" r="4" fill="${ucho}"/>`);
  const oko = (x) => `<g class="pj-oko" style="transform-origin:${x}px 0px">${laty ? `<ellipse cx="${x}" cy="0" rx="7" ry="8.500" fill="${uszyKolor}"/><circle cx="${x + 0.6}" cy="-.5" r="3.800" fill="#fff"/><circle cx="${x + 1.3}" cy="0" r="2.500" fill="${K}"/>` : `<ellipse cx="${x}" cy="0" rx="3.800" ry="4.800" fill="${K}"/><circle cx="${x + 1.3}" cy="-1.800" r="1.500" fill="#fff"/>`}</g>`;
  return `<g class="pj-glowa" style="transform-origin:-4px 16px">
    ${u(-14, 'pj-ucho')}${u(15, 'pj-ucho pj-ucho2')}
    <ellipse cx="0" cy="0" rx="24" ry="20.500" fill="${futro}" stroke="${K}" stroke-width="4"/>
    <ellipse cx="-9" cy="-10" rx="8" ry="4" transform="rotate(-28 -9 -10)" fill="${jasne}" opacity=".8"/>
    ${pregi ? `<path d="M-3 -19.500 L4 -19.500 L1 -10 Z M-11 -17 L-6 -18.500 L-5 -10 Z M-22 -5 L-13 -2 L-22 1 Z M-21 5 L-13 6 L-18 10 Z" fill="${K}"/>` : ''}
    ${maska ? '<path d="M-20 6 Q-6 0 3 7 Q14 0 22 4 Q18 18 0 18.500 Q-14 18 -20 6 Z" fill="#fff"/>' : ''}
    <g class="pj-twarz">
      ${oko(-2)}${oko(14)}
      <ellipse cx="8" cy="10" rx="10" ry="6.500" fill="${laty ? '#fff' : '#fff8f0'}"/>
      <path d="M5 5 h7 l-3.500 4 z" fill="${pregi ? '#e64980' : K}" stroke="${K}" stroke-width="1.500" stroke-linejoin="round"/>
      <path class="pj-usta" d="M3 11.500 Q8.500 17 14 11.500 Z" fill="#a61e4d" stroke="${K}" stroke-width="2" stroke-linejoin="round" style="transform-origin:8px 11px"/>
      <ellipse cx="-8" cy="9" rx="4" ry="2.800" fill="#ff8787" opacity=".6"/>
      ${gogle ? `<g class="pj-gogle"><path d="M-23 -7 Q0 -17 23 -7" fill="none" stroke="${K}" stroke-width="5"/>${[-3, 14].map((x) => `<circle cx="${x}" cy="-11" r="7.500" fill="#a5d8ff" stroke="${K}" stroke-width="3"/><path d="M${x - 3.5} -13 q1.500 -2.500 4 -2.500" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')}</g>` : ''}
    </g>
  </g>`;
}

function kolo(x) {
  const szprychy = [0, 45, 90, 135].map((k) => `<path d="M${x - 13} 86 H${x + 13}" transform="rotate(${k} ${x} 86)" stroke="#adb5bd" stroke-width="2"/>`).join('');
  return `${staw('pj-kolo', x, 86, `<circle cx="${x}" cy="86" r="17.500" fill="#e9ecef" stroke="#212529" stroke-width="8.500"/>
    <circle cx="${x}" cy="86" r="21" fill="none" stroke="#495057" stroke-width="2.500" stroke-dasharray="4 4.250"/>
    ${szprychy}<circle cx="${x}" cy="86" r="13" fill="none" stroke="#868e96" stroke-width="2"/><circle cx="${x}" cy="77" r="2" fill="#ff922b"/>`)}
    <circle cx="${x}" cy="86" r="4.500" fill="#ced4da" stroke="#212529" stroke-width="2.500"/>
    <path d="M${x - 12} 79 A14 14 0 0 1 ${x - 3} 73" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".9"/>`;
}

export function motorekSVG() {
  const f = '#f59f1a';
  const prega = (d) => `<path d="${d}" stroke="${K}" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  const ogon = (d, kl, na = '') => ({ d, w: 7, kolor: f, kl, na: `<path d="${d}" fill="none" stroke="${K}" stroke-width="7" stroke-dasharray="3.500 5.500" stroke-dashoffset="-3"/>${na}` });
  return svg('pj-motor', `${cien(80, 62)}
  <g class="pj-jazda" style="transform-origin:34px 107px">
    <path class="pj-swiatlo" d="M134 50 L186 34 V84 Z" fill="#fff3bf" opacity="0"/>
    ${ped}
    <path d="M34 86 L66 78" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M34 86 L66 78" stroke="#adb5bd" stroke-width="4" stroke-linecap="round"/>
    ${kolo(34)}
    <g class="pj-widelec">
      <path d="M126 86 L113 42" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M126 86 L113 42" stroke="#dee2e6" stroke-width="4.500" stroke-linecap="round"/>
      ${kolo(126)}
      <path d="M106 74 A25 25 0 0 1 146 71 L141 75 A19 19 0 0 0 111 78 Z" fill="#e8590c" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    </g>
    <g class="pj-buda">
      <path d="M72 90 H46 Q34 92 18 86" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M72 90 H46 Q34 92 18 86" fill="none" stroke="#ced4da" stroke-width="5" stroke-linecap="round"/>
      <path d="M58 66 H100 L104 78 L92 94 H68 Z" fill="#868e96" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>
      <path d="M66 73 H98 M67 79 H98 M69 85 H95" stroke="#495057" stroke-width="2.500"/><circle cx="82" cy="85" r="6" fill="#dee2e6" stroke="${K}" stroke-width="2.500"/>
      <path d="M12 62 Q22 54 44 60 L58 62 L54 72 Q32 60 16 70 Z" fill="#e8590c" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/><rect x="9" y="61" width="7" height="8" rx="2" fill="#ff6b6b" stroke="${K}" stroke-width="2.500"/>
      <path d="M40 60 Q44 50 58 53 L80 56 L78 66 H52 Q42 66 40 60 Z" fill="#7a4526" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>
      <path d="M74 62 Q76 44 96 42 H110 Q120 46 116 58 Q108 70 92 70 H80 Q73 70 74 62 Z" fill="#e8590c" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>
      <path d="M84 50 Q90 46 98 46" stroke="#ffc078" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M92 69 L98 58 L103 67 Z M80 69 L85 60 L90 69 Z M106 62 L108 52 L114 59 Z" fill="${K}"/>
      <path d="M114 46 L109 38 H99" fill="none" stroke="${K}" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M116 40 Q126 28 122 16 Q112 24 110 38 Z" fill="#a5d8ff" opacity=".85" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="125" cy="50" rx="9" ry="9.500" fill="#ced4da" stroke="${K}" stroke-width="3.500"/><ellipse cx="129" cy="50" rx="5" ry="7" fill="#ffe066" stroke="${K}" stroke-width="2"/>
      <g class="pj-kierowca" style="transform-origin:60px 58px">
        ${lancuch([ogon('M48 54 Q36 56 28 48', 'pj-ogon'), ogon('M28 48 Q20 40 20 30', 'pj-ogon2'), ogon('M20 30 Q20 20 12 16', 'pj-ogon3', `<circle cx="12" cy="16" r="3.800" fill="${K}"/>`)], 6)}
        <path d="M46 58 Q42 32 62 26 Q80 26 80 44 Q78 58 66 61 Z" fill="#d9480f" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M70 29 Q80 32 79 45 Q77 56 68 60 Q74 44 70 29 Z" fill="#fff8f0"/><path d="M51 42 l9 2 M49 50 l10 2" stroke="${K}" stroke-width="3" stroke-linecap="round" opacity=".35"/>
        ${lancuch([{ d: 'M58 58 L80 62', w: 13, kolor: '#1864ab', kl: 'pj-udo' }, { d: 'M80 62 L74 82', w: 11, kolor: '#1864ab', kl: 'pj-lydka', na: `<path d="M69 80 h11 q8 1 8 8 h-19 z" fill="#7a4526" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>` }], 7)}
        ${lancuch([{ d: 'M56 28 Q46 24 38 28', w: 7, kolor: '#fa5252', kl: 'pj-szal' }, { d: 'M38 28 Q30 32 22 27', w: 7, kolor: '#fa5252', kl: 'pj-szal2', na: '<path d="M27 27 v6" stroke="#fff" stroke-width="2.500"/>' }], 6)}
        <g transform="translate(71 4)">${glowa({ futro: f, jasne: '#ffd08a', ucho: '#ffc9b9', pregi: true, gogle: true })}</g>
        <path d="M56 27 Q68 34 82 28" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M56 27 Q68 34 82 28" fill="none" stroke="#fa5252" stroke-width="7" stroke-linecap="round"/>
        ${lancuch([{ d: 'M64 37 L84 48', w: 10, kolor: '#d9480f', kl: 'pj-ramie' }, { d: 'M84 48 L100 39', w: 8.5, kolor: f, kl: 'pj-lokiec', na: `${prega('M89 41 l4 6')}<circle cx="101" cy="38.500" r="6.500" fill="${f}" stroke="${K}" stroke-width="3"/>` }], 6)}
      </g>
    </g>
  </g>`);
}

function noga(x, y, kolor, but, kl) {
  return lancuch([
    { d: `M${x} ${y} L${x + 3} ${y + 14}`, w: 10, kolor, kl: `pj-udo ${kl}` },
    { d: `M${x + 3} ${y + 14} L${x} ${y + 28}`, w: 9, kolor, kl: `pj-lydka ${kl}`, na: but(x, y + 28) },
  ], 7);
}

function pilkaSVG() {
  const f = '#e8590c';
  const but = (x, y) => `<path d="M${x - 6} ${y - 4} h9 q9 2 9 8 h-18 z" fill="#ffd43b" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
  return svg('pj-lis', `${cien(76, 34)}${ped}
  <g class="pj-biegacz" style="transform-origin:72px 106px">
    ${lancuch([{ d: 'M60 68 Q48 74 40 68', w: 9, kolor: f, kl: 'pj-ogon' }, { d: 'M40 68 Q28 62 24 50', w: 17, kolor: f, kl: 'pj-ogon2' }, { d: 'M24 50 Q20 42 12 38', w: 12, kolor: '#fff', kl: 'pj-ogon3' }], 7)}
    ${lancuch([{ d: 'M82 50 L94 60', w: 9, kolor: '#1864ab', kl: 'pj-ramie pj-b' }, { d: 'M94 60 L104 50', w: 8, kolor: f, kl: 'pj-lokiec pj-b' }], 6)}
    ${noga(78, 74, '#c2480a', but, 'pj-b')}${noga(68, 74, f, but, 'pj-a')}
    <path d="M54 72 Q50 42 72 40 Q92 42 90 72 Q72 80 54 72 Z" fill="#1971c2" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M55 68 Q72 76 90 68 L91 78 Q72 86 53 78 Z" fill="#fff" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>
    <text x="74" y="66" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="17" fill="#fff">10</text>
    <g transform="translate(76 20) scale(1.080)">${glowa({ futro: f, jasne: '#ffb27a', ucho: '#fff', szpic: true, maska: true })}</g>
    ${lancuch([{ d: 'M62 50 L52 62', w: 10, kolor: '#1971c2', kl: 'pj-ramie pj-a' }, { d: 'M52 62 L62 72', w: 8.5, kolor: f, kl: 'pj-lokiec pj-a' }], 6)}
  </g>
  <g class="pj-pilka">${staw('pj-toczy', 126, 92, `<circle cx="126" cy="92" r="14" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M126 85 l6.500 5 -2.500 7.500 h-8 l-2.500 -7.500 z" fill="${K}"/><path d="M126 85 v-6 M132.500 90 l6 -2 M130 97.500 l4 5 M122 97.500 l-4 5 M119.500 90 l-6 -2" stroke="${K}" stroke-width="2.500"/>`)}</g>`);
}

function pandaKulkaSVG() {
  const c = '#3a3029';
  const lapa = (x, y) => `<circle cx="${x}" cy="${y}" r="3.500" fill="#8d8178"/>`;
  return svg('pj-panda', `${cien(78, 34)}${ped}
  <g class="pj-kula" style="transform-origin:78px 72px">
    <circle cx="52" cy="94" r="7" fill="#fff" stroke="${K}" stroke-width="3.500"/>
    ${lancuch([{ d: 'M98 62 L112 72', w: 13, kolor: c, kl: 'pj-ramie pj-b' }, { d: 'M112 72 L120 60', w: 12, kolor: c, kl: 'pj-lokiec pj-b', na: lapa(120, 60) }], 6)}
    <ellipse cx="78" cy="78" rx="30" ry="27" fill="#fff" stroke="${K}" stroke-width="4"/>
    <path d="M50 70 Q60 54 78 53 Q96 54 106 70 Q92 62 78 62 Q62 62 50 70 Z" fill="${c}"/>
    ${staw('pj-udo pj-a', 62, 92, `<ellipse cx="62" cy="98" rx="13" ry="9" fill="${c}" stroke="${K}" stroke-width="3"/><ellipse cx="62" cy="99" rx="5.500" ry="3.500" fill="#8d8178"/>`)}
    ${staw('pj-udo pj-b', 96, 92, `<ellipse cx="96" cy="98" rx="13" ry="9" fill="${c}" stroke="${K}" stroke-width="3"/><ellipse cx="96" cy="99" rx="5.500" ry="3.500" fill="#8d8178"/>`)}
    <g class="pj-chowa"><g transform="translate(78 32) scale(1.280)">${glowa({ futro: '#fff', jasne: '#fff', ucho: '#5c5148', uszyKolor: c, laty: true })}</g></g>
    ${lancuch([{ d: 'M58 64 L46 76', w: 13, kolor: c, kl: 'pj-ramie pj-a' }, { d: 'M46 76 L56 88', w: 12, kolor: c, kl: 'pj-lokiec pj-a', na: lapa(56, 88) }], 6)}
  </g>`);
}

// Kucyk z boku w galopie; jednorożec to ten sam szkielet z rogiem, tęczową grzywą i skrzydłem.
function kucykSVG({ jednorozec = false } = {}) {
  const f = jednorozec ? '#fbefff' : '#b5652e';
  const dalekie = jednorozec ? '#e5cff2' : '#8f4c20';
  const kopyto = jednorozec ? '#cc5de8' : '#4a2511';
  const pysk = jednorozec ? '#fcc2d7' : '#f6dcc0';
  const grzywa = jednorozec ? ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa'] : ['#4a2511', '#7a4526', '#58301a', '#6b3a1c', '#4a2511'];
  const noga = (x, kolor, kl) => lancuch([
    { d: `M${x} 64 L${x + 2} 82`, w: 11, kolor, kl: `pj-kon-udo ${kl}` },
    { d: `M${x + 2} 82 L${x} 100`, w: 7.5, kolor, kl: `pj-kon-lydka ${kl}`, na: `<path d="M${x - 6} 98 h11 l3 9 h-16 z" fill="${kopyto}" stroke="${K}" stroke-width="2.500" stroke-linejoin="round"/>` },
  ], 6);
  const pasmo = (p, i, w) => lancuch([
    { d: `M${p[0]} ${p[1]} Q${p[2]} ${p[3]} ${p[4]} ${p[5]}`, w, kolor: grzywa[i % grzywa.length], kl: `pj-wlos g${i % 3}` },
    { d: `M${p[4]} ${p[5]} Q${p[6]} ${p[7]} ${p[8]} ${p[9]}`, w: w - 1.5, kolor: grzywa[i % grzywa.length], kl: `pj-wlos2 g${i % 3}` },
  ], 5);
  const kadlub = 'M36 60 C34 42 54 40 72 44 C88 47 98 40 110 46 C118 56 112 74 98 75 C84 78 66 76 54 76 C42 76 37 70 36 60 Z';
  const szyja = 'M90 54 C94 40 98 24 108 10 L126 24 C120 36 118 50 112 64 Z';
  // Szyja kiwa się razem z głową, a jej kontur leży pod wypełnieniem tułowia, żeby nie było szwu.
  const kark = (tresc) => staw('pj-szyja', 100, 58, tresc);
  return svg(jednorozec ? 'pj-jednorozec' : 'pj-kucyk', `${cien(76, 46)}${ped}
  <g class="pj-galop" style="transform-origin:76px 104px">
    ${[4, 3, 2, 1, 0].slice(jednorozec ? 0 : 1).map((i) => pasmo([40, 50 + i * 2, 26 - i, 44 + i * 4, 20 - i, 58 + i * 4, 14 - i, 72 + i * 4, 4 + i * 2, 74 + i * 5], i, 8)).join('')}
    ${noga(56, dalekie, 'n1')}${noga(98, dalekie, 'n3')}
    ${kark(`<path d="${szyja}" fill="${K}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`)}
    <path d="${kadlub}" fill="${f}" stroke="${K}" stroke-width="7"/><path d="${kadlub}" fill="${f}"/>
    ${kark(`<path d="${szyja}" fill="${f}"/>`)}
    <path d="M42 68 C56 78 90 78 106 68 C100 76 84 76 70 75 C56 76 46 74 42 68 Z" fill="${K}" opacity=".16"/><path d="M48 50 Q58 45 68 47" stroke="#fff" stroke-width="4" opacity=".45" stroke-linecap="round" fill="none"/>
    ${noga(48, f, 'n2')}${noga(106, f, 'n4')}
    ${jednorozec
    ? staw('pj-skrzydlo', 76, 52, `<path d="M84 56 C70 58 50 44 40 14 C54 16 60 20 64 24 C62 16 62 12 60 6 C78 12 94 34 84 56 Z" fill="#fff" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/><path d="M52 24 Q62 42 76 48 M66 22 Q74 38 80 46" stroke="#d0a6f5" stroke-width="2.500" fill="none" stroke-linecap="round"/>`)
    : `<path d="M62 43 Q76 48 90 45 L92 58 Q76 64 60 57 Z" fill="#e03131" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M61 54 Q76 60 92 55" stroke="#ffd43b" stroke-width="2.500" fill="none"/>`}
    ${kark(`<g class="pj-kon-glowa" style="transform-origin:114px 16px">
      ${jednorozec ? `<path d="M120 0 L134 -24 L130 4 Z" fill="#fcc419" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M125 -5 l5 2 M129 -13 l3 1.500" stroke="#e67700" stroke-width="2"/>` : ''}
      ${staw('pj-ucho', 114, 2, `<path d="M108 4 C104 -6 108 -14 114 -18 C120 -10 122 -4 120 4 Z" fill="${f}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M112 0 C110 -6 112 -10 114 -12 C117 -8 118 -4 117 0 Z" fill="${pysk}"/>`)}
      <path d="M104 16 C104 2 118 -5 128 2 C136 8 148 13 153 21 C157 31 149 37 139 35 C130 35 124 32 118 31 C108 29 104 24 104 16 Z" fill="${f}" stroke="${K}" stroke-width="3.500"/>
      <path d="M141 13 C147 15 151 18 153 22 C156 31 149 36 140 34 C135 28 136 18 141 13 Z" fill="${pysk}"/>
      <ellipse cx="149" cy="22" rx="1.800" ry="2.400" fill="${K}"/><path d="M138 30 Q144 32 149 29" stroke="${K}" stroke-width="2.200" fill="none" stroke-linecap="round"/>
      <g class="pj-oko" style="transform-origin:126px 12px"><ellipse cx="126" cy="12" rx="4.200" ry="5" fill="${K}"/><circle cx="127.500" cy="10" r="1.700" fill="#fff"/></g>${jednorozec ? `<path d="M122 8 l-4 -3 M124 6 l-2 -4" stroke="${K}" stroke-width="2" stroke-linecap="round"/>` : ''}
      <ellipse cx="128" cy="23" rx="4" ry="2.800" fill="#ff8787" opacity=".5"/>
      ${jednorozec ? '' : `<path d="M133 4 Q130 20 134 34 M104 14 Q118 24 133 18" stroke="#e03131" stroke-width="3" fill="none"/>`}
    </g>
    ${[4, 3, 2, 1, 0].map((i) => pasmo([112 - i * 4, 0 + i * 10, 102 - i * 4, 2 + i * 10, 96 - i * 4, 12 + i * 10, 92 - i * 4, 20 + i * 9, 84 - i * 4, 20 + i * 9], i, 9)).join('')}`)}
    ${kark(pasmo([112, -2, 122, -6, 126, 0, 129, 4, 130, 9], 1, 7))}
  </g>`);
}

// Sylwestrowa rakieta z misiem w okienku; leci nad ziemią, więc cień jest osobno.
function rakietaSVG() {
  return svg('pj-rakieta', `${cien(80, 44)}
  <g class="pj-lot" style="transform-origin:80px 58px">
    ${ped}
    <g class="pj-plomien" style="transform-origin:26px 58px"><path d="M28 40 Q-12 44 -20 58 Q-12 72 28 76 Z" fill="#ff922b" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/><path d="M28 48 Q4 50 -2 58 Q4 66 28 68 Z" fill="#ffe066"/></g>
    <path d="M52 34 L26 6 H54 L82 30 Z M52 82 L26 104 H54 L82 86 Z" fill="#fa5252" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M30 32 Q92 14 124 34 Q146 46 154 58 Q146 70 124 82 Q92 102 30 84 Q22 58 30 32 Z" fill="#3b4db8" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M124 34 Q146 46 154 58 Q146 70 124 82 Q132 58 124 34 Z" fill="#ffd43b" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>
    <path d="M40 34 Q34 58 40 82" fill="none" stroke="#ffd43b" stroke-width="6"/>
    <circle cx="80" cy="57" r="29" fill="#a5d8ff" stroke="${K}" stroke-width="4"/>
    <g transform="translate(78 60)">${glowa({ futro: '#f4fbff', jasne: '#fff', ucho: '#a9cde6' })}</g>
    <path d="M60 42 Q66 34 76 33" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>
  </g>`);
}

export const POJAZDY = ['motor', 'pilka', 'kucyk', 'panda', 'jednorozec', 'rakieta'];

export function pojazdSVG(rodzaj = 'motor') {
  switch (rodzaj) {
    case 'pilka': return pilkaSVG();
    case 'kucyk': return kucykSVG();
    case 'jednorozec': return kucykSVG({ jednorozec: true });
    case 'panda': return pandaKulkaSVG();
    case 'rakieta': return rakietaSVG();
    default: return motorekSVG();
  }
}
