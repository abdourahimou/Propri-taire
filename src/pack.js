// Assemble le pack en un seul PDF (polices intégrées une seule fois).
//   node src/pack.js                      pack complet
//   node src/pack.js --extrait            extrait gratuit : couverture + 3 fiches + page de présentation
//   node src/pack.js --acheteur "Nom"     exemplaire nominatif (dist/acheteurs/, non versionné)
//   ajouter --lang en : version anglaise (src/fiches-en, dist/en/)
//   ajouter --a4 : deux pages A5 côte à côte sur A4 paysage (recto et verso d'une fiche sur la même feuille)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { render } = require('./front');
const { render: renderFiche, AUTHOR, typo } = require('./template');

const ROOT = path.join(__dirname, '..');
const HTML_DIR = path.join(ROOT, 'dist', 'html');
const LABELS = { fr: 'CCNA 200-301 — Fiches de révision', en: 'CCNA 200-301 — Revision sheets' };
const VENTE = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'vente.json'), 'utf8'));

const args = process.argv.slice(2);
const extrait = args.includes('--extrait');
const ai = args.indexOf('--acheteur');
const buyer = ai >= 0 ? (args[ai + 1] || '').trim() : '';
if (ai >= 0 && !buyer) throw new Error('Nom de l\'acheteur manquant : --acheteur "Nom Prénom"');
const EXTRAIT_FICHES = [5, 23, 34];
const a4 = args.includes('--a4');
const LANG = args.includes('--lang') ? args[args.indexOf('--lang') + 1] : 'fr';

const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function promoPage(fiches) {
  const sel = fiches.filter((f) => EXTRAIT_FICHES.includes(f.num));
  return `<section class="page howto">
  <h1>Le pack complet</h1>
  <p>Cet extrait gratuit contient ${sel.length} fiches : ${sel.map((f) => `${String(f.num).padStart(2, '0')} ${f.titlePlain || f.title}`).join(' ; ')}.</p>
  <h2>Contenu du pack</h2>
  <ol class="ess">
    <li>40 fiches recto-verso alignées sur le blueprint CCNA 200-301 v1.1, pondérées comme l'examen.</li>
    <li>Une banque de 120 QCM au format de l'examen, avec corrigé justifié.</li>
    <li>Douze labs Packet Tracer guidés, avec les configurations complètes.</li>
    <li>Un cahier d'exercices de calcul : sous-réseaux, VLSM, wildcard, IPv6, résumé de routes.</li>
    <li>Un mémo A4 de deux pages pour la veille de l'examen.</li>
  </ol>
  <h2>Se procurer le pack</h2>
  <p>${VENTE.lien ? `Lien : <b>${escHtml(VENTE.lien)}</b>` : 'Lien de vente : à compléter dans data/vente.json.'}</p>
  ${VENTE.contact ? `<p>Contact : ${escHtml(VENTE.contact)}</p>` : ''}
  <p class="legal">Cisco, CCNA et IOS sont des marques de Cisco Systems, Inc. Document indépendant, ni produit ni approuvé par Cisco.</p>
  <footer class="foot"><span class="t">CCNA 200-301 — Extrait gratuit</span><span class="brand">${AUTHOR}</span><span class="pg"></span></footer>
</section>`;
}

