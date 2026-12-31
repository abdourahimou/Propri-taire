// Grille de relecture (A4) à remettre aux étudiants relecteurs.
const { band, foot, shell, renderPdf } = require('./doc');

const LABEL = 'CCNA 200-301 — Grille de relecture';
const CSS = `
table.gr { width: 100%; border-collapse: collapse; table-layout: fixed; }
table.gr th { font-family: var(--f-title); font-weight: 600; font-size: 7.5pt; letter-spacing: .04em; text-transform: uppercase; color: var(--ink-2); text-align: left; border-bottom: var(--hair) solid var(--ink); padding: 0 1.4mm 1mm; }
table.gr td { border-bottom: var(--hair) solid var(--rule); border-left: var(--hair) solid var(--rule); height: 11.6mm; padding: 1mm 1.4mm; font-size: 9pt; vertical-align: top; }
table.gr td:first-child { border-left: 0; }
.crit { columns: 2; column-gap: 8mm; font-size: 9.5pt; margin-bottom: 3mm; }
.crit li { margin-bottom: .8mm; break-inside: avoid; }
.who { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6mm; margin: 2mm 0 3mm; font-size: 9pt; }
.who div { border-bottom: var(--hair) solid var(--ink); padding-bottom: 5mm; color: var(--ink-2); }
`;

const rows = (n, start = 1) => Array.from({ length: n }, () => `<tr><td></td><td></td><td></td><td></td><td></td></tr>`).join('');

const p1 = `
<h1>Grille de relecture</h1>
<p class="lead">Merci de relire les fiches comme un candidat qui prépare l'examen. Noter tout ce qui gêne, même un détail : une phrase relue deux fois est une phrase à réécrire.</p>
<div class="who"><div>Nom</div><div>Niveau (étudiant, technicien…)</div><div>Fiches relues</div></div>
<h2>Ce qu'il faut signaler</h2>
<ol class="crit">
<li><b>Erreur technique</b> : valeur, commande, mode IOS, calcul faux.</li>
<li><b>QCM discutable</b> : deux réponses défendables, ou aucune.</li>
<li><b>Formulation ambiguë</b> : phrase comprise de deux façons.</li>
<li><b>Manque</b> : notion attendue à l'examen absente de la fiche.</li>
<li><b>Schéma</b> : illisible, faux, ou en contradiction avec le texte.</li>
<li><b>Coquille</b> : orthographe, typographie, mise en page.</li>
</ol>
<p class="note" style="margin-bottom:2mm">Gravité : 1 = gênant mais compréhensible · 2 = induit en erreur · 3 = faux.</p>
<table class="gr"><colgroup><col style="width:13mm"><col style="width:26mm"><col><col style="width:16mm"><col style="width:52mm"></colgroup>
<thead><tr><th>Fiche</th><th>Type</th><th>Passage concerné</th><th>Gravité</th><th>Correction proposée</th></tr></thead>
<tbody>${rows(16)}</tbody></table>`;

const p2 = `
<table class="gr" style="margin-top:3mm"><colgroup><col style="width:13mm"><col style="width:26mm"><col><col style="width:16mm"><col style="width:52mm"></colgroup>
<thead><tr><th>Fiche</th><th>Type</th><th>Passage concerné</th><th>Gravité</th><th>Correction proposée</th></tr></thead>
<tbody>${rows(17)}</tbody></table>
<h2 style="margin-top:3mm">Avis général</h2>
<table class="gr"><tbody>
<tr><td style="height:9mm;width:60mm">Fiche la plus utile</td><td></td></tr>
<tr><td style="height:9mm">Fiche la moins claire</td><td></td></tr>
<tr><td style="height:9mm">Ce qui manque au pack</td><td></td></tr>
<tr><td style="height:9mm">Prix que vous jugeriez juste</td><td></td></tr>
</tbody></table>`;

const body = [p1, p2]
  .map((p, i) => `<section class="page">${band('Relecture', 'À remplir à la main', `G${i + 1}<small>/2</small>`)}${p}${foot(LABEL, i + 1)}</section>`)
  .join('\n');
renderPdf(shell('CCNA 200-301 — Grille de relecture', body, CSS, 'A4'), 'grille-relecture', { size: 'A4', verbose: true }).then((b) => { if (b) process.exitCode = 1; });
