const fr = require('../fiches/15.js');
const tr = require('./_tr');

module.exports = {
  num: 15,
  domain: '2.0 Network Access',
  objectives: '2.5',
  title: 'Rapid PVST+: PortFast and guards',
  attend: 'Interpret PortFast, BPDU Guard, BPDU Filter, Root Guard and Loop Guard, and their effect on port state.',
  essentiel: [
    'PortFast: an access port to an endpoint, put into forwarding immediately; RSTP treats it as an edge port. STP stays active on it. Never toward a switch.',
    'BPDU Guard: any BPDU received puts the port in err-disabled. Pair it with PortFast on user ports; globally, <code>spanning-tree portfast bpduguard default</code> covers every PortFast port.',
    'BPDU Filter: stops sending BPDUs. Globally, a received BPDU removes PortFast from the port. Per interface, it ignores every BPDU in and out, which can create a loop.',
    'Root Guard: on DPs that must never lead to the root. A superior BPDU puts the port in root-inconsistent (blocked); it recovers on its own when those BPDUs stop.',
    'Loop Guard: on root and alternate ports. If BPDUs stop (unidirectional link), the port goes loop-inconsistent instead of becoming designated.',
    'Leaving err-disabled: <code>shutdown</code> then <code>no shutdown</code>, or <code>errdisable recovery cause bpduguard</code> (300 s by default).',
  ],
  schema: tr(fr.schema, [
    ['aria:Protections STP', 'STP guards'],
    ['SW2 · accès', 'SW2 · access'], ['forwarding immédiat', 'immediate forwarding'],
    ['g0/11 · switch ajouté', 'g0/11 · added switch'], ['BPDU reçu', 'BPDU received'],
  ]),
  caption: 'Root Guard protects the root from the distribution layer; Loop Guard watches the access root port; BPDU Guard shuts the port where a switch was plugged in.',
  commandes: [
    ['SW2(config-if)# spanning-tree portfast', 'PortFast on the port'],
    ['SW2(config-if)# spanning-tree bpduguard enable', 'BPDU Guard on the port'],
    ['SW2(config)# spanning-tree portfast bpduguard default', 'BPDU Guard on PortFast ports'],
    ['SW1(config-if)# spanning-tree guard root', 'Root Guard'],
    ['SW2(config-if)# spanning-tree guard loop', 'Loop Guard'],
    ['SW2(config)# errdisable recovery cause bpduguard', 'Automatic recovery'],
    ['SW2# show interfaces status err-disabled', 'Err-disabled ports', true],
    ['SW2# show spanning-tree interface g0/10 detail', 'PortFast, BPDU Guard, BPDUs', true],
  ],
  pieges: [
    'PortFast does not disable STP: it only removes the wait before forwarding.',
    'Root Guard blocks while superior BPDUs arrive; BPDU Guard shuts the port at the first BPDU.',
    'Without <code>errdisable recovery</code>, an err-disabled port needs <code>shutdown</code> then <code>no shutdown</code>.',
  ],
  qcm: [
    { q: 'A user plugs a switch into a port with PortFast and BPDU Guard. Port state?', o: ['Forwarding', 'Root-inconsistent', 'Err-disabled', 'Blocking'], a: 'C', why: 'The added switch sends BPDUs: BPDU Guard disables the port.' },
    { q: 'Which guard puts a port in root-inconsistent on a superior BPDU?', o: ['Root Guard', 'BPDU Guard', 'Loop Guard', 'PortFast'], four: true, a: 'A', why: 'Root Guard refuses a root behind that port.' },
    { q: 'Which feature blocks an alternate port that no longer receives BPDUs?', o: ['BPDU Filter', 'Root Guard', 'PortFast', 'Loop Guard'], four: true, a: 'D', why: 'Loop Guard puts the port in loop-inconsistent instead of unblocking it.' },
  ],
  mnemo: 'BPDU Guard cuts, Root Guard blocks, Loop Guard holds.',
};
