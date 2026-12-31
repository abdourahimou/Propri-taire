// Pages liminaires du pack : couverture, mode d'emploi, sommaire (2 pages).
const fs = require('fs');
const path = require('path');
const { typo, typoEn, AUTHOR, CSS, FONTS, FONTS_SYMBOLS, TOTAL, FRONT_PAGES } = require('./template');

const DOMAINS = [
  ['1.0', 'Network Fundamentals', 20],
  ['2.0', 'Network Access', 20],
  ['3.0', 'IP Connectivity', 25],
  ['4.0', 'IP Services', 10],
  ['5.0', 'Security Fundamentals', 15],
  ['6.0', 'Automation & Programmability', 10],
];

const FRONT_CSS = `
.cover { padding-top: 14mm; }
.cover .kicker { font-family: var(--f-title); font-weight: 600; font-size: 8pt; letter-spacing: .04em; text-transform: uppercase; color: var(--ink-2); border-bottom: var(--hair) solid var(--ink); padding-bottom: 1.6mm; display: flex; justify-content: space-between; }
.cover .big { font-family: var(--f-title); font-weight: 700; font-size: 64pt; line-height: .9; letter-spacing: .005em; margin-top: 10mm; }
.cover .exam { font-family: var(--f-title); font-weight: 600; font-size: 30pt; line-height: 1; color: var(--ink-2); }
.cover .sub { font-family: var(--f-title); font-weight: 700; font-size: 20pt; margin-top: 6mm; }
.cover .count { margin-top: 8mm; display: flex; align-items: baseline; gap: 3mm; border-top: var(--hair) solid var(--rule); padding-top: 3mm; }
.cover .count b { font-family: var(--f-title); font-size: 30pt; color: var(--accent); line-height: 1; font-variant-numeric: tabular-nums; }
.cover .count span { font-size: 10pt; color: var(--ink-2); }
table.dom { width: 100%; border-collapse: collapse; margin-top: auto; font-variant-numeric: tabular-nums; }
table.dom th { font-family: var(--f-title); font-weight: 600; font-size: 7pt; letter-spacing: .04em; text-transform: uppercase; color: var(--ink-2); text-align: left; border-bottom: var(--hair) solid var(--ink); padding: 0 1mm 0.8mm; }
table.dom td { border-bottom: var(--hair) solid var(--rule); padding: 1mm; font-size: 9pt; vertical-align: middle; }
table.dom td.n, table.dom th.n { text-align: right; width: 12mm; }
table.dom td.code { font-family: var(--f-title); font-weight: 600; width: 9mm; }
table.dom td.bar { width: 30mm; }
table.dom td.bar i { display: block; height: 2mm; background: var(--ink); }
.cover .author { font-family: var(--f-title); font-weight: 600; font-size: 10pt; letter-spacing: .04em; text-transform: uppercase; color: var(--ink-2); margin-top: 2mm; }
.cover .edition { margin-top: 4mm; font-size: 8pt; color: var(--ink-2); }
.howto h1 { margin-top: 0; }
.howto h2 { margin-top: 2.6mm; }
.howto p, .howto li { font-size: 9.5pt; }
.howto ol.parts { list-style: none; display: grid; grid-template-columns: 1fr 1fr; column-gap: 4mm; }
.howto ol.parts li { padding-left: 5mm; position: relative; margin-bottom: .6mm; }
.howto ol.parts li b.k { position: absolute; left: 0; font-family: var(--f-title); color: var(--ink-2); }
.howto table.conv { width: 100%; border-collapse: collapse; }
.howto table.conv td { border-bottom: var(--hair) solid var(--rule); padding: .7mm 1mm; font-size: 9pt; vertical-align: top; }
.howto table.conv td:first-child { font-family: var(--f-mono); font-size: 8.5pt; white-space: nowrap; width: 38%; }
.howto .legal { margin-top: auto; font-size: 7.5pt; color: var(--ink-2); border-top: var(--hair) solid var(--rule); padding-top: 1.2mm; }
table.toc { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
table.toc tr.d td { font-family: var(--f-title); font-weight: 600; font-size: 7.5pt; letter-spacing: .04em; text-transform: uppercase; border-bottom: var(--hair) solid var(--ink); padding: 2.4mm 1mm .8mm; }
table.toc tr.d td.w { text-align: right; color: var(--ink-2); }
table.toc td { border-bottom: var(--hair) solid var(--rule); padding: .75mm 1mm; font-size: 9pt; }
table.toc td.num { font-family: var(--f-title); font-weight: 700; color: var(--accent); width: 8mm; }
table.toc td.obj { color: var(--ink-2); font-size: 8pt; width: 24mm; }
table.toc td.pg { text-align: right; width: 10mm; font-family: var(--f-title); font-weight: 600; }
`;

