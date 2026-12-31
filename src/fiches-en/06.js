const fr = require('../fiches/06.js');
const tr = require('./_tr');

module.exports = {
  num: 6,
  domain: '1.0 Network Fundamentals',
  objectives: '1.8 · 1.9',
  title: 'IPv6 addressing and address types',
  attend: 'Configure and verify an IPv6 prefix on an interface, and describe GUA, ULA, link-local, anycast, multicast and modified EUI-64 addresses.',
  essentiel: [
    '128 bits in eight 16-bit hexadecimal groups. Shortening: drop leading zeros; replace one run of all-zero groups with <code>::</code>. <code>2001:0db8:0000:0000:0000:0a00:0000:0001</code> → <code>2001:db8::a00:0:1</code>.',
    'Typical site prefix /48, subnets /64: the interface ID takes 64 bits. <code>2001:db8::/32</code> is reserved for documentation.',
    'GUA (Global Unicast): <code>2000::/3</code>, routable on the Internet. ULA (Unique Local): <code>FC00::/7</code>, in practice <code>FD00::/8</code>, the equivalent of private addresses. Link-local: <code>FE80::/10</code>, automatic on every IPv6 interface, never routed.',
    'Multicast <code>FF00::/8</code>: <code>FF02::1</code> all nodes, <code>FF02::2</code> all routers, <code>FF02::1:FF00:0/104</code> solicited-node (NDP). IPv6 has no broadcast. Anycast: one unicast address on several nodes; the nearest answers.',
    'Modified EUI-64: split the MAC in two, insert <code>FFFE</code> in the middle, flip the 7th bit of the first byte.',
    'Loopback <code>::1</code>, unspecified address <code>::</code>. A router routes IPv6 only with <code>ipv6 unicast-routing</code>.',
  ],
  schema: tr(fr.schema, [
    ['aria:Construction EUI-64', 'Building an EUI-64 ID'],
    ['1. Couper en deux', '1. Split in two'], ['2. Insérer FF FE', '2. Insert FF FE'],
    ['3. Inverser le 7<tspan baseline-shift="super" font-size="1.5">e</tspan> bit', '3. Flip the 7<tspan baseline-shift="super" font-size="1.5">th</tspan> bit'],
    ['U/L bit', 'U/L bit'], ['Résultat', 'Result'],
  ].filter(([a]) => a !== 'U/L bit')),
  caption: 'MAC 00:1A:2B:3C:4D:5E on prefix 2001:db8:acad:1::/64. The same ID is used for the automatic link-local address.',
  commandes: [
    ['R1(config)# ipv6 unicast-routing', 'Enables IPv6 routing'],
    ['R1(config-if)# ipv6 address 2001:db8:acad:1::1/64', 'Static GUA'],
    ['R1(config-if)# ipv6 address 2001:db8:acad:1::/64 eui-64', 'EUI-64 interface ID'],
    ['R1(config-if)# ipv6 address fe80::1 link-local', 'Manual link-local'],
    ['R1(config-if)# ipv6 enable', 'Automatic link-local only'],
    ['R1# show ipv6 interface brief', 'Addresses and state', true],
    ['R1# show ipv6 interface g0/0/0', 'Multicast groups joined', true],
  ],
  pieges: [
    '<code>::</code> may appear only once: <code>2001:db8::1::5</code> is invalid.',
    'Without <code>ipv6 unicast-routing</code>, addresses can be configured but the router does not route or send RAs.',
    'EUI-64 flips the 7th bit. <code>00</code> becomes <code>02</code>, not <code>01</code>.',
  ],
  qcm: [
    { q: 'Which form correctly shortens <code>2001:0db8:0000:0000:0001:0000:0000:0010</code>?', o: ['2001:db8::1::10', '2001:db8::1:0:0:10', '2001:db8:0:0:1::1', '2001:db8::1:10'], a: 'B', why: 'Only one :: ; 0010 becomes 10 and the other zeros stay written.' },
    { q: 'Which prefix identifies a link-local address?', o: ['FC00::/7', 'FF02::/16', '2000::/3', 'FE80::/10'], four: true, a: 'D', why: 'FE80::/10: link-local. FC00::/7: ULA; 2000::/3: GUA.' },
    { q: 'MAC <code>0050.56AB.CDEF</code>. Which EUI-64 interface ID?', o: ['0250:56ff:feab:cdef', '0050:56ff:feab:cdef', '0250:56fe:ffab:cdef', '0150:56ff:feab:cdef'], a: 'A', why: 'FFFE in the middle; 00 becomes 02 when the 7th bit is flipped.' },
  ],
  mnemo: 'FE80: link · FD: private · 2 or 3: global · FF: multicast.',
};
