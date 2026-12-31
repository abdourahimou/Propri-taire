const fr = require('../fiches/03.js');
const tr = require('./_tr');

module.exports = {
  num: 3,
  domain: '1.0 Network Fundamentals',
  objectives: '1.3 · 1.4',
  title: 'Cabling and interface issues',
  attend:
    'Compare single-mode fiber, multimode fiber and copper, then identify collisions, errors and duplex or speed mismatches on an interface.',
  essentiel: [
    'UTP copper: 100 m maximum per segment, RJ-45 connector. Straight-through: PC or router to switch. Crossover: switch–switch, router–router, PC–router. Auto-MDIX fixes a wrong cable choice.',
    'Multimode fiber (MMF): 50 or 62.5 µm core, short distances. Single-mode (SMF): about 9 µm core, laser, several kilometres. Fiber ignores electromagnetic interference; SFP / SFP+ modules.',
    'Shared media (hub): half duplex, CSMA/CD, collisions are normal. Point to point (switch): full duplex, no collision possible.',
    '<code>show interfaces</code> counters: runts (&lt; 64 bytes), giants (&gt; 1518 bytes), CRC (corrupt frame: cabling, interference), collisions, late collisions (after the first 64 bytes).',
    'Autonegotiation: if the other side is hard-coded, the interface detects speed but not duplex; it falls back to half at 10 or 100 Mbit/s, full at 1 Gbit/s. Different speeds: link down.',
    'Duplex mismatch: the half side sees collisions and late collisions; the full side sees CRC errors and runts. The link stays up.',
  ],
  schema: tr(fr.schema, [
    ['aria:Duplex mismatch et types de câbles', 'Duplex mismatch and cable types'],
    ['détecte 100 Mbit/s', 'detects 100 Mbit/s'], ['duplex : half', 'duplex: half'], ['reste en full', 'stays full'],
    ['lien up/up, débit dégradé', 'link up/up, poor throughput'], ['centaines de mètres', 'hundreds of metres'],
    ['Monomode', 'Single-mode'], ['laser, km', 'laser, km'], ['Cuivre UTP', 'UTP copper'], ['4 paires, RJ-45', '4 pairs, RJ-45'],
    ['cœur 50 ou 62,5 µm', 'core 50 or 62.5 µm'], ['cœur ≈ 9 µm', 'core ≈ 9 µm'],
  ]),
  caption: 'Top, SW1 autonegotiating against a hard-coded SW2: speed is detected, duplex falls back to half. Bottom, cross-sections to scale: 125 µm cladding, black core.',
  commandes: [
    ['SW1(config-if)# speed 100', 'Hard-codes the speed'],
    ['SW1(config-if)# duplex full', 'Hard-codes the duplex'],
    ['SW1(config-if)# speed auto', 'Back to autonegotiation (also <code>duplex auto</code>)'],
    ['SW1# show interfaces g0/1', 'CRC, runts, collisions', true],
    ['SW1# show interfaces status', 'Speed and duplex (a- = negotiated)', true],
    ['SW1# show interfaces counters errors', 'Errors per port', true],
    ['SW1# clear counters g0/1', 'Resets the counters'],
  ],
  pieges: [
    'A duplex mismatch leaves the interface up/up: only the counters (late collisions, CRC) reveal it.',
    'Collisions on a full-duplex link point to a fault: CSMA/CD is off there.',
    'The thinner fiber goes further: single-mode for kilometres, multimode inside the building.',
  ],
  qcm: [
    { q: 'SW1 autonegotiates; SW2 is hard-coded to 100/full on a FastEthernet link. What does SW1 run?', o: ['100 Mbit/s, full', '100 Mbit/s, half', 'Link down', '10 Mbit/s, half'], four: true, a: 'B', why: 'Speed is detected (100); duplex is not negotiated, so half by default at 100 Mbit/s.' },
    { q: 'Which counter rises on the half-duplex side of a duplex mismatch?', o: ['Giants', 'Output drops', 'Late collisions', 'Throttles'], four: true, a: 'C', why: 'The half side sees late collisions; the full side counts CRC errors.' },
    { q: 'Two buildings are 8 km apart. Which medium fits?', o: ['Single-mode fiber', 'UTP Cat6A', 'Multimode fiber', 'UTP Cat5e'], a: 'A', why: 'Only single-mode covers several kilometres; UTP stops at 100 m.' },
  ],
  mnemo: 'Half sees late collisions, full sees CRC errors.',
};
