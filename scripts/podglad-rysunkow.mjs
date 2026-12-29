// Podgląd wszystkich rysunków w powiększeniu: maskotki z minami, znaczniki drogi, skarby, obrazki —
// do poprawiania rysunków. Użycie: node scripts/podglad-rysunkow.mjs <plik.png>
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { maskotkaSVG, GATUNKI } from '../app/js/maskotka.js';
import { pojazdSVG, POJAZDY } from '../app/js/sceny.js';
import { skarbSVG, STYLE_SKARBOW } from '../app/js/skarby.js';
import { obrazek, RYSOWANE } from '../app/js/obrazki.js';

const css = ['styl', 'postacie'].map((p) => readFileSync(`app/css/${p}.css`, 'utf8')).join('');
const html = `<style>${css} body{background:#fff8e8} .rzad{display:flex;gap:14px;padding:14px;align-items:end}
.maskotka{width:180px} .m{width:200px;padding-top:30px} .m svg{overflow:visible;width:100%} .siatka{display:grid;grid-template-columns:repeat(10,1fr);gap:8px;padding:14px;font-size:84px} *{transition:none!important} *{animation-play-state:paused!important}</style>
<div class="rzad">${Object.keys(GATUNKI).map((g) => `<div class="maskotka">${maskotkaSVG({ gatunek: g })}</div>`).join('')}</div>
${['macha', 'cieszy', 'smutny', 'zdziwiony', 'mysli'].map((n) => `<div class="rzad">${Object.keys(GATUNKI).map((g) => `<div class="maskotka ${n}">${maskotkaSVG({ gatunek: g })}</div>`).join('')}</div>`).join('')}
<div class="rzad">${POJAZDY.map((p) => `<div class="m">${pojazdSVG(p)}</div>`).join('')}</div>
${['', 'otwarta'].map((k) => `<div class="rzad ${k}" style="padding-top:70px">${STYLE_SKARBOW.map((st) => `<div class="skrzynia" style="width:180px">${skarbSVG(st)}</div>`).join('')}</div>`).join('')}
<div class="siatka">${RYSOWANE.map((z) => `<div>${obrazek(z)}</div>`).join('')}</div>`;
const b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const p = await b.newPage({ viewport: { width: 1000, height: 760 } });
await p.setContent(html);
await p.waitForTimeout(300);
await p.screenshot({ path: process.argv[2], fullPage: true });
await b.close();
