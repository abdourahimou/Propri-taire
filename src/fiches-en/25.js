const fr = require('../fiches/25.js');
const tr = require('./_tr');

module.exports = {
  num: 25,
  domain: '3.0 IP Connectivity',
  objectives: '3.4',
  title: 'OSPF router ID and troubleshooting',
  attend: 'Configure the OSPF router ID, verify adjacencies and diagnose the most common failures.',
  essentiel: [
    'Router ID (RID): 32-bit identifier, unique in the domain. Chosen when the process starts: manual <code>router-id</code>, otherwise highest active loopback IP, otherwise highest active interface IP.',
    'Loopback: always up, stable address, ideal as RID. OSPF advertises it as /32 by default, whatever its mask.',
    'Duplicate RID: the two routers refuse the adjacency ("Duplicate router-id" message) and the LSDB becomes unstable.',
    'Method, bottom up: interface and address; OSPF enabled and area; passive interface; Hello parameters (timers, mask, authentication); MTU and RID; an ACL blocking protocol 89 or <code>224.0.0.5</code>.',
    'Neighbour Full but route missing: network not advertised, competing route with a lower AD (static), or a longer prefix elsewhere.',
    '<code>debug ip ospf hello</code> reports "Mismatched hello parameters" when timers or mask differ.',
  ],
  schema: tr(fr.schema, [
    ['aria:Dépannage OSPF', 'OSPF troubleshooting'],
    ['Interface up/up, bonne adresse ?', 'Interface up/up, right address?'],
    ['OSPF actif sur l\'interface, bonne aire ?', 'OSPF on the interface, right area?'],
    ['Interface passive ?', 'Passive interface?'],
    ['Hello/Dead, masque, auth. identiques ?', 'Hello/Dead, mask, auth. match?'],
    ['MTU égales, RID distincts ?', 'Same MTU, distinct RIDs?'],
    ['Voisin en FULL', 'Neighbour in FULL'],
  ]),
  caption: 'Check in this order: most failures sit in steps 1 to 4.',
  commandes: [
    ['R1(config)# interface loopback 0', 'Always-up interface'],
    ['R1(config-if)# ip address 1.1.1.1 255.255.255.255', 'Address used as RID'],
    ['R1(config-router)# router-id 1.1.1.1', 'Manual RID, takes precedence'],
    ['R1# clear ip ospf process', 'Applies a new RID'],
    ['R1# show ip ospf', 'RID and process settings', true],
    ['R1# debug ip ospf hello', 'Mismatched Hello parameters', true],
    ['R1# undebug all', 'Stops all debugging'],
  ],
  pieges: [
    'The RID does not need to be reachable or advertised: it is only an identifier.',
    'A /24 loopback is advertised as /32: neighbours see a different prefix from the configured mask.',
    'Neighbour Full but route missing: look for a lower-AD route or an unadvertised network.',
  ],
  qcm: [
    { q: 'R1: Lo0 10.255.0.1, g0/0/0 192.168.1.1, g0/0/1 10.0.12.1, no <code>router-id</code>. RID?', o: ['192.168.1.1', '10.255.0.1', '10.0.12.1', '0.0.0.0'], four: true, a: 'B', why: 'An active loopback beats physical interfaces, even with a lower address.' },
    { q: '<code>debug ip ospf hello</code> shows "Mismatched hello parameters". Cause?', o: ['Duplicate RID', 'MTU mismatch', 'Timer or mask mismatch', 'Different process IDs'], a: 'C', why: 'The message is about Hello fields: intervals and mask.' },
    { q: 'After <code>router-id 9.9.9.9</code>, <code>show ip ospf</code> still shows the old RID. What now?', o: ['no router ospf 1', 'shutdown on Lo0', 'copy run start', 'clear ip ospf process'], a: 'D', why: 'The RID is fixed when the process starts; restart it.' },
  ],
  mnemo: 'Bottom up: interface, OSPF, passive, Hello, MTU.',
};
