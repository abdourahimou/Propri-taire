const fr = require('../fiches/12.js');
const tr = require('./_tr');

module.exports = {
  num: 12,
  domain: '2.0 Network Access',
  objectives: '2.3',
  title: 'L2 discovery: CDP and LLDP',
  attend: 'Configure and verify the layer 2 discovery protocols CDP and LLDP.',
  essentiel: [
    'CDP (Cisco Discovery Protocol): proprietary, on by default on every Cisco interface. Advertises every 60 s, holdtime 180 s, multicast <code>0100.0CCC.CCCC</code>; CDPv2 by default.',
    'LLDP (Link Layer Discovery Protocol, IEEE 802.1AB): multi-vendor standard, off by default on most Cisco IOS devices. Timer 30 s, holdtime 120 s.',
    'Information exchanged: name (Device ID), local and remote interfaces, platform, capabilities (R, S, I…), software version, management address; CDP adds native VLAN, duplex and voice VLAN.',
    'Layer 2 protocols: only directly connected neighbours are seen, even without IP addressing. Advertisements do not cross a router.',
    'Enabling: CDP with <code>cdp run</code> (global) and <code>cdp enable</code> (interface); LLDP with <code>lldp run</code>, then <code>lldp transmit</code> and <code>lldp receive</code> per interface.',
    'Security: disable CDP and LLDP on exposed ports (Internet, user ports), since they reveal model and software version.',
  ],
  schema: tr(fr.schema, [
    ['aria:Voisins CDP de SW1', 'CDP neighbours of SW1'],
    ['interface de SW1', 'SW1 interface'], ['interface du voisin', 'neighbour interface'],
  ]),
  caption: 'Local Intrfce is the SW1 port; Port ID is the neighbour port. The neighbour IP address appears only with detail.',
  commandes: [
    ['SW1(config)# no cdp run', 'Turns CDP off on the whole switch'],
    ['SW1(config-if)# no cdp enable', 'Turns CDP off on one port'],
    ['SW1(config)# lldp run', 'Turns LLDP on globally'],
    ['SW1(config-if)# lldp transmit', 'LLDP sending (and lldp receive)'],
    ['SW1# show cdp neighbors', 'Neighbours, ports, platform', true],
    ['SW1# show cdp neighbors detail', 'Neighbour IP and version', true],
    ['SW1# show lldp neighbors', 'LLDP neighbours', true],
    ['SW1# show cdp', 'Timers 60 and 180 s, version', true],
  ],
  pieges: [
    '<code>show cdp neighbors</code> does not show the IP address: use <code>detail</code> or <code>show cdp entry</code>.',
    'Local Intrfce is the local switch interface; Port ID is the neighbour interface.',
    'LLDP is set per direction: <code>lldp transmit</code> and <code>lldp receive</code> are two commands.',
  ],
  qcm: [
    { q: 'Which command shows the management IP address of CDP neighbours?', o: ['show cdp interface', 'show cdp', 'show cdp neighbors', 'show cdp neighbors detail'], a: 'D', why: 'Only the detail view (or show cdp entry) lists addresses.' },
    { q: 'What are the default LLDP timers (advertisement / holdtime)?', o: ['60 / 180 s', '30 / 120 s', '10 / 40 s', '5 / 15 s'], four: true, a: 'B', why: 'LLDP: 30 and 120 s. CDP: 60 and 180 s.' },
    { q: 'A Cisco switch must discover another vendor switch. Which protocol to enable?', o: ['CDP', 'DTP', 'LLDP', 'VTP'], four: true, a: 'C', why: 'LLDP is the IEEE 802.1AB standard; CDP is Cisco proprietary.' },
  ],
  mnemo: 'Holdtime = 3 × timer for CDP (60/180), 4 × timer for LLDP (30/120).',
};
