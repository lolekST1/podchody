// Skarby na finał — każdy styl gry ma własny. Otwieranie robi CSS po klasie .otwarta na scenie:
// sk-wieko (odchyla się), sk-lewe/sk-prawe (rozchodzą się), sk-wyskok (wyskakuje), sk-blask (świeci).
// Wspólny układ: viewBox 0 0 220 190, podłoże na y≈182.

const K = '#3b1d08';

const DEFS = `<defs>
    <linearGradient id="sk-drewno" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c0703a"/><stop offset="1" stop-color="#8a4b22"/></linearGradient>
    <linearGradient id="sk-zloto" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3bf"/><stop offset=".45" stop-color="#fcc419"/><stop offset="1" stop-color="#e67700"/></linearGradient>
    <linearGradient id="sk-lakier" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff922b"/><stop offset="1" stop-color="#e8590c"/></linearGradient>
    <linearGradient id="sk-krysztal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3e8ff"/><stop offset=".5" stop-color="#d0a6f5"/><stop offset="1" stop-color="#a5b4fc"/></linearGradient>
    <linearGradient id="sk-bambus" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1d08a"/><stop offset="1" stop-color="#d9a94f"/></linearGradient>
    <radialGradient id="sk-swiatlo" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#fff9db"/><stop offset=".5" stop-color="#ffe066" stop-opacity=".8"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient>
  </defs>`;
const cien = '<ellipse cx="110" cy="182" rx="92" ry="7" fill="#000" opacity=".15"/>';
const blask = (y = 80) => `<ellipse class="sk-blask" cx="110" cy="${y}" rx="95" ry="70" fill="url(#sk-swiatlo)"/>`;
const moneta = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#sk-zloto)" stroke="#a65e00" stroke-width="2"/>`;
const monety = moneta(70, 86, 11) + moneta(96, 80, 12) + moneta(124, 84, 11) + moneta(150, 82, 10);
const gwiazda = (x, y, s = 1, f = '#ffd43b', k = '#e67700') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -20 L6 -7 L20 -5 L10 5 L13 19 L0 12 L-13 19 L-10 5 L-20 -5 L-6 -7 Z" fill="${f}" stroke="${k}" stroke-width="2.5" stroke-linejoin="round"/>`;

// Kufer motocyklowy: lakier w tygrysie pręgi, zatrzaski, odblask; w środku prezent.
const kufer = `${cien}
  <rect x="34" y="78" width="152" height="24" fill="#5c2d0e"/>
  ${blask()}
  <g class="sk-wyskok">${monety}<rect x="86" y="42" width="48" height="44" rx="4" fill="#4dabf7" stroke="${K}" stroke-width="4"/><path d="M110 42 V86 M86 62 H134" stroke="#ffd43b" stroke-width="8"/><path d="M110 42 Q92 20 88 32 Q90 42 110 42 Q130 42 132 32 Q128 20 110 42 Z" fill="#ffd43b" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/></g>
  <g class="sk-korpus">
    <path d="M28 88 H192 L184 164 Q183 174 172 174 H48 Q37 174 36 164 Z" fill="url(#sk-lakier)" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M31 104 L58 112 L33 120 Z M34 132 L64 140 L36 150 Z M189 104 L162 112 L187 120 Z M186 132 L156 140 L184 150 Z" fill="${K}"/>
    <rect x="78" y="136" width="64" height="20" rx="10" fill="#fa5252" stroke="${K}" stroke-width="4"/><path d="M88 143 H118" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <circle cx="110" cy="112" r="13" fill="url(#sk-zloto)" stroke="${K}" stroke-width="4"/><path d="M110 107 v10" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g class="sk-wieko">
    <path d="M26 92 L34 46 Q38 28 56 28 H164 Q182 28 186 46 L194 92 Z" fill="url(#sk-lakier)" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M70 28 L82 54 L92 28 Z M100 28 L110 60 L120 28 Z M128 28 L138 54 L150 28 Z M31 62 L56 68 L29 76 Z M189 62 L164 68 L191 76 Z" fill="${K}"/>
    <path d="M52 40 Q56 36 62 36" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>
    <rect x="54" y="80" width="18" height="20" rx="4" fill="#dee2e6" stroke="${K}" stroke-width="4"/><rect x="148" y="80" width="18" height="20" rx="4" fill="#dee2e6" stroke="${K}" stroke-width="4"/>
  </g>`;

