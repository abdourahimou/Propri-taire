const fr = require('../fiches/08.js');
const tr = require('./_tr');

module.exports = {
  num: 8,
  domain: '1.0 Network Fundamentals',
  objectives: '1.13',
  title: 'Switching and the MAC table',
  attend: 'Describe switching: MAC learning and aging, frame switching, frame flooding and the MAC address table.',
  essentiel: [
    'Learning: the switch reads the source MAC of each received frame and maps it to the ingress port and VLAN in its MAC (CAM) table.',
    'Forwarding: known destination, the frame leaves on that single port. If that port is the ingress port, the frame is filtered (dropped).',
    'Flooding: unknown destination (unknown unicast), broadcast <code>FFFF.FFFF.FFFF</code> or untracked multicast, the frame is copied to every port in the VLAN except the ingress port.',
    'Aging: a dynamic entry that is not refreshed is removed after 300 s by default. A static entry never ages out.',
    'Modes: store-and-forward (whole frame received, FCS checked; Catalyst default), cut-through (forwarded once the destination MAC is read, lowest latency, errors propagate), fragment-free (first 64 bytes read).',
    'Ethernet II frame: destination MAC (6 B), source MAC (6 B), EtherType (2 B: <code>0x0800</code> IPv4, <code>0x86DD</code> IPv6, <code>0x8100</code> 802.1Q), data (46 to 1500 B), FCS (4 B).',
  ],
  schema: tr(fr.schema, [
    ['aria:Apprentissage et inondation MAC', 'MAC learning and flooding'],
    ['1  Trame A → B : SW1 apprend 0011.1111.1111 sur g0/1.', '1  Frame A → B: SW1 learns 0011.1111.1111 on g0/1.'],
    ['2  B inconnue : inondation vers g0/2 et g0/3.', '2  B unknown: flooded to g0/2 and g0/3.'],
    ['3  B répond : SW1 apprend B ; échange unicast.', '3  B replies: SW1 learns B; unicast from now on.'],
    ['    PC-C ne reçoit plus rien.', '    PC-C receives nothing more.'],
  ]),
  caption: 'The switch learns from the source and decides on the destination. The table shown is the one after step 3.',
  commandes: [
    ['SW1# show mac address-table', 'Full MAC table', true],
    ['SW1# show mac address-table dynamic', 'Learned entries only', true],
    ['SW1# show mac address-table interface g0/1', 'Entries on one port', true],
    ['SW1# show mac address-table aging-time', 'Aging time', true],
    ['SW1(config)# mac address-table aging-time 600', 'Aging time set to 600 s'],
    ['SW1(config)# mac address-table static 0011.1111.1111 vlan 1 interface g0/1', 'Static entry'],
    ['SW1# clear mac address-table dynamic', 'Clears dynamic entries'],
  ],
  pieges: [
    'The switch learns the source MAC, never the destination MAC.',
    'Flooding stays inside the ingress VLAN: it never reaches other VLANs.',
    'Do not mix them up: 300 s for a switch MAC table, 4 h for the ARP cache of a Cisco router.',
  ],
  qcm: [
    { q: 'A frame arrives on g0/1 for a MAC that is not in the table. What does the switch do?', o: ['Drops it', 'Floods it in the VLAN, except on g0/1', 'Sends it to the router', 'Sends an ARP request'], a: 'B', why: 'Unknown unicast: flooded in the VLAN, never out of the ingress port.' },
    { q: 'What does the switch record when a frame arrives?', o: ['Destination MAC and port', 'Source IP and port', 'Source MAC, port and VLAN', 'Source MAC and source IP'], a: 'C', why: 'Learning uses the source MAC, mapped to the port and VLAN.' },
    { q: 'Default time before a dynamic MAC entry is removed?', o: ['4 h', '60 s', 'Never', '300 s'], four: true, a: 'D', why: 'Default aging time: 300 seconds.' },
  ],
  mnemo: 'Source to learn, destination to decide.',
};
