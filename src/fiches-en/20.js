const fr = require('../fiches/20.js');
const tr = require('./_tr');

module.exports = {
  num: 20,
  domain: '3.0 IP Connectivity',
  objectives: '3.3',
  title: 'IPv6 static routes',
  attend: 'Configure and verify IPv6 static routes to a network and to a host, with a global next hop, a link-local next hop or an interface.',
  essentiel: [
    'Prerequisite: <code>ipv6 unicast-routing</code>. Syntax: <code>ipv6 route</code> prefix/length, then next hop, interface or both; optional AD (1 by default). No dotted mask.',
    'Global next hop (GUA): recursive route, as in IPv4.',
    'Link-local next hop: the outgoing interface is mandatory, because a link-local address is unique only on its link.',
    'Interface only: acceptable on a point-to-point link; on Ethernet, also give the next hop.',
    'Host route: /128 prefix. Default route: <code>::/0</code>.',
    'A link-local next hop does not change if global addressing is renumbered: the route stays valid.',
  ],
  schema: tr(fr.schema, [
    ['aria:Routes statiques IPv6', 'IPv6 static routes'],
    ['next hop global (récursive)', 'global next hop (recursive)'], ['next hop link-local + interface', 'link-local next hop + interface'],
    ['entièrement spécifiée', 'fully specified'], ['refusée : interface manquante', 'rejected: interface missing'],
  ]),
  caption: 'The first three forms lead to the same LAN. IOS rejects the fourth: a link-local next hop requires its interface.',
  commandes: [
    ['R1(config)# ipv6 unicast-routing', 'Enables IPv6 routing'],
    ['R1(config)# ipv6 route 2001:db8:2::/64 2001:db8:12::2', 'Global next hop'],
    ['R1(config)# ipv6 route 2001:db8:2::/64 g0/0/1 fe80::2', 'Link-local next hop'],
    ['R1(config)# ipv6 route 2001:db8:2::10/128 2001:db8:12::2', 'Host route'],
    ['R1(config)# ipv6 route ::/0 2001:db8:12::2', 'Default route'],
    ['R1# show ipv6 route static', 'Installed S routes', true],
    ['R1# show ipv6 neighbors', 'NDP resolution of the next hop', true],
    ['R1# ping 2001:db8:2::10', 'End-to-end test', true],
  ],
  pieges: [
    '<code>ipv6 route 2001:db8:2::/64 fe80::2</code> without an interface is rejected.',
    'Without <code>ipv6 unicast-routing</code>, the router forwards no IPv6 packet, static routes included.',
    'IPv6 default route: <code>::/0</code>, not <code>::/128</code> (the unspecified address).',
  ],
  qcm: [
    { q: 'Which command is valid with a link-local next hop?', o: ['ipv6 route 2001:db8:2::/64 fe80::2', 'ipv6 route 2001:db8:2::/64 g0/0/1 fe80::2', 'ipv6 route 2001:db8:2:: 64 fe80::2', 'ip route 2001:db8:2::/64 fe80::2'], one: true, a: 'B', why: 'Link-local next hop: the outgoing interface must be given.' },
    { q: 'Which prefix is an IPv6 default route?', o: ['::/128', '::1/128', '::/0', 'FF00::/8'], four: true, a: 'C', why: '::/0 matches every destination. ::1 is the loopback.' },
    { q: 'Which prefix length is an IPv6 host route?', o: ['/32', '/64', '/127', '/128'], four: true, a: 'D', why: '128-bit addresses: /128 means one host.' },
  ],
  mnemo: 'Link-local next hop: always with its interface.',
};
