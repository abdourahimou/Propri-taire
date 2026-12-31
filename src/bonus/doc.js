// Outils communs aux documents bonus : gabarit de page, rendu PDF, contrôle de débordement.
const fs = require('fs');
const path = require('path');
const { typo, CSS, FONTS, FONTS_SYMBOLS, AUTHOR } = require('../template');

const ROOT = path.join(__dirname, '..', '..');

// Styles partagés des documents bonus (en plus de la charte des fiches).
const BONUS_CSS = `
code.p { background: none; padding: 0; white-space: nowrap; }
table.ex { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; margin-bottom: 1.6mm; }
table.ex th { font-family: var(--f-title); font-weight: 600; font-size: 7pt; letter-spacing: .04em; text-transform: uppercase; color: var(--ink-2); text-align: left; border-bottom: var(--hair) solid var(--ink); padding: 0 1mm .6mm; }
table.ex td { border-bottom: var(--hair) solid var(--rule); padding: .9mm 1mm; font-size: 9pt; vertical-align: top; }
table.ex td.n { font-family: var(--f-title); font-weight: 700; color: var(--ink-2); width: 5mm; }
table.ex td.m, table.ex td.m code { font-family: var(--f-mono); font-size: 8.5pt; }
table.ex td.blank { height: 6.2mm; border-left: var(--hair) solid var(--rule); }
table.ex td.ans { color: var(--ok); }
.lead { font-size: 9.5pt; margin-bottom: 2mm; }
.sec-title { font-family: var(--f-title); font-weight: 700; font-size: 13pt; margin: 2.4mm 0 1.6mm; }
.note { font-size: 8pt; color: var(--ink-2); }
`;

function band(left, mid, right) {
  return `<header class="band"><span class="dom">${left}</span><span class="obj">${mid || ''}</span><span class="num">${right || ''}</span></header>`;
}

function foot(label, page) {
  return `<footer class="foot"><span class="t">${label}</span><span class="brand" data-brand>${AUTHOR}</span><span class="pg">${page}</span></footer>`;
}

// size : 'A5' (défaut) ou 'A4'
function shell(title, body, extraCss = '', size = 'A5') {
  const pageCss = size === 'A4'
    ? '@page { size: 210mm 297mm; margin: 0; } .page { width: 210mm; height: 297mm; }'
    : '';
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${FONTS_SYMBOLS}">
<style>
${CSS}
${BONUS_CSS}
${pageCss}
${extraCss}
</style>
</head>
<body>
${typo(body)}
</body>
</html>`;
}

// Rendu HTML -> PDF, avec rapport de débordement. Renvoie le nombre de pages en défaut.
async function renderPdf(html, name, opts = {}) {
  const { chromium } = require('playwright');
  const htmlDir = path.join(ROOT, 'dist', 'html');
  const outDir = opts.outDir || path.join(ROOT, 'dist', 'bonus');
  fs.mkdirSync(htmlDir, { recursive: true });
  fs.mkdirSync(outDir, { recursive: true });
  const htmlPath = path.join(htmlDir, name + '.html');
  fs.writeFileSync(htmlPath, html);
  const browser = await chromium.launch();
  const width = opts.size === 'A4' ? 794 : 560;
  const page = await browser.newPage({ viewport: { width, height: 1123 } });
  await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const report = await page.evaluate(() =>
    [...document.querySelectorAll('.page')].map((p, i) => {
      const mm = 3.7795;
      const limit = p.getBoundingClientRect().bottom - 13 * mm;
      const kids = [...p.children].filter((c) => !c.classList.contains('foot'));
      const bottom = kids.length ? Math.max(...kids.map((c) => c.getBoundingClientRect().bottom)) : 0;
      return { page: i + 1, spare: +((limit - bottom) / mm).toFixed(1) };
    })
  );
  let bad = 0;
  for (const r of report) {
    if (r.spare < 0) { bad++; console.log(`${name} p${r.page} : DÉBORDEMENT de ${-r.spare} mm`); }
    else if (opts.verbose) console.log(`${name} p${r.page} : reste ${r.spare} mm`);
  }
  const pdf = path.join(outDir, name + '.pdf');
  await page.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
  if (process.env.PNG_DIR) {
    fs.mkdirSync(process.env.PNG_DIR, { recursive: true });
    const els = await page.$$('.page');
    for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(process.env.PNG_DIR, `${name}-p${i + 1}.png`) });
  }
  await browser.close();
  console.log(`${path.relative(ROOT, pdf)} : ${report.length} pages${bad ? `, ${bad} en débordement` : ''}`);
  return bad;
}

module.exports = { band, foot, shell, renderPdf, ROOT, AUTHOR };