(async () => {
  const LABEL = LABELS[LANG];
  if (LANG === 'en' && (extrait || buyer)) throw new Error('--extrait et --acheteur : version française seulement');
  const dir = path.join(__dirname, LANG === 'en' ? 'fiches-en' : 'fiches');
  const all = fs.readdirSync(dir).filter((f) => !f.startsWith('_')).sort().map((f) => require(path.join(dir, f)));
  for (let n = 1; n <= 40; n++) if (!all.some((f) => f.num === n)) throw new Error(`fiche ${n} manquante`);

  const bodyOf = (h) => h.slice(h.indexOf('<body>') + 6, h.lastIndexOf('</body>'));
  let html = render(all, LANG);
  let out = LANG === 'en' ? path.join(ROOT, 'dist', 'en', 'CCNA-200-301-Revision-sheets.pdf') : path.join(ROOT, 'dist', 'CCNA-200-301-Fiches-de-revision.pdf');
  let name = 'pack';

  if (extrait) {
    // Couverture seule, puis les fiches choisies, puis la page de présentation du pack.
    const front = bodyOf(html);
    const cover = front.slice(0, front.indexOf('<section class="page howto">'));
    const fiches = all.filter((f) => EXTRAIT_FICHES.includes(f.num)).map((f) => bodyOf(renderFiche(f))).join('\n');
    html = html.replace(front, cover + fiches + typo(promoPage(all)));
    html = html.split(`<span class="t">${LABEL}</span>`).join('<span class="t">CCNA 200-301 — Extrait gratuit</span>');
    html = html.replace('<div class="sub">Fiches de révision</div>', '<div class="sub">Fiches de révision · extrait gratuit</div>');
    out = path.join(ROOT, 'dist', 'CCNA-200-301-Extrait-gratuit.pdf');
    name = 'extrait';
  } else {
    html = html.replace('</body>', all.map((f) => bodyOf(renderFiche(f, LANG))).join('\n') + '\n</body>');
  }

  if (buyer) {
    const mark = `Exemplaire de ${escHtml(buyer)} · usage personnel`;
    html = html.split(`<span class="t">${LABEL}</span>`).join(`<span class="t">${mark}</span>`);
    html = html.replace('<p class="edition">', `<p class="edition"><b>Exemplaire personnel de ${escHtml(buyer)}.</b> Reproduction et diffusion interdites.<br>`);
    fs.mkdirSync(path.join(ROOT, 'dist', 'acheteurs'), { recursive: true });
    out = path.join(ROOT, 'dist', 'acheteurs', `CCNA-200-301-${slug(buyer)}.pdf`);
    name = 'acheteur';
  }

  if (a4) {
    out = out.replace(/\.pdf$/, '-A4.pdf');
    name += '-a4';
    html = html.replace('</style>', `
@page { size: 297mm 210mm; margin: 0; }
.sheet { width: 297mm; height: 210mm; display: flex; break-after: page; background: var(--paper); }
.sheet:last-child { break-after: auto; }
.sheet .page { break-after: auto; }
.sheet .page + .page { border-left: 0.3pt dashed var(--rule); }
</style>`);
  }
  if (LANG === 'en') name = 'en-' + name;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const htmlPath = path.join(HTML_DIR, `${name}.html`);
  fs.mkdirSync(HTML_DIR, { recursive: true });
  fs.writeFileSync(htmlPath, html);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 560, height: 794 } });
  await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (a4) {
    await page.evaluate(() => {
      const pages = [...document.querySelectorAll('.page')];
      for (let i = 0; i < pages.length; i += 2) {
        const sheet = document.createElement('div');
        sheet.className = 'sheet';
        pages[i].before(sheet);
        sheet.append(pages[i]);
        if (pages[i + 1]) sheet.append(pages[i + 1]);
      }
    });
  }
  const over = await page.evaluate(() =>
    [...document.querySelectorAll('.page')].map((p, i) => {
      const limit = p.getBoundingClientRect().bottom - 13 * 3.7795;
      const kids = [...p.children].filter((c) => !c.classList.contains('foot'));
      return { page: i + 1, spare_mm: +((limit - Math.max(...kids.map((c) => c.getBoundingClientRect().bottom))) / 3.7795).toFixed(1) };
    })
  );
  over.filter((o) => o.spare_mm < 0).forEach((o) => console.log(`p${o.page} : DÉBORDEMENT de ${-o.spare_mm} mm`));
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  if (process.env.PNG_DIR) {
    fs.mkdirSync(process.env.PNG_DIR, { recursive: true });
    const els = await page.$$('.page');
    const idx = extrait ? els.map((_, i) => i) : [0, 1, 2, 3];
    for (const i of idx) await els[i].screenshot({ path: path.join(process.env.PNG_DIR, `${name}-p${i + 1}.png`) });
  }
  await browser.close();
  if (over.some((o) => o.spare_mm < 0)) process.exitCode = 1;
  console.log('pack :', path.relative(ROOT, out), '-', over.length, 'pages');
})();
