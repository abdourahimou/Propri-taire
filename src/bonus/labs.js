// Livret des labs Packet Tracer (A5) + un fichier de configuration par équipement.
const fs = require('fs');
const path = require('path');
const { shell, renderPdf, ROOT, AUTHOR } = require('./doc');
const LABS = require('../../data/labs.js');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// 1) Fichiers de configuration
const OUT = path.join(ROOT, 'labs');
fs.rmSync(OUT, { recursive: true, force: true });
for (const lab of LABS) {
  const dir = path.join(OUT, `${lab.id}-${lab.slug}`);
  fs.mkdirSync(dir, { recursive: true });
  for (const [dev, cfg] of Object.entries(lab.configs)) {
    fs.writeFileSync(path.join(dir, `${dev}.txt`), `! Lab ${lab.id} : ${lab.title}\n! ${dev} - à coller en mode configuration globale (configure terminal)\n!\n${cfg}\n`);
  }
}
fs.writeFileSync(path.join(OUT, 'README.md'), `# Labs Packet Tracer — CCNA 200-301

Douze labs guidés. L'énoncé de chaque lab (objectifs, câblage, adressage, étapes, vérifications) est dans \`dist/bonus/labs-packet-tracer.pdf\`.

Chaque dossier contient la configuration complète de chaque équipement (\`R1.txt\`, \`S1.txt\`…), à coller en mode \`configure terminal\` après le câblage et l'adressage des PC.

Matériel Packet Tracer utilisé : routeurs ISR4331, switchs 2960-24TT, switch L3 3560-24PS (lab 04).

Ces configurations suivent la syntaxe Cisco IOS et ont été relues, mais elles n'ont pas été exécutées dans Packet Tracer par l'auteur du document : tester chaque lab avant diffusion. Si Packet Tracer refuse \`crypto key generate rsa general-keys modulus 2048\`, saisir \`crypto key generate rsa\` puis répondre 2048.

| Lab | Sujet | Fiches |
|---|---|---|
${LABS.map((l) => `| ${l.id} | ${l.title} | ${l.fiches} |`).join('\n')}
`);

// 2) Livret PDF
const CSS = `
.lab h1 { font-size: 16pt; margin: 0 0 1.4mm; }
.lab .ref { font-size: 8pt; color: var(--ink-2); margin-bottom: 2mm; }
.cfg { font-family: var(--f-mono); font-size: 8.5pt; line-height: 1.28; background: var(--code-bg); padding: 1.6mm 2mm; white-space: pre-wrap; margin-bottom: 2.4mm; }
.cfg-h { font-family: var(--f-title); font-weight: 700; font-size: 9.5pt; margin-bottom: .6mm; }
ol.steps { padding-left: 5mm; font-size: 9.5pt; margin-bottom: 2mm; }
ol.steps li { margin-bottom: .8mm; }
ul.obj { padding-left: 4mm; font-size: 9.5pt; margin-bottom: 2mm; }
`;
let flow = '';
const blk = (left, mid, html, brk) => `<div data-left="${left}" data-mid="${esc(mid)}"${brk ? ' data-break="page"' : ''}>${html}</div>`;
const table = (head, rows, monoCols = []) => `<table class="ex"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x, i) => `<td${monoCols.includes(i) ? ' class="m"' : ''}>${monoCols.includes(i) ? `<code class="p">${esc(x)}</code>` : esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

flow += blk('Bonus · Labs', 'Présentation', `<h1>Labs Packet Tracer</h1>
<p class="lead">Douze labs qui mettent en pratique les fiches. Pour chacun : câbler, adresser, configurer en suivant les étapes, puis valider avec les commandes de vérification. Les configurations complètes sont en fin de livret et dans le dossier <code>labs/</code>.</p>
${table(['Lab', 'Sujet', 'Fiches'], LABS.map((l) => [l.id, l.title, l.fiches]))}
<p class="note">Matériel : routeurs ISR4331, switchs 2960-24TT, switch L3 3560-24PS. Mots de passe de laboratoire : Lab-Secret1 (enable), admin / Lab-Admin1 (SSH), Lab-Con1 (console).</p>`);

for (const l of LABS) {
  const mid = `Lab ${l.id}`;
  flow += blk('Bonus · Labs', mid, `<div class="lab"><h1>${l.id} · ${esc(l.title)}</h1><p class="ref">Fiches associées : ${l.fiches}</p>
<h2>Objectifs</h2><ul class="obj">${l.objectifs.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></div>`, true);
  flow += blk('Bonus · Labs', mid, `<h2>Câblage</h2>${table(['Extrémité A', 'Extrémité B'], l.cablage)}`);
  flow += blk('Bonus · Labs', mid, `<h2>Adressage</h2>${table(['Équipement', 'Interface', 'Adresse', 'Passerelle'], l.adressage, [2])}`);
  flow += blk('Bonus · Labs', mid, `<h2>Étapes</h2><ol class="steps">${l.etapes.map((e) => `<li>${esc(e)}</li>`).join('')}</ol>`);
  flow += blk('Bonus · Labs', mid, `<h2>Vérifications</h2>${table(['Commande', 'Résultat attendu'], l.verifs, [0])}`);
}

flow += blk('Bonus · Labs', 'Solutions', `<h1>Solutions</h1><p class="lead">Configurations complètes, à coller en mode <code>configure terminal</code>. Identiques aux fichiers du dossier <code>labs/</code>.</p>`, true);
for (const l of LABS) {
  for (const [dev, cfg] of Object.entries(l.configs)) {
    flow += blk('Bonus · Labs', `Solutions · lab ${l.id}`, `<div class="cfg-h">Lab ${l.id} · ${dev}</div><div class="cfg">${esc(cfg)}</div>`);
  }
}

renderPdf(shell('CCNA 200-301 — Labs Packet Tracer', `<div id="flow">${flow}</div>`, CSS), 'labs-packet-tracer', { paginate: { label: 'CCNA 200-301 — Labs Packet Tracer', author: AUTHOR, prefix: 'L' } }).then((b) => { if (b) process.exitCode = 1; });