const pad = (n) => String(n).padStart(2, '0');

// Textes des pages liminaires, par langue.
const FT = {
  fr: {
    label: 'CCNA 200-301 — Fiches de révision', kicker: ['Examen 200-301 · blueprint v1.1', 'Format A5'], sub: 'Fiches de révision',
    count: "fiches recto-verso, alignées sur les six domaines de l'examen et leur pondération", domH: ['Domaine', 'Poids', 'Fiches'],
    edition: 'Édition 2026 · en français', howto: "Mode d'emploi", structure: "Structure d'une fiche",
    parts: [['R', 'Bandeau : domaine, objectifs du blueprint, numéro'], ['V', 'Commandes clés, avec le mode IOS requis'], ['R', "Ce que l'examen attend : le verbe du blueprint"], ['V', "Pièges d'examen, repérés en vermillon"], ['R', "L'essentiel : 4 à 6 points"], ['V', "Auto-test : 3 QCM au format de l'examen"], ['R', 'Schéma légendé'], ['V', 'Repère, puis réponses tête-bêche']],
    rv: 'R : recto · V : verso. Chaque fiche commence sur une page impaire.', methodT: 'Méthode',
    method: "Lire le recto, cacher la fiche, répondre aux trois QCM du verso, puis retourner la feuille pour lire les réponses et leur justification. Revenir sur les pièges la veille de l'examen.",
    convT: 'Conventions', conv: ['mode utilisateur, mode privilégié', 'configuration globale', "configuration d'interface (de même : -router, -line, -vlan…)", 'commande de vérification <code>show</code> ou équivalent', 'adresses privées (RFC 1918)', "plages de documentation (RFC 5737), jouant le rôle d'adresses publiques", 'préfixe IPv6 de documentation'],
    verif: 'VÉRIF.', printT: 'Impression', print: 'A5 recto-verso, retournement bord long ; ou deux pages par feuille A4 paysage. Le PDF est vectoriel : texte net à toute taille, lisible aussi sur téléphone.',
    legal: "Contenu fondé sur le blueprint public de l'examen Cisco CCNA 200-301 v1.1. Cisco, CCNA, IOS, Catalyst et Meraki sont des marques de Cisco Systems, Inc. Document indépendant, ni produit ni approuvé par Cisco.",
    toc: 'Sommaire', title: 'CCNA 200-301 — Fiches de révision',
  },
  en: {
    label: 'CCNA 200-301 — Revision sheets', kicker: ['Exam 200-301 · blueprint v1.1', 'A5 format'], sub: 'Revision sheets',
    count: 'two-sided sheets, aligned with the six exam domains and their weighting', domH: ['Domain', 'Weight', 'Sheets'],
    edition: '2026 edition · English', howto: 'How to use this pack', structure: 'Structure of a sheet',
    parts: [['F', 'Header: domain, blueprint objectives, number'], ['B', 'Key commands, with the required IOS mode'], ['F', 'What the exam expects: the blueprint verb'], ['B', 'Exam traps, marked in vermilion'], ['F', 'Key points: 4 to 6 items'], ['B', 'Self-test: 3 exam-style questions'], ['F', 'Captioned diagram'], ['B', 'Memory hook, then upside-down answers']],
    rv: 'F: front · B: back. Every sheet starts on an odd page.', methodT: 'Method',
    method: 'Read the front, hide the sheet, answer the three questions on the back, then turn the page to read the answers and their reasoning. Go over the traps again the day before the exam.',
    convT: 'Conventions', conv: ['user mode, privileged mode', 'global configuration', 'interface configuration (likewise: -router, -line, -vlan…)', 'verification command, <code>show</code> or equivalent', 'private addresses (RFC 1918)', 'documentation ranges (RFC 5737), standing in for public addresses', 'IPv6 documentation prefix'],
    verif: 'CHECK', printT: 'Printing', print: 'A5 double-sided, long-edge flip; or two pages per landscape A4 sheet. The PDF is vector-based: sharp text at any size, readable on a phone too.',
    legal: 'Content based on the public Cisco CCNA 200-301 v1.1 exam blueprint. Cisco, CCNA, IOS, Catalyst and Meraki are trademarks of Cisco Systems, Inc. Independent work, not produced or endorsed by Cisco.',
    toc: 'Contents', title: 'CCNA 200-301 — Revision sheets',
  },
};

