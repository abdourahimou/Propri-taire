const fr = require('../fiches/14.js');
const tr = require('./_tr');

module.exports = {
  num: 14,
  domain: '2.0 Network Access',
  objectives: '2.5',
  title: 'Rapid PVST+: election and roles',
  attend: 'Interpret Rapid PVST+ operation: root bridge election, root port selection, port roles and port states.',
  essentiel: [
    'STP removes layer 2 loops (broadcast storms, unstable MAC table, duplicate frames) by blocking redundant ports. Rapid PVST+: one RSTP (802.1w) instance per VLAN.',
    'Bridge ID = priority (32768 by default) + extended system ID (VLAN number) + MAC. VLAN 10: 32768 + 10 = 32778. Priority moves in steps of 4096. The lowest BID becomes root bridge.',
    'Root port (RP): on each non-root switch, the port with the lowest total cost to the root. Tie-breakers: cost, then neighbour BID, then neighbour port priority (128 by default), then neighbour port number.',
    'Default costs: 10 Mbit/s = 100, 100 Mbit/s = 19, 1 Gbit/s = 4, 10 Gbit/s = 2.',
    'Designated port (DP): one per segment, on the side with the best path to the root; every root port is DP. The others are alternate (backup for the RP) or backup (backup for a DP on the same segment), discarding.',
    'RSTP states: discarding, learning, forwarding. Fast convergence through proposal/agreement on point-to-point links. Timers: hello 2 s, max age 20 s, forward delay 15 s.',
  ],
  schema: tr(fr.schema, [
    ['aria:Élection Rapid PVST+', 'Rapid PVST+ election'],
    ['coût 4 par lien (1 Gbit/s)', 'cost 4 per link (1 Gbit/s)'], ['coût 4', 'cost 4'],
  ]),
  caption: 'SW1 (priority 24576 + 10) is root. On the SW2–SW3 link, SW2 wins with its lower MAC: its port is DP, the SW3 port is alternate.',
  commandes: [
    ['SW1(config)# spanning-tree mode rapid-pvst', 'Enables Rapid PVST+'],
    ['SW1(config)# spanning-tree vlan 10 root primary', 'Priority 24576 or lower'],
    ['SW2(config)# spanning-tree vlan 10 root secondary', 'Priority 28672'],
    ['SW1(config)# spanning-tree vlan 10 priority 4096', 'Fixed priority (multiple of 4096)'],
    ['SW3(config-if)# spanning-tree vlan 10 cost 10', 'Port cost'],
    ['SW1# show spanning-tree vlan 10', 'Root, roles, states, costs', true],
    ['SW1# show spanning-tree root', 'Root of each VLAN', true],
  ],
  pieges: [
    'The root bridge has the lowest BID, not the highest priority or the newest switch.',
    '<code>spanning-tree vlan 10 priority 30000</code> is rejected: priority is a multiple of 4096.',
    'The root bridge has no root port: all its ports are designated.',
  ],
  qcm: [
    { q: 'Default priority: which value does <code>show spanning-tree vlan 20</code> display?', o: ['32768', '32788', '32748', '4096'], four: true, a: 'B', why: '32768 + extended system ID 20 = 32788.' },
    { q: 'Default priorities; MACs: SW1 0011.0000.0003, SW2 0011.0000.0001, SW3 0011.0000.0002. Which switch is root?', o: ['SW3', 'SW1', 'SW2', 'The first one booted'], a: 'C', why: 'Equal priorities: the lowest MAC wins.' },
    { q: 'Which RSTP role is the backup for the root port?', o: ['Designated', 'Backup', 'Disabled', 'Alternate'], four: true, a: 'D', why: 'Alternate: another path to the root. Backup: backup for a DP on the same segment.' },
  ],
  mnemo: 'Root: lowest BID. RP: cheapest path to it. DP: one per segment.',
};
