// Cahier d'exercices de calcul : énoncés puis corrigés (A5).
// Données : data/exercices-calcul.json, produit par src/bonus/gen_subnet.py.
const fs = require('fs');
const path = require('path');
const { band, foot, shell, renderPdf, ROOT } = require('./doc');

const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'exercices-calcul.json'), 'utf8'));
const LABEL = 'CCNA 200-301 — Exercices de calcul';
const c = (s) => `<code class="p">${s}</code>`;
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F');

let pages = [];
const page = (title, mid, content) => pages.push({ title, mid, content });

// ---------- Énoncés ----------
const blanks = (n, h = 6.2) => Array.from({ length: n }, () => `<td class="blank" style="height:${h}mm"></td>`).join('');

page('Bonus · Calcul', 'Énoncés', `
<h1>Exercices de calcul</h1>
<p class="lead">Six séries, du plus simple au plus complet. Faire chaque série sans calculatrice, chronométrée : à l'examen, une question de sous-réseau doit prendre moins d'une minute. Corrigés en fin de cahier.</p>
<section><h2><span class="n">01</span>Identifier un sous-réseau</h2>
<p class="note" style="margin-bottom:1mm">Pour chaque adresse, donner le masque, l'adresse réseau, le broadcast et le nombre d'hôtes utilisables.</p>
<table class="ex" style="table-layout:fixed"><colgroup><col style="width:5mm"><col style="width:33mm"><col><col><col><col style="width:12mm"></colgroup><thead><tr><th></th><th>Adresse</th><th>Masque</th><th>Réseau</th><th>Broadcast</th><th>Hôtes</th></tr></thead><tbody>
${D.identify.map((e, i) => `<tr><td class="n">${i + 1}</td><td class="m">${c(e.q)}</td>${blanks(4, 9.6)}</tr>`).join('')}
</tbody></table></section>`);

page('Bonus · Calcul', 'Énoncés', `
<section style="margin-top:2.4mm"><h2><span class="n">02</span>Choisir le masque</h2>
<p class="note" style="margin-bottom:1mm">Donner le plus long préfixe (le moins d'adresses perdues) qui offre au moins le nombre d'hôtes demandé.</p>
<table class="ex"><thead><tr><th></th><th>Hôtes requis</th><th>Préfixe</th><th>Masque</th><th>Hôtes offerts</th></tr></thead><tbody>
${D.mask.map((e, i) => `<tr><td class="n">${i + 1}</td><td>${fmt(e.need)}</td>${blanks(3, 7.4)}</tr>`).join('')}
</tbody></table></section>
<section><h2><span class="n">03</span>Wildcard mask</h2>
<p class="note" style="margin-bottom:1mm">Écrire le couple adresse / wildcard à utiliser dans une ACL ou une commande <code>network</code> OSPF.</p>
<table class="ex"><thead><tr><th></th><th>Réseau</th><th>Wildcard</th></tr></thead><tbody>
${D.wildcard.map((e, i) => `<tr><td class="n">${i + 1}</td><td class="m">${c(e.net)}</td>${blanks(1, 7.4)}</tr>`).join('')}
</tbody></table></section>`);

const vlsmTable = (v, letter) => `
<p style="margin-bottom:1mm"><b>Cas ${letter}</b> · bloc ${c(v.base)} · besoins : ${v.needs.map(([n, h]) => `${n} (${h})`).join(', ')}.</p>
<table class="ex"><thead><tr><th>Segment</th><th>Réseau / préfixe</th><th>Première – dernière</th><th>Broadcast</th></tr></thead><tbody>
${v.needs.map(() => `<tr>${blanks(4, 8.6)}</tr>`).join('')}
</tbody></table>`;

