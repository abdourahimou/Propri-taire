// Page de vente statique (site/index.html), dans la charte du pack.
// Prérequis : node src/bonus/visuels.js. Réglages : data/vente.json (lien, contact, prix).
const fs = require('fs');
const path = require('path');
const { FONTS, AUTHOR, typo } = require('../template');

const ROOT = path.join(__dirname, '..', '..');
const SITE = path.join(ROOT, 'site');
const V = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'vente.json'), 'utf8'));
const dir = path.join(ROOT, 'src', 'fiches');
const fiches = fs.readdirSync(dir).sort().map((f) => require(path.join(dir, f)));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

fs.mkdirSync(path.join(SITE, 'img'), { recursive: true });
for (const f of ['apercu-fiche-05-p1.png', 'apercu-fiche-23-p1.png', 'apercu-fiche-34-p2.png', 'lien-1200x630.png']) {
  fs.copyFileSync(path.join(ROOT, 'dist', 'visuels', f), path.join(SITE, 'img', f));
}

const DOMAINS = [['1.0', 'Network Fundamentals', 20], ['2.0', 'Network Access', 20], ['3.0', 'IP Connectivity', 25], ['4.0', 'IP Services', 10], ['5.0', 'Security Fundamentals', 15], ['6.0', 'Automation & Programmability', 10]];
const cta = V.lien
  ? `<a class="btn" href="${esc(V.lien)}">Obtenir le pack${V.prix ? ` · ${esc(V.prix)}` : ''}</a>`
  : `<span class="btn off">Lien de vente à renseigner (data/vente.json)</span>`;

const body = `
<header class="top"><span>CCNA 200-301 · fiches de révision</span><span>${AUTHOR}</span></header>
<section class="hero">
  <div>
    <p class="kick">Examen 200-301 · blueprint v1.1 · en français</p>
    <h1>CCNA<br><span>200-301</span></h1>
    <p class="lead">40 fiches de révision recto-verso, pensées pour les étudiants et techniciens francophones. Une notion par fiche : l'essentiel, un schéma, les commandes IOS, les pièges d'examen et trois QCM corrigés.</p>
    <p>${cta}</p>
    <p class="small">PDF A5, lisible sur téléphone et imprimable. Version A4 deux pages par feuille incluse.</p>
  </div>
  <img src="img/apercu-fiche-23-p1.png" alt="Aperçu de la fiche 23 : OSPFv2, configuration zone unique" width="560" height="794">
</section>

<section>
  <h2>Contenu du pack</h2>
  <ol class="nums">
    <li><b>40</b><span>fiches recto-verso, réparties selon le poids des six domaines de l'examen</span></li>
    <li><b>120</b><span>QCM au format de l'examen, avec corrigé justifié</span></li>
    <li><b>12</b><span>labs Packet Tracer guidés, avec la configuration complète de chaque équipement</span></li>
    <li><b>6</b><span>séries d'exercices de calcul : sous-réseaux, VLSM, wildcard, IPv6, résumé de routes</span></li>
    <li><b>1</b><span>mémo A4 de deux pages pour la veille de l'examen</span></li>
  </ol>
</section>

<section>
  <h2>Aperçu</h2>
  <div class="shots">
    <figure><img src="img/apercu-fiche-05-p1.png" alt="Fiche 05, recto" loading="lazy" width="560" height="794"><figcaption>Fiche 05 · recto : l'essentiel et le schéma</figcaption></figure>
    <figure><img src="img/apercu-fiche-34-p2.png" alt="Fiche 34, verso" loading="lazy" width="560" height="794"><figcaption>Fiche 34 · verso : commandes, pièges, QCM</figcaption></figure>
  </div>
</section>

<section>
  <h2>Répartition</h2>
  <table class="dom"><thead><tr><th>Domaine</th><th>Poids</th><th>Fiches</th></tr></thead><tbody>
  ${DOMAINS.map(([c, n, w]) => `<tr><td>${c} ${n}</td><td>${w} %</td><td>${fiches.filter((f) => f.domain.startsWith(c)).length}</td></tr>`).join('')}
  </tbody></table>
</section>

<section>
  <h2>Sommaire des 40 fiches</h2>
  <ol class="toc">${fiches.map((f) => `<li><b>${String(f.num).padStart(2, '0')}</b><span>${f.title}</span><em>${f.objectives}</em></li>`).join('')}</ol>
</section>

<section>
  <h2>Questions fréquentes</h2>
  <dl class="faq">
    <dt>Les fiches suivent-elles la version actuelle de l'examen ?</dt>
    <dd>Oui : le blueprint officiel CCNA 200-301 v1.1, y compris l'IA en exploitation réseau, Ansible et Terraform.</dd>
    <dt>Faut-il du matériel Cisco ?</dt>
    <dd>Non. Les labs utilisent Cisco Packet Tracer, gratuit avec un compte Cisco Networking Academy.</dd>
    <dt>Puis-je imprimer les fiches ?</dt>
    <dd>Oui, en A5 recto-verso ou en A4 avec le recto et le verso d'une fiche sur la même feuille.</dd>
    <dt>Le document est-il officiel ?</dt>
    <dd>Non. C'est un support indépendant, ni produit ni approuvé par Cisco.</dd>
  </dl>
  <p>${cta}</p>
  ${V.contact ? `<p class="small">Contact : ${esc(V.contact)}</p>` : ''}
</section>

<footer class="bot">${AUTHOR} · Cisco, CCNA et IOS sont des marques de Cisco Systems, Inc.</footer>`;

