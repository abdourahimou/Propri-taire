Seidou Hama Abdou Rahimou

Ingénieur Réseaux, Systèmes & Cybersécurité

Domaines

  Network Infrastructure
  Cybersecurity
  Firewall
  Systems Administration
  IT Documentation
  IT Training

Technologies

Cisco
Fortinet
Palo Alto
Windows Server
Linux
Veeam
Ubiquiti


Projects

network-lab

fortigate-lab

windows-server-lab

cybersecurity-lab

network-audit-template

infrastructure-documentation


Certifications

…

Contact

LinkedIn : https://www.linkedin.com/in/abdou-rahimou-seidou-hama-0431081b9
Portfolio
Email : seidouhama2016@gmail.com
## Fiches CCNA 200-301 v1.1

Pack de 40 fiches de révision (A5, 2 pages par fiche), en français.

- **Pack complet** : `dist/CCNA-200-301-Fiches-de-revision.pdf` (couverture, mode d'emploi, sommaire, 40 fiches ; 84 pages)
- Fiches seules : `dist/pdf/fiche-NN.pdf` · HTML autonomes : `dist/html/fiche-NN.html`
- Plan et répartition par domaine : `docs/plan-40-fiches.md`

### Régénérer

```
node src/build.js          # toutes les fiches (ou : node src/build.js 05 23)
node src/pack.js           # pages liminaires + assemblage du pack
```

Le script signale tout débordement de page. Prérequis : Node.js, Playwright avec Chromium, `pdfunite` (poppler), accès à Google Fonts.

### Version anglaise

```
node src/build.js --lang en         # dist/en/pdf/fiche-NN.pdf
node src/pack.js --lang en          # dist/en/CCNA-200-301-Revision-sheets.pdf (ajouter --a4 pour l'A4)
```

Les fiches anglaises (`src/fiches-en/`) réutilisent les schémas français et n'en traduisent que les libellés (`src/fiches-en/_tr.js` échoue si un libellé n'est pas trouvé).

### Bonus et diffusion

```
node src/bonus/exercices.js         # dist/bonus/exercices-calcul.pdf (réponses : python3 src/bonus/gen_subnet.py)
node src/bonus/memo.js              # dist/bonus/memo-a4.pdf
node src/bonus/qcm.js               # dist/bonus/banque-qcm.pdf (questions : data/qcm-banque.js)
node src/bonus/labs.js              # dist/bonus/labs-packet-tracer.pdf + labs/NN-*/<équipement>.txt
node src/pack.js --a4               # pack en A4 paysage, recto et verso d'une fiche sur la même feuille
node src/pack.js --extrait          # extrait gratuit (couverture, fiches 05, 23, 34, page de présentation)
node src/pack.js --acheteur "Nom"   # exemplaire nominatif dans dist/acheteurs/ (non versionné)
python3 src/check-glyphs.py dist/html/*.html   # aucun caractère hors des polices chargées
```

Le lien de vente et le contact affichés dans l'extrait se règlent dans `data/vente.json`.

### Sources

- `src/fiches/NN.js` : contenu d'une fiche (texte, schéma SVG, commandes, pièges, QCM)
- `src/template.js` : gabarit 2 pages et typographie française
- `src/fiche.css` : charte graphique
- `src/svg.js` : symboles réseau des schémas
- `src/front.js`, `src/pack.js` : pages liminaires et assemblage