page('Bonus · Calcul', 'Énoncés', `
<section style="margin-top:2.4mm"><h2><span class="n">04</span>Plan VLSM</h2>
<p class="note" style="margin-bottom:1.4mm">Allouer les segments du plus grand au plus petit, chacun aligné sur un multiple de sa taille. Indiquer la première adresse restée libre.</p>
${vlsmTable(D.vlsm[0], 'A')}
${vlsmTable(D.vlsm[1], 'B')}
<p class="note">Première adresse libre : A ______________ · B ______________</p>
</section>`);

page('Bonus · Calcul', 'Énoncés', `
<section style="margin-top:2.4mm"><h2><span class="n">05</span>IPv6</h2>
<p class="note" style="margin-bottom:1mm">a) Écrire la forme abrégée (RFC 5952 : minuscules, un seul <code>::</code> sur la plus longue suite de zéros).</p>
<table class="ex"><tbody>
${D.ipv6.abbrev.map((e, i) => `<tr><td class="n">${i + 1}</td><td class="m" style="font-size:7.8pt">${c(e.full)}</td><td class="blank" style="width:38%;height:8.4mm"></td></tr>`).join('')}
</tbody></table>
<p class="note" style="margin-bottom:1mm">b) Identifiant EUI-64 modifié et adresse obtenue sur le préfixe ${c('2001:db8:acad:1::/64')}.</p>
<table class="ex"><tbody>
${D.ipv6.eui64.map((e, i) => `<tr><td class="n">${i + 7}</td><td class="m">${c(e.mac)}</td><td class="blank" style="width:62%;height:8.4mm"></td></tr>`).join('')}
</tbody></table>
<p class="note" style="margin-bottom:1mm">c) Le site reçoit ${c('2001:db8:cafe::/48')}. Écrire le /64 numéro…</p>
<table class="ex"><tbody>
${D.ipv6.subnets.map((e, i) => `<tr><td class="n">${i + 10}</td><td>${e.index} (en décimal)</td><td class="blank" style="width:55%;height:8.4mm"></td></tr>`).join('')}
</tbody></table></section>`);

page('Bonus · Calcul', 'Énoncés', `
<section style="margin-top:2.4mm"><h2><span class="n">06</span>Résumé de routes</h2>
<p class="note" style="margin-bottom:1mm">Donner la plus petite route unique qui couvre tous les réseaux du groupe.</p>
<table class="ex"><thead><tr><th></th><th>Réseaux</th><th>Résumé</th></tr></thead><tbody>
${D.summary.map((e, i) => `<tr><td class="n">${i + 1}</td><td class="m" style="font-size:8pt">${e.nets.map(c).join('<br>')}</td><td class="blank" style="width:34%"></td></tr>`).join('')}
</tbody></table></section>
<section><h2>Méthode express</h2>
<ol class="ess">
<li>Repérer l'octet « intéressant » : celui où le masque n'est ni 255 ni 0.</li>
<li>Pas = 256 − valeur du masque dans cet octet. Les réseaux tombent sur les multiples du pas.</li>
<li>Broadcast = réseau suivant − 1. Hôtes = 2<sup>h</sup> − 2.</li>
<li>Wildcard = 255.255.255.255 − masque, octet par octet.</li>
<li>Résumé : garder les bits communs à tous les réseaux, en partant de la gauche.</li>
</ol></section>`);

// ---------- Corrigés ----------
const ans = (s) => `<span style="color:var(--ok)">${s}</span>`;
page('Bonus · Calcul', 'Corrigés', `
<h1 style="font-size:16pt">Corrigés</h1>
<section><h2><span class="n">01</span>Identifier un sous-réseau</h2>
<table class="ex"><tbody>
${D.identify.map((e, i) => `<tr><td class="n">${i + 1}</td><td class="m" style="font-size:8pt">${c(e.q)}<br>${ans(`${e.mask} · réseau ${e.network} · bc ${e.broadcast}`)}</td><td style="text-align:right;white-space:nowrap">${ans(fmt(e.hosts))}</td></tr>`).join('')}
</tbody></table></section>`);