function render(fiches, lang = 'fr') {
  const T = FT[lang];
  const foot = (page) => `<footer class="foot"><span class="t">${T.label}</span><span class="brand" data-brand>${AUTHOR}</span><span class="pg">${page || ''}</span></footer>`;
  const byDom = DOMAINS.map(([code, name, w]) => ({ code, name, w, list: fiches.filter((f) => f.domain.startsWith(code)) }));

  const domRows = byDom
    .map((d) => `<tr><td class="code">${d.code}</td><td>${d.name}</td><td class="bar"><i style="width:${d.w * 4}%"></i></td><td class="n">${d.w}${lang === 'en' ? '%' : ' %'}</td><td class="n">${d.list.length}</td></tr>`)
    .join('');

  const cover = `
<section class="page cover">
  <div class="kicker"><span>${T.kicker[0]}</span><span>${T.kicker[1]}</span></div>
  <div class="big">CCNA</div>
  <div class="exam">200-301</div>
  <div class="sub">${T.sub}</div>
  <div class="author">${AUTHOR}</div>
  <div class="count"><b>${TOTAL}</b><span>${T.count}</span></div>
  <table class="dom"><thead><tr><th></th><th>${T.domH[0]}</th><th></th><th class="n">${T.domH[1]}</th><th class="n">${T.domH[2]}</th></tr></thead><tbody>${domRows}</tbody></table>
  <p class="edition">${T.edition}</p>
  ${foot('')}
</section>`;

  const convKeys = ['R1&gt;  R1#', 'R1(config)#', 'R1(config-if)#', T.verif, '192.168.0.0/16, 10.0.0.0/8', '192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24', '2001:db8::/32'];
  const howto = `
<section class="page howto">
  <h1>${T.howto}</h1>
  <h2>${T.structure}</h2>
  <ol class="parts">${T.parts.map(([k, t]) => `<li><b class="k">${k}</b>${t}</li>`).join('')}</ol>
  <p style="font-size:8pt;color:var(--ink-2);margin-top:.6mm">${T.rv}</p>
  <h2>${T.methodT}</h2>
  <p>${T.method}</p>
  <h2>${T.convT}</h2>
  <table class="conv"><tbody>${convKeys.map((k, i) => `<tr><td>${k}</td><td>${T.conv[i]}</td></tr>`).join('')}</tbody></table>
  <h2>${T.printT}</h2>
  <p>${T.print}</p>
  <p class="legal">${T.legal}</p>
  ${foot(2)}
</section>`;

  const tocPage = (doms, page, title) => {
    const rows = doms
      .map((d) => `<tr class="d"><td colspan="3">${d.code} ${d.name}</td><td class="w">${d.w}${lang === 'en' ? '%' : ' %'}</td></tr>` +
        d.list.map((f) => `<tr><td class="num">${pad(f.num)}</td><td>${f.title}</td><td class="obj">${f.objectives}</td><td class="pg">${FRONT_PAGES + 2 * f.num - 1}</td></tr>`).join(''))
      .join('');
    return `
<section class="page toc">
  ${title ? `<h1>${T.toc}</h1>` : '<div style="height:2mm"></div>'}
  <table class="toc"><tbody>${rows}</tbody></table>
  ${foot(page)}
</section>`;
  };

  const body = cover + howto + tocPage(byDom.slice(0, 2), 3, true) + tocPage(byDom.slice(2), 4, false);

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T.title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${FONTS_SYMBOLS}">
<style>
${CSS}
${FRONT_CSS}
</style>
</head>
<body>
${lang === 'en' ? typoEn(body) : typo(body)}
</body>
</html>`;
}

module.exports = { render, DOMAINS };