// Puchar mistrzów: pokrywka odskakuje, ze środka wylatuje piłka.
const puchar = `${cien}
  <g class="sk-wyskok"><circle cx="110" cy="34" r="24" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M110 23 l10 7 -4 12 h-12 l-4 -12 z" fill="${K}"/><path d="M110 23 V10 M120 30 L133 26 M116 42 L124 54 M104 42 L96 54 M100 30 L87 26" stroke="${K}" stroke-width="3"/></g>
  <ellipse cx="110" cy="60" rx="52" ry="9" fill="#a65e00" stroke="${K}" stroke-width="4"/>
  ${blask(66)}
  <g class="sk-korpus">
    <path d="M60 68 H34 Q24 112 78 116 M160 68 H186 Q196 112 142 116" fill="none" stroke="${K}" stroke-width="17" stroke-linecap="round"/>
    <path d="M60 68 H34 Q24 112 78 116 M160 68 H186 Q196 112 142 116" fill="none" stroke="url(#sk-zloto)" stroke-width="9" stroke-linecap="round"/>
    <path d="M58 60 Q110 78 162 60 Q162 124 118 134 V152 H102 V134 Q58 124 58 60 Z" fill="url(#sk-zloto)" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M71 74 Q72 104 90 118" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"/>
    ${gwiazda(112, 98, 0.95, '#fff', '#e67700')}
    <path d="M78 152 H142 L148 164 H72 Z" fill="url(#sk-zloto)" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="58" y="162" width="104" height="20" rx="4" fill="#1971c2" stroke="${K}" stroke-width="5"/><rect x="88" y="167" width="44" height="10" rx="2" fill="url(#sk-zloto)"/>
  </g>
  <g class="sk-wieko"><path d="M54 62 Q58 34 110 30 Q162 34 166 62 Q110 78 54 62 Z" fill="url(#sk-zloto)" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="110" cy="22" r="10" fill="url(#sk-zloto)" stroke="${K}" stroke-width="4"/><path d="M72 52 Q80 42 96 40" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/></g>`;