page('Bonus · Calcul', 'Corrigés', `
<section style="margin-top:2.4mm"><h2><span class="n">02</span>Choisir le masque</h2>
<table class="ex"><thead><tr><th></th><th>Requis</th><th>Préfixe</th><th>Masque</th><th>Offerts</th></tr></thead><tbody>
${D.mask.map((e, i) => `<tr><td class="n">${i + 1}</td><td>${fmt(e.need)}</td><td>${ans('/' + e.prefix)}</td><td class="m">${ans(e.mask)}</td><td>${ans(fmt(e.hosts))}</td></tr>`).join('')}
</tbody></table></section>
<section><h2><span class="n">03</span>Wildcard mask</h2>
<table class="ex"><tbody>
${D.wildcard.map((e, i) => `<tr><td class="n">${i + 1}</td><td class="m">${c(e.net)}</td><td class="m">${ans(e.acl)}</td></tr>`).join('')}
</tbody></table></section>`);

const vlsmAns = (v, letter) => `
<p style="margin-bottom:1mm"><b>Cas ${letter}</b> · ${c(v.base)}</p>
<table class="ex"><thead><tr><th>Segment</th><th>Réseau</th><th>Plage</th><th>Broadcast</th></tr></thead><tbody>
${v.plan.map((r) => `<tr><td>${r.name} (${r.need})</td><td class="m" style="font-size:8pt">${ans(r.net)}</td><td class="m" style="font-size:8pt">${ans(`.${r.first.split('.').slice(-1)} – .${r.last.split('.').slice(-1)}`)}${r.first.split('.')[2] !== r.last.split('.')[2] ? '<br>' + ans(`(${r.first} – ${r.last})`) : ''}</td><td class="m" style="font-size:8pt">${ans(r.broadcast)}</td></tr>`).join('')}
</tbody></table>
<p class="note" style="margin-bottom:1.6mm">Première adresse libre : ${c(v.free_from)}</p>`;

page('Bonus · Calcul', 'Corrigés', `
<section style="margin-top:2.4mm"><h2><span class="n">04</span>Plan VLSM</h2>
${vlsmAns(D.vlsm[0], 'A')}
${vlsmAns(D.vlsm[1], 'B')}
</section>`);

page('Bonus · Calcul', 'Corrigés', `
<section style="margin-top:2.4mm"><h2><span class="n">05</span>IPv6</h2>
<table class="ex"><tbody>
${D.ipv6.abbrev.map((e, i) => `<tr><td class="n">${i + 1}</td><td class="m">${ans(c(e.short))}</td></tr>`).join('')}
${D.ipv6.eui64.map((e, i) => `<tr><td class="n">${i + 7}</td><td class="m" style="font-size:8pt">${c(e.mac)} → ${ans(c(e.iid))}<br>${ans(c(e.gua))}</td></tr>`).join('')}
${D.ipv6.subnets.map((e, i) => `<tr><td class="n">${i + 10}</td><td class="m">${e.index} = 0x${e.index.toString(16)} → ${ans(c(e.subnet))}</td></tr>`).join('')}
</tbody></table></section>
<section><h2><span class="n">06</span>Résumé de routes</h2>
<table class="ex"><tbody>
${D.summary.map((e, i) => `<tr><td class="n">${i + 1}</td><td class="m">${ans(c(e.summary))} · ${c(e.mask)}</td></tr>`).join('')}
</tbody></table>
<p class="note">Tous ces résumés sont exacts : ils couvrent les réseaux du groupe et rien d'autre.</p></section>`);

const body = pages
  .map((p, i) => `<section class="page">${band(p.title, p.mid, `E${i + 1}<small>/${pages.length}</small>`)}${p.content}${foot(LABEL, i + 1)}</section>`)
  .join('\n');

renderPdf(shell('CCNA 200-301 — Exercices de calcul', body), 'exercices-calcul', { verbose: true }).then((bad) => { if (bad) process.exitCode = 1; });
