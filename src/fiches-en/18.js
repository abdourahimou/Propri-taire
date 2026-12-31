const fr = require('../fiches/18.js');
const tr = require('./_tr');

module.exports = {
  num: 18,
  domain: '3.0 IP Connectivity',
  objectives: '3.2',
  title: 'How a router forwards packets',
  attend: 'Determine how a router picks the route for a packet by default: longest prefix match, then administrative distance, then metric.',
  essentiel: [
    'For each packet, the router uses the entry whose prefix covers the most bits of the destination address (longest prefix match), whatever protocol learned it.',
    'Administrative distance: breaks ties, before installation, between routes to the same prefix from different sources; only the lowest enters the table.<table class="ref"><tbody><tr><th>Source</th><td>Connected</td><td>Static</td><td>eBGP</td><td>EIGRP</td><td>OSPF</td><td>RIP</td><td>iBGP</td></tr><tr><th>AD</th><td>0</td><td>1</td><td>20</td><td>90</td><td>110</td><td>120</td><td>200</td></tr></tbody></table>',
    'Metric: breaks ties between paths to the same prefix inside one protocol. OSPF: total cost; RIP: hop count. Equal metrics: load sharing (ECMP).',
    'Fixed order: longest prefix, then lowest AD, then lowest metric. AD never compares two different prefix lengths.',
    'AD 255: untrusted source, route never installed. With no match and no default route, the packet is dropped and an ICMP Destination Unreachable goes back to the source.',
  ],
  schema: tr(fr.schema, [
    ['aria:Longest prefix match', 'Longest prefix match'],
    ['Paquet vers 10.1.1.70 : entrées de R1 qui correspondent', 'Packet to 10.1.1.70: R1 entries that match'],
    ['Retenue : 10.1.1.64/26 via 192.0.2.13. Son AD (110) dépasse celle des statiques, mais seule la longueur de préfixe compte ici.', 'Chosen: 10.1.1.64/26 via 192.0.2.13. Its AD (110) is higher than the statics, but only prefix length matters here.'],
  ]),
  caption: 'Four entries cover 10.1.1.70; the bar shows each prefix length. The /26 (10.1.1.64 to .127) wins.',
  commandes: [
    ['R1# show ip route 10.1.1.70', 'Entry chosen for this address', true],
    ['R1# show ip cef 10.1.1.70', 'Next hop actually used', true],
    ['R1# show ip route', 'Full table', true],
    ['R1(config)# ip route 10.1.1.0 255.255.255.0 192.0.2.9', 'The /24 static of the example'],
    ['R1(config-router)# maximum-paths 2', 'Number of ECMP paths (OSPF)'],
    ['R1(config-router)# distance 115', 'Changes the OSPF AD'],
  ],
  pieges: [
    'An OSPF /26 beats a static /24: prefix length comes before AD.',
    'AD only breaks ties between routes to the same prefix of the same length.',
    'A RIP metric and an OSPF metric cannot be compared: between protocols, only AD counts.',
  ],
  qcm: [
    { q: 'Entries: <code>S 172.16.0.0/16</code>, <code>O 172.16.4.0/22</code>, <code>O 172.16.4.0/24</code>. Which route for 172.16.5.10?', o: ['172.16.0.0/16', '172.16.4.0/22', '172.16.4.0/24', 'The default route'], a: 'B', why: '/24 covers 4.0–4.255 (no match); /22 covers 4.0–7.255: the longest that matches.' },
    { q: '10.5.0.0/16 is learned through both OSPF and RIP. Which route is installed?', o: ['The RIP route', 'Both', 'The OSPF route', 'The lowest metric'], a: 'C', why: 'Same prefix: AD decides, 110 (OSPF) against 120 (RIP).' },
    { q: 'What is the default AD of a static route?', o: ['0', '110', '120', '1'], four: true, a: 'D', why: 'Static: 1; connected: 0.' },
  ],
  mnemo: 'Longest first, most trusted next, cheapest last.',
};