const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CCNA 200-301 — Fiches de révision</title>
<meta name="description" content="40 fiches de révision CCNA 200-301 v1.1 en français, 120 QCM, 12 labs Packet Tracer, exercices de calcul et mémo.">
<meta property="og:title" content="CCNA 200-301 — Fiches de révision">
<meta property="og:description" content="40 fiches · 120 QCM · 12 labs · en français">
<meta property="og:image" content="img/lien-1200x630.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<style>
:root { --paper:#F4F1EA; --ink:#1C1F26; --ink-2:#5B6470; --accent:#C8432B; --ok:#2E5E4E; --rule:#D6D0C4; --code-bg:#E9E4D8; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { background: var(--paper); }
body { font-family: "Source Sans 3", sans-serif; color: var(--ink); background: var(--paper); line-height: 1.45; font-size: 18px; max-width: 980px; margin: 0 auto; padding: 0 16px 48px; }
h1, h2, .top, .kick, .nums b, .toc b { font-family: "Archivo Narrow", sans-serif; }
.top { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; text-transform: uppercase; letter-spacing: .04em; font-weight: 600; font-size: 13px; color: var(--ink-2); border-bottom: 1px solid var(--ink); padding: 18px 0 10px; }
.hero { display: grid; grid-template-columns: 1.2fr 1fr; gap: 40px; align-items: start; padding: 40px 0; }
.hero img { width: 100%; height: auto; border: 1px solid var(--rule); }
.kick { text-transform: uppercase; letter-spacing: .04em; font-weight: 600; font-size: 14px; color: var(--ink-2); }
h1 { font-weight: 700; font-size: clamp(64px, 12vw, 120px); line-height: .9; margin: 14px 0 20px; }
h1 span { color: var(--ink-2); font-size: .55em; }
h2 { font-weight: 700; font-size: 28px; border-top: 1px solid var(--ink); padding-top: 10px; margin-bottom: 16px; }
section { margin-bottom: 44px; }
.lead { font-size: 20px; margin-bottom: 22px; }
.small { font-size: 14px; color: var(--ink-2); margin-top: 10px; }
.btn { display: inline-block; background: var(--ink); color: var(--paper); padding: 14px 22px; font-family: "Archivo Narrow", sans-serif; font-weight: 700; font-size: 18px; letter-spacing: .03em; text-decoration: none; }
.btn:hover { background: var(--accent); }
.btn.off { background: var(--code-bg); color: var(--ink-2); }
.nums { list-style: none; }
.nums li { display: flex; gap: 20px; align-items: baseline; border-bottom: 1px solid var(--rule); padding: 10px 0; }
.nums b { color: var(--accent); font-size: 36px; min-width: 70px; text-align: right; font-variant-numeric: tabular-nums; }
.shots { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.shots img { width: 100%; height: auto; border: 1px solid var(--rule); display: block; }
figcaption { font-size: 14px; color: var(--ink-2); margin-top: 6px; }
table.dom { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
table.dom th { text-align: left; font-family: "Archivo Narrow", sans-serif; font-size: 13px; text-transform: uppercase; letter-spacing: .04em; color: var(--ink-2); border-bottom: 1px solid var(--ink); padding: 6px 4px; }
table.dom td { border-bottom: 1px solid var(--rule); padding: 8px 4px; }
.toc { list-style: none; columns: 2; column-gap: 32px; font-size: 16px; }
.toc li { display: grid; grid-template-columns: 34px 1fr; column-gap: 6px; break-inside: avoid; border-bottom: 1px solid var(--rule); padding: 5px 0; }
.toc b { color: var(--accent); }
.toc em { grid-column: 2; font-style: normal; font-size: 13px; color: var(--ink-2); }
.faq dt { font-weight: 700; margin-top: 14px; }
.faq dd { color: var(--ink-2); margin-bottom: 4px; }
.bot { border-top: 1px solid var(--rule); padding-top: 14px; font-size: 13px; color: var(--ink-2); }
@media (max-width: 720px) {
  .hero, .shots { grid-template-columns: 1fr; }
  .toc { columns: 1; }
  .hero img { max-width: 420px; }
}
</style>
</head>
<body>
${typo(body)}
</body>
</html>`;

fs.writeFileSync(path.join(SITE, 'index.html'), html);
console.log('site/index.html');
