// Banque de QCM : questions par domaine, puis corrigé. Options mélangées à graine fixe.
const { shell, renderPdf, AUTHOR } = require('./doc');
const Q = require('../../data/qcm-banque.js');

const DOMAINS = {
  1: 'Network Fundamentals', 2: 'Network Access', 3: 'IP Connectivity',
  4: 'IP Services', 5: 'Security Fundamentals', 6: 'Automation & Programmability',
};
const L = 'ABCDE';

// Générateur pseudo-aléatoire déterministe (mulberry32).
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const shuffle = (arr, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const r = rng(2003011);
// Position de la bonne réponse : chaque lettre A–D autant de fois, dans un ordre mélangé.
const singles = Q.filter((q) => !q.two).length;
const slots = shuffle(Array.from({ length: singles }, (_, i) => i % 4), r);
let si = 0;
const items = Q.map((q, i) => {
  let opts;
  if (q.two) {
    opts = shuffle([...q.ok.map((t) => ({ t, ok: true })), ...q.ko.map((t) => ({ t, ok: false }))], r);
  } else {
    opts = shuffle(q.ko.map((t) => ({ t, ok: false })), r);
    opts.splice(slots[si++], 0, { t: q.ok[0], ok: true });
  }
  const ans = opts.map((o, k) => (o.ok ? L[k] : '')).join('');
  return { ...q, n: i + 1, opts, ans };
});

// Contrôle : répartition des bonnes réponses (questions à réponse unique).
const dist = {};
items.filter((x) => !x.two).forEach((x) => (dist[x.ans] = (dist[x.ans] || 0) + 1));
console.log('Répartition des bonnes réponses :', dist);

const isCode = (t) => /^(show |ip |ipv6 |switchport|spanning-tree|encapsulation|network |permit |access-class|login |enable |no |standby|errdisable|channel)/.test(t) || /^[0-9a-fA-F:.\/ ]+$/.test(t);
const fmtOpt = (t) => (isCode(t) ? `<code class="p">${esc(t)}</code>` : esc(t));

const CSS = `
.qq { margin-bottom: 2.4mm; break-inside: avoid; }
.qq .h { display: flex; gap: 2mm; align-items: baseline; }
.qq .n { font-family: var(--f-title); font-weight: 700; font-size: 9.5pt; min-width: 6mm; }
.qq .t { font-size: 9.5pt; flex: 1; }
.qq .d { font-family: var(--f-title); font-size: 7pt; color: var(--ink-2); letter-spacing: .04em; }
.qq ul { list-style: none; display: grid; grid-template-columns: 1fr 1fr; column-gap: 4mm; margin: .6mm 0 0 8mm; font-size: 9.5pt; font-variant-ligatures: none; }
.qq ul.one { grid-template-columns: 1fr; }
.qq ul li { padding-left: 4mm; text-indent: -4mm; }
.qq ul li b { font-family: var(--f-title); display: inline-block; width: 4mm; text-indent: 0; }
.qq code.p { font-size: 8.5pt; }
.dh { font-family: var(--f-title); font-weight: 700; font-size: 13pt; border-bottom: var(--hair) solid var(--ink); padding-bottom: 1mm; margin-bottom: 2.4mm; }
.dh small { font-weight: 600; font-size: 8pt; color: var(--ink-2); letter-spacing: .04em; text-transform: uppercase; margin-left: 2mm; }
.an { display: grid; grid-template-columns: 7mm 9mm 1fr; column-gap: 1mm; font-size: 8.5pt; line-height: 1.3; border-bottom: var(--hair) solid var(--rule); padding: .5mm 0; }
.an .k { font-family: var(--f-title); font-weight: 700; }
.an .a { font-family: var(--f-title); font-weight: 700; color: var(--ok); }
.an .w { color: var(--ink-2); }
.intro p { font-size: 9.5pt; margin-bottom: 1.6mm; }
`;

let flow = '';
const blk = (left, mid, html, brk) => `<div data-left="${left}" data-mid="${mid}"${brk ? ' data-break="page"' : ''}>${html}</div>`;

flow += blk('Bonus · QCM', 'Présentation', `<div class="intro">
<h1>Banque de 120 QCM</h1>
<p>Questions au format de l'examen CCNA 200-301 v1.1, réparties selon le poids des domaines : 24 / 24 / 30 / 12 / 18 / 12. Sept questions demandent deux réponses, comme à l'examen.</p>
<p>Conseil : traiter un domaine d'une traite, chronométré à environ une minute par question, puis corriger avec les justifications en fin de cahier. Le numéro d'objectif du blueprint figure à droite de chaque question, pour revenir à la fiche correspondante.</p>
<table class="ex"><thead><tr><th>Domaine</th><th>Questions</th><th>Numéros</th></tr></thead><tbody>
${Object.entries(DOMAINS).map(([k, v]) => { const l = items.filter((x) => x.d.startsWith(k + '.')); return `<tr><td>${k}.0 ${v}</td><td>${l.length}</td><td>${l[0].n} à ${l[l.length - 1].n}</td></tr>`; }).join('')}
</tbody></table></div>`);

for (const [k, v] of Object.entries(DOMAINS)) {
  const list = items.filter((x) => x.d.startsWith(k + '.'));
  flow += blk('Bonus · QCM', `${k}.0 ${v}`, `<div class="dh">${k}.0 ${v}<small>${list.length} questions</small></div>`, true);
  for (const x of list) {
    const one = x.opts.some((o) => o.t.length > 30) || x.opts.length === 5;
    flow += blk('Bonus · QCM', `${k}.0 ${v}`, `<div class="qq"><div class="h"><span class="n">${x.n}</span><span class="t">${esc(x.q)}</span><span class="d">${x.d}</span></div>
<ul class="${one ? 'one' : ''}">${x.opts.map((o, i) => `<li><b>${L[i]}.</b>${fmtOpt(o.t)}</li>`).join('')}</ul></div>`);
  }
}

flow += blk('Bonus · QCM', 'Corrigé', `<div class="dh">Corrigé<small>réponses et justifications</small></div>`, true);
for (const x of items) {
  flow += blk('Bonus · QCM', 'Corrigé', `<div class="an"><span class="k">${x.n}</span><span class="a">${x.ans.split('').join(', ')}</span><span class="w">${esc(x.why)}</span></div>`);
}

const html = shell('CCNA 200-301 — Banque de QCM', `<div id="flow">${flow}</div>`, CSS);
renderPdf(html, 'banque-qcm', { paginate: { label: 'CCNA 200-301 — Banque de QCM', author: AUTHOR, prefix: 'Q' } }).then((b) => { if (b) process.exitCode = 1; });
