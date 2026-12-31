// Visuels de promotion (PNG) pour réseaux sociaux, dans la charte du pack.
// Prérequis : node src/build.js (pour les aperçus de fiches).
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { FONTS, FONTS_SYMBOLS, AUTHOR, typo } = require('../template');

const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, 'dist', 'visuels');
const HTML = path.join(ROOT, 'dist', 'html');

const V_CSS = `
:root { --paper:#F4F1EA; --ink:#1C1F26; --ink-2:#5B6470; --accent:#C8432B; --rule:#D6D0C4; --code-bg:#E9E4D8; }
* { margin:0; padding:0; box-sizing:border-box; }
body { background: var(--paper); color: var(--ink); font-family: "Source Sans 3", sans-serif; }
.v { position: relative; overflow: hidden; background: var(--paper); padding: 64px; display: flex; flex-direction: column; }
.k { font-family: "Archivo Narrow", sans-serif; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--ink-2); font-size: 22px; border-bottom: 1.5px solid var(--ink); padding-bottom: 12px; display: flex; justify-content: space-between; }
.big { font-family: "Archivo Narrow", sans-serif; font-weight: 700; line-height: .88; }
.sub { font-family: "Archivo Narrow", sans-serif; font-weight: 700; }
.acc { color: var(--accent); }
.g { color: var(--ink-2); }
.author { font-family: "Archivo Narrow", sans-serif; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; font-size: 22px; color: var(--ink-2); }
.shot { border: 1.5px solid var(--rule); display: block; }
ol.l { list-style: none; }
ol.l li { display: flex; align-items: baseline; gap: 22px; border-bottom: 1.5px solid var(--rule); padding: 14px 0; }
ol.l li b { font-family: "Archivo Narrow", sans-serif; font-weight: 700; color: var(--accent); min-width: 120px; text-align: right; font-variant-numeric: tabular-nums; }
.foot { margin-top: auto; display: flex; justify-content: space-between; align-items: baseline; border-top: 1.5px solid var(--rule); padding-top: 14px; }
`;

const page = (w, h, inner) => `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<link rel="stylesheet" href="${FONTS}"><link rel="stylesheet" href="${FONTS_SYMBOLS}">
<style>${V_CSS}</style></head><body><div class="v" style="width:${w}px;height:${h}px">${typo(inner)}</div></body></html>`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();

  // 1) Aperçus des fiches à haute résolution
  const shots = {};
  const sp = await browser.newPage({ viewport: { width: 560, height: 794 }, deviceScaleFactor: 2.5 });
  for (const [n, k] of [['05', 0], ['23', 0], ['34', 1], ['14', 0]]) {
    await sp.goto('file://' + path.join(HTML, `fiche-${n}.html`), { waitUntil: 'networkidle' });
    await sp.evaluate(() => document.fonts.ready);
    const el = (await sp.$$('.page'))[k];
    const file = path.join(OUT, `apercu-fiche-${n}-p${k + 1}.png`);
    await el.screenshot({ path: file });
    shots[`${n}-${k + 1}`] = 'data:image/png;base64,' + fs.readFileSync(file).toString('base64');
  }

  const foot = `<div class="foot"><span class="author">${AUTHOR}</span><span class="author" style="color:var(--ink)">CCNA 200-301 v1.1</span></div>`;
  const visuals = {
    'carre-couverture': [1080, 1080, `
      <div class="k"><span>Fiches de révision · en français</span><span>Format A5</span></div>
      <div style="display:flex;gap:44px;margin-top:48px;flex:1">
        <div style="flex:1">
          <div class="big" style="font-size:190px">CCNA</div>
          <div class="big g" style="font-size:96px;margin-top:6px">200-301</div>
          <div class="sub" style="font-size:44px;margin-top:40px;line-height:1.08">40 fiches pour réussir l'examen</div>
          <p style="font-size:28px;margin-top:22px;line-height:1.35" class="g">Blueprint v1.1, commandes IOS, schémas, pièges et QCM corrigés.</p>
        </div>
        <img class="shot" src="${shots['23-1']}" style="width:360px;height:auto;align-self:flex-start;margin-top:10px">
      </div>${foot}`],
    'carre-contenu': [1080, 1080, `
      <div class="k"><span>Ce que contient le pack</span><span>CCNA 200-301</span></div>
      <div class="sub" style="font-size:64px;margin:44px 0 28px;line-height:1.02">Tout pour réviser,<br>au même format.</div>
      <ol class="l" style="font-size:34px">
        <li><b style="font-size:58px">40</b>fiches recto-verso, pondérées comme l'examen</li>
        <li><b style="font-size:58px">120</b>QCM au format de l'examen, corrigés</li>
        <li><b style="font-size:58px">12</b>labs Packet Tracer avec configurations</li>
        <li><b style="font-size:58px">6</b>séries d'exercices de calcul</li>
        <li><b style="font-size:58px">1</b>mémo A4 pour la veille de l'examen</li>
      </ol>${foot}`],
    'carre-extrait': [1080, 1080, `
      <div class="k"><span>Extrait gratuit</span><span>PDF · A5</span></div>
      <div class="sub" style="font-size:72px;margin:44px 0 12px;line-height:1">3 fiches offertes</div>
      <p style="font-size:30px" class="g">IPv4 et sous-réseaux · OSPFv2 · Listes de contrôle d'accès</p>
      <div style="display:flex;gap:26px;margin-top:40px;justify-content:center">
        <img class="shot" src="${shots['05-1']}" style="width:300px">
        <img class="shot" src="${shots['23-1']}" style="width:300px">
        <img class="shot" src="${shots['34-2']}" style="width:300px">
      </div>${foot}`],
    'portrait-4x5': [1080, 1350, `
      <div class="k"><span>Fiches de révision · en français</span><span>40 fiches</span></div>
      <div class="big" style="font-size:170px;margin-top:44px">CCNA</div>
      <div class="big g" style="font-size:86px">200-301</div>
      <p style="font-size:34px;margin-top:30px;line-height:1.3">Une notion par fiche. L'essentiel, le schéma, les commandes, les pièges et trois QCM corrigés.</p>
      <div style="display:flex;gap:26px;margin-top:44px">
        <img class="shot" src="${shots['14-1']}" style="width:460px">
        <img class="shot" src="${shots['34-2']}" style="width:460px">
      </div>${foot}`],
    'lien-1200x630': [1200, 630, `
      <div style="display:flex;gap:48px;flex:1">
        <div style="flex:1;display:flex;flex-direction:column">
          <div class="k"><span>Fiches de révision</span><span>v1.1</span></div>
          <div class="big" style="font-size:150px;margin-top:30px">CCNA</div>
          <div class="big g" style="font-size:72px">200-301</div>
          <p style="font-size:30px;margin-top:22px" class="sub">40 fiches · 120 QCM · 12 labs</p>
          <div style="margin-top:auto" class="author">${AUTHOR}</div>
        </div>
        <img class="shot" src="${shots['05-1']}" style="height:502px;width:auto">
      </div>`],
  };

  for (const [name, [w, h, inner]] of Object.entries(visuals)) {
    const f = path.join(HTML, `visuel-${name}.html`);
    fs.writeFileSync(f, page(w, h, inner));
    const p = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.goto('file://' + f, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(OUT, `${name}.png`), clip: { x: 0, y: 0, width: w, height: h } });
    await p.close();
    console.log(`dist/visuels/${name}.png (${w}×${h})`);
  }
  await browser.close();
})();