const podkowa = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -16 Q-22 18 0 20 Q22 18 14 -16" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M-14 -16 Q-22 18 0 20 Q22 18 14 -16" fill="none" stroke="#ced4da" stroke-width="8" stroke-linecap="round"/><path d="M-16 -6 v1 M-13 8 v1 M16 -6 v1 M13 8 v1" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/></g>`;

// Skrzynia ze stadniny: drewno, podkowy zamiast zamka, w środku złoto i marchewki.
const skrzynia = `${cien}
  <rect x="30" y="80" width="160" height="22" fill="#5c2d0e"/>
  ${blask()}
  <g class="sk-wyskok">
    ${[[74, -16], [146, 16]].map(([x, k]) => `<g transform="rotate(${k} ${x} 90)"><path d="M${x} 48 Q${x - 16} 30 ${x - 10} 24 Q${x - 2} 28 ${x} 38 Q${x + 2} 22 ${x + 10} 24 Q${x + 14} 34 ${x} 48 Z" fill="#51cf66" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M${x - 13} 48 Q${x} 40 ${x + 13} 48 L${x + 4} 96 H${x - 4} Z" fill="#ff922b" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`).join('')}
    ${gwiazda(110, 58, 1.1)}${monety}
  </g>
  <g class="sk-korpus">
    <rect x="26" y="88" width="168" height="86" rx="10" fill="url(#sk-drewno)" stroke="${K}" stroke-width="5"/>
    <path d="M30 116 h160 M30 146 h160" stroke="#6b3412" stroke-width="3" opacity=".6"/>
    <rect x="44" y="88" width="16" height="86" fill="url(#sk-zloto)" stroke="${K}" stroke-width="3"/><rect x="160" y="88" width="16" height="86" fill="url(#sk-zloto)" stroke="${K}" stroke-width="3"/>
    ${podkowa(110, 126, 1.25)}
  </g>
  <g class="sk-wieko">
    <path d="M26 92 V64 Q26 22 110 22 Q194 22 194 64 V92 Z" fill="url(#sk-drewno)" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M34 60 Q110 38 186 60" stroke="#6b3412" stroke-width="3" fill="none" opacity=".6"/>
    <path d="M44 92 V40 M176 92 V40" stroke="${K}" stroke-width="19"/><path d="M44 92 V40 M176 92 V40" stroke="url(#sk-zloto)" stroke-width="13"/>
    ${podkowa(110, 60, 0.75)}
  </g>`;

// Kosz z bambusa: pokrywa unosi się i wygląda spod niej mała panda.
const splot = Array.from({ length: 4 }, (_, w) => Array.from({ length: 7 }, (_, i) => `<path d="M${51 + i * 16 + (w % 2) * 8} ${106 + w * 18} h11" stroke="#a87526" stroke-width="6" stroke-linecap="round"/>`).join('')).join('');
const kosz = `${cien}
  <ellipse cx="110" cy="90" rx="76" ry="13" fill="#7a5418" stroke="${K}" stroke-width="5"/>
  ${blask()}
  <g class="sk-wyskok">
    <circle cx="82" cy="40" r="11" fill="#212529"/><circle cx="138" cy="40" r="11" fill="#212529"/><ellipse cx="110" cy="66" rx="38" ry="33" fill="#fff" stroke="#212529" stroke-width="4"/>
    <ellipse cx="95" cy="63" rx="9" ry="12" transform="rotate(22 95 63)" fill="#212529"/><ellipse cx="125" cy="63" rx="9" ry="12" transform="rotate(-22 125 63)" fill="#212529"/>
    <circle cx="97" cy="62" r="4" fill="#fff"/><circle cx="123" cy="62" r="4" fill="#fff"/><ellipse cx="110" cy="75" rx="5.500" ry="3.800" fill="#212529"/>
    <path d="M103 82 Q110 89 117 82" fill="none" stroke="#212529" stroke-width="3" stroke-linecap="round"/><circle cx="84" cy="78" r="5" fill="#ff8787" opacity=".5"/><circle cx="136" cy="78" r="5" fill="#ff8787" opacity=".5"/>
  </g>
  <g class="sk-korpus">
    <path d="M34 90 Q110 112 186 90 L172 168 Q170 176 160 176 H60 Q50 176 48 168 Z" fill="url(#sk-bambus)" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    ${splot}
    <path d="M34 92 Q110 114 186 92" fill="none" stroke="${K}" stroke-width="17" stroke-linecap="round"/><path d="M34 92 Q110 114 186 92" fill="none" stroke="#69db7c" stroke-width="9" stroke-linecap="round"/>
    <path d="M62 100 v6 M96 104 v7 M130 104 v7 M162 99 v6" stroke="#2b8a3e" stroke-width="3"/>
  </g>
  <g class="sk-wieko">
    <path d="M28 88 Q34 46 110 42 Q186 46 192 88 Q110 110 28 88 Z" fill="url(#sk-bambus)" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M50 76 Q110 92 170 76 M64 62 Q110 72 156 62" fill="none" stroke="#a87526" stroke-width="5" stroke-dasharray="12 8" stroke-linecap="round"/>
    <rect x="92" y="28" width="36" height="16" rx="8" fill="#69db7c" stroke="${K}" stroke-width="4"/>
    <path d="M124 32 Q140 12 162 18 Q152 38 124 36 Z" fill="#40c057" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>
  </g>`;

// Kryształowa szkatułka: dwa skrzydła rozchylają się jak kwiat, w górę unosi się gwiazda.
const skrzydlo = (kl, lustro) => `<g class="${kl}"><g ${lustro ? 'transform="matrix(-1 0 0 1 220 0)"' : ''}>
    <path d="M34 94 L44 46 L78 24 H110 V94 Z" fill="url(#sk-krysztal)" stroke="#5f3dc4" stroke-width="5" stroke-linejoin="round"/>
    <path d="M44 46 L82 56 L110 52 M82 56 L78 24 M82 56 L70 94" fill="none" stroke="#fff" stroke-width="3.500" opacity=".8"/></g></g>`;
const szkatulka = `${cien}
  <path d="M38 92 H182 V106 H38 Z" fill="#7048b6"/>
  ${blask()}
  <g class="sk-wyskok">
    ${['#ff8787', '#ffd43b', '#8ce99a', '#74c0fc', '#b197fc'].map((f, i) => `<path d="M${52 + i * 5} 96 A${58 - i * 5} ${66 - i * 5} 0 0 1 ${168 - i * 5} 96" fill="none" stroke="${f}" stroke-width="5.500"/>`).join('')}
    ${gwiazda(110, 58, 1.5)}${gwiazda(66, 34, 0.55, '#fff', '#cc5de8')}${gwiazda(156, 36, 0.6, '#ffc9de', '#cc5de8')}
  </g>
  <g class="sk-korpus">
    <path d="M30 94 H190 L176 158 L156 174 H64 L44 158 Z" fill="url(#sk-krysztal)" stroke="#5f3dc4" stroke-width="5" stroke-linejoin="round"/>
    <path d="M30 94 L74 120 L110 98 L146 120 L190 94 M74 120 L64 174 M146 120 L156 174 M74 120 L110 172 L146 120" fill="none" stroke="#fff" stroke-width="3.500" opacity=".75" stroke-linejoin="round"/>
    <path d="M110 150 Q88 134 88 121 Q90 110 100 111 Q107 112 110 120 Q113 112 120 111 Q130 110 132 121 Q132 134 110 150 Z" fill="#f783ac" stroke="#5f3dc4" stroke-width="4" stroke-linejoin="round"/>
    <path d="M30 94 H190" stroke="#5f3dc4" stroke-width="12" stroke-linecap="round"/><path d="M30 94 H190" stroke="url(#sk-zloto)" stroke-width="5" stroke-linecap="round"/>
  </g>
  ${skrzydlo('sk-lewe')}${skrzydlo('sk-prawe', true)}`;

// Sylwestrowe pudło z zegarem na przodzie: wieko podskakuje, a ze środka strzelają balony i gwiazdy.
const balon = (x, y, f) => `<path d="M${x} ${y + 24} Q${x + 6} ${y + 50} ${x - 2} 92" fill="none" stroke="${K}" stroke-width="2.500"/><ellipse cx="${x}" cy="${y}" rx="19" ry="23" fill="${f}" stroke="${K}" stroke-width="4"/><ellipse cx="${x - 6}" cy="${y - 8}" rx="4" ry="7" fill="#fff" opacity=".6"/>`;
const pudlo = `${cien}
  <rect x="36" y="80" width="148" height="20" fill="#14183f"/>
  ${blask()}
  <g class="sk-wyskok">${balon(66, 38, '#ff6b6b')}${balon(154, 38, '#51cf66')}${gwiazda(110, 42, 1.5)}${gwiazda(90, 80, 0.6, '#fff', '#4263eb')}${gwiazda(132, 78, 0.6, '#ffc9de', '#cc5de8')}</g>
  <g class="sk-korpus">
    <path d="M34 90 H186 V168 Q186 176 176 176 H44 Q34 176 34 168 Z" fill="#364fc7" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    ${[[52, 108], [168, 108], [54, 156], [166, 156]].map(([x, y]) => gwiazda(x, y, 0.45)).join('')}
    <circle cx="110" cy="134" r="33" fill="#fffbe6" stroke="${K}" stroke-width="5"/>
    ${[0, 90, 180, 270].map((k) => `<path d="M110 106 v6" transform="rotate(${k} 110 134)" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <path d="M110 134 V113 M110 134 L104 118" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle cx="110" cy="134" r="4.500" fill="#fa5252"/>
  </g>
  <g class="sk-wieko"><rect x="26" y="68" width="168" height="26" rx="6" fill="#4c6ef5" stroke="${K}" stroke-width="5"/>
    <path d="M110 68 Q84 34 70 48 Q66 66 110 68 Q154 66 150 48 Q136 34 110 68 Z" fill="#ffd43b" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="110" cy="66" r="8" fill="#ffe066" stroke="${K}" stroke-width="4"/></g>`;

const SKARBY = { tygrysy: kufer, pilka: puchar, konie: skrzynia, pandy: kosz, jednorozce: szkatulka, sylwester: pudlo };

export function skarbSVG(styl = 'tygrysy') {
  const klucz = Object.hasOwn(SKARBY, styl) ? styl : 'tygrysy';
  return `<svg class="skarb-svg skarb-${klucz}" viewBox="0 0 220 190" aria-hidden="true">${DEFS}${SKARBY[klucz]}</svg>`;
}
export const STYLE_SKARBOW = Object.keys(SKARBY);
