const fr = require('../fiches/35.js');
const tr = require('./_tr');

module.exports = {
  num: 35,
  domain: '5.0 Security Fundamentals',
  objectives: '5.7',
  title: 'L2 security: port security, snooping',
  attend: 'Configure and verify layer 2 security features: port security, DHCP snooping and Dynamic ARP Inspection.',
  essentiel: [
    'Port security: limits the number of source MAC addresses on a port (1 by default). Static, dynamic or sticky learning (learned MACs written to the running-config). The port must be a static access or trunk port.',
    'Violation: shutdown (default: port err-disabled), restrict (frames dropped, logged and counted), protect (frames dropped, no log, no counter).',
    'DHCP snooping: ports are untrusted by default. A server message (Offer, Ack) received on an untrusted port is dropped, which defeats rogue DHCP servers. The switch keeps a binding table: MAC, IP, VLAN, port, lease.',
    'Option 82: inserted by the switch by default; an IOS DHCP server may then reject the request. <code>no ip dhcp snooping information option</code> turns it off.',
    'DAI (Dynamic ARP Inspection): on untrusted ports, each ARP is checked against the snooping table; forged IP-MAC bindings (ARP spoofing) are dropped. Default limit: 15 ARP/s per untrusted port.',
    'Order: DHCP snooping (global and per VLAN), trusted ports (uplinks, server), then DAI on the same VLANs with <code>ip arp inspection trust</code> on the uplinks.',
  ],
  schema: tr(fr.schema, [
    ['aria:Sécurité de couche 2', 'Layer 2 security'],
    ['Serveur DHCP légitime', 'Legitimate DHCP server'], ['DHCP pirate', 'Rogue DHCP'], ['Offer rejeté (untrusted)', 'Offer dropped (untrusted)'],
    ['Attaquant', 'Attacker'], ['ARP falsifié', 'Spoofed ARP'], ['rejeté par DAI', 'dropped by DAI'],
  ]),
  caption: 'Only port g0/1 may send DHCP replies. DAI relies on the table built by snooping to validate each ARP.',
  commandes: [
    ['SW1(config-if)# switchport port-security', 'Enables port security'],
    ['SW1(config-if)# switchport port-security maximum 2', 'Two MACs allowed'],
    ['SW1(config-if)# switchport port-security mac-address sticky', 'Learned MACs kept'],
    ['SW1(config-if)# switchport port-security violation restrict', 'Drop + log'],
    ['SW1(config)# ip dhcp snooping vlan 10', 'Snooping on VLAN 10 (+ global)'],
    ['SW1(config-if)# ip dhcp snooping trust', 'Port toward the real server'],
    ['SW1(config)# ip arp inspection vlan 10', 'DAI on VLAN 10'],
    ['SW1# show port-security interface g0/5', 'Mode, MACs, violations', true],
    ['SW1# show ip dhcp snooping binding', 'Binding table', true],
  ],
  pieges: [
    'Port security on a dynamic auto port: command rejected; the port must be access or trunk.',
    'Protect mode: no log, no counter, violations go unnoticed.',
    'DAI with no DHCP snooping and no ARP ACL: every ARP on untrusted ports is dropped.',
  ],
  qcm: [
    { q: 'What is the default port security violation mode?', o: ['protect', 'restrict', 'shutdown', 'drop'], four: true, a: 'C', why: 'shutdown puts the port in err-disabled.' },
    { q: 'Where does <code>ip dhcp snooping trust</code> go?', o: ['On every access port', 'Toward the legitimate DHCP server', 'On no port', 'On the SVI'], a: 'B', why: 'Only ports leading to the real server should accept Offer and Ack.' },
    { q: 'Which feature stops an ARP spoofing attack?', o: ['Port security', 'BPDU Guard', 'DHCP snooping alone', 'DAI'], a: 'D', why: 'DAI validates each ARP; snooping only provides the table.' },
  ],
  mnemo: 'Snooping first: DAI reads its table.',
};
