const fr = require('../fiches/17.js');
const tr = require('./_tr');

module.exports = {
  num: 17,
  domain: '3.0 IP Connectivity',
  objectives: '3.1',
  title: 'Reading the routing table',
  attend: 'Interpret the components of a routing table: protocol code, prefix, mask, next hop, administrative distance, metric and gateway of last resort.',
  essentiel: [
    'Codes: C connected, L local (interface address as /32), S static, O OSPF, D EIGRP, R RIP, B BGP; * marks a candidate default route; O IA inter-area; E1 and E2 OSPF external.',
    'An entry reads: code, prefix and length, [administrative distance / metric], next hop, age, outgoing interface.',
    'Administrative distance (AD): trust given to the source, lowest wins. Metric: path cost within one protocol.',
    'Gateway of last resort: next hop of the default route 0.0.0.0/0. "not set" means there is no default route.',
    'C and L routes: created as soon as an addressed interface is up/up, with no protocol; AD 0.',
    'Header line "10.0.0.0/8 is variably subnetted, 3 subnets, 3 masks": groups the subnets of classful network 10.0.0.0, with several mask lengths.',
  ],
  schema: tr(fr.schema, [
    ['aria:Lecture de show ip route', 'Reading show ip route'],
    ['préfixe / longueur', 'prefix / length'], ['[AD / métrique]', '[AD / metric]'], ['âge', 'age'], ['interface de sortie', 'outgoing interface'],
  ]),
  caption: 'Each field of the O line identified. The S* route provides the gateway of last resort; the L line is R1\'s own address on g0/0/1.',
  commandes: [
    ['R1# show ip route', 'Full IPv4 table', true],
    ['R1# show ip route ospf', 'O routes only', true],
    ['R1# show ip route connected', 'Connected networks', true],
    ['R1# show ip route 10.1.3.0', 'Detail of one entry', true],
    ['R1# show ipv6 route', 'IPv6 table', true],
  ],
  pieges: [
    'L is not a network: it is the router interface address, as /32 (/128 in IPv6).',
    'In [110/3], 110 is the administrative distance and 3 the metric, never the reverse.',
    '"Gateway of last resort is not set": with no match, the packet is dropped.',
  ],
  qcm: [
    { q: 'In <code>O 10.1.3.0/24 [110/3] via 10.0.12.2</code>, what is the metric?', o: ['110', '3', '24', '12'], four: true, a: 'B', why: 'The brackets hold [AD/metric]: AD 110, metric 3.' },
    { q: 'Which code identifies the address configured on a router interface?', o: ['C', 'S', 'L', '*'], four: true, a: 'C', why: 'L (local): interface address as /32. C: connected network.' },
    { q: 'Which line shows a static default route?', o: ['O*E2 0.0.0.0/0 [110/1]', 'C 0.0.0.0/0', 'L 203.0.113.2/32', 'S* 0.0.0.0/0 [1/0]'], a: 'D', why: 'S = static, * = candidate default. O*E2 is a default route learned through OSPF.' },
  ],
  mnemo: '[AD/metric]: trust first, cost second.',
};
