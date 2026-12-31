const fr = require('../fiches/19.js');
const tr = require('./_tr');

module.exports = {
  num: 19,
  domain: '3.0 IP Connectivity',
  objectives: '3.3',
  title: 'IPv4 static routes',
  attend: 'Configure and verify IPv4 static routes to a network and to a host.',
  essentiel: [
    'Syntax: <code>ip route</code> network mask, then next hop, outgoing interface, or both; optional AD (1 by default).',
    'Next hop only: recursive route; the router then looks up how to reach the next hop. Interface only: the route shows as "directly connected"; fine on point-to-point links, avoid on Ethernet (one ARP request per destination).',
    'Fully specified form (interface + next hop): recommended on Ethernet.',
    'Host route: mask <code>255.255.255.255</code> (/32), for one server. It beats the network route on prefix length.',
    'Installation: the route enters the table only if its next hop is reachable or its interface is up.',
    'Every forward route needs a return route on the far router. A static route does not adapt to failures (see floating static, sheet 21).',
  ],
  schema: tr(fr.schema, [
    ['aria:Routes statiques IPv4', 'IPv4 static routes'],
    ['aller : route sur R1', 'forward: route on R1'], ['retour : route sur R2', 'return: route on R2'],
  ]),
  caption: 'R1 reaches LAN B with a network route and the server with a host route. Without the route on R2, replies have no path back.',
  commandes: [
    ['R1(config)# ip route 192.168.2.0 255.255.255.0 10.0.12.2', 'Network via next hop'],
    ['R1(config)# ip route 192.168.2.0 255.255.255.0 g0/0/1', 'Via outgoing interface'],
    ['R1(config)# ip route 192.168.2.0 255.255.255.0 g0/0/1 10.0.12.2', 'Fully specified'],
    ['R1(config)# ip route 192.168.2.10 255.255.255.255 10.0.12.2', '/32 host route'],
    ['R2(config)# ip route 192.168.1.0 255.255.255.0 10.0.12.1', 'Return route'],
    ['R1# show ip route static', 'Installed S routes', true],
    ['R1# ping 192.168.2.10 source 192.168.1.1', 'Round-trip test', true],
    ['R1# traceroute 192.168.2.10', 'Path taken', true],
  ],
  pieges: [
    'Ping fails although the forward route is right: check the return route.',
    'Next hop unreachable: the route stays configured, but out of the table.',
    '<code>ip route 192.168.2.0 255.255.0.0 …</code> is rejected: address and mask do not match.',
  ],
  qcm: [
    { q: 'Which mask makes <code>ip route 192.0.2.50 … 10.0.0.2</code> a host route?', o: ['255.255.255.255', '255.255.255.0', '0.0.0.0', '255.255.255.254'], four: true, a: 'A', why: 'Host route = /32, that is 255.255.255.255.' },
    { q: 'A static via 10.0.12.2 is configured but missing from the table. Likely cause?', o: ['AD 1 too low', 'Mask is /24', 'Next hop unreachable', 'CEF disabled'], a: 'C', why: 'A recursive static is installed only if its next hop is reachable.' },
    { q: 'R1 has a route to LAN B; R2 has only its connected networks. Fix?', o: ['Route to LAN B on R1', 'Route to LAN A on R2', 'no shutdown on R1', 'AD 200 on R1'], a: 'B', why: 'The return path to 192.168.1.0/24 is missing on R2.' },
  ],
  mnemo: 'One route there, one route back.',
};
