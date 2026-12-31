const fr = require('../fiches/21.js');
const tr = require('./_tr');

module.exports = {
  num: 21,
  domain: '3.0 IP Connectivity',
  objectives: '3.3',
  title: 'Default and floating static routes',
  attend: 'Configure and verify a default route and a floating static backup route, in IPv4 and IPv6.',
  essentiel: [
    'Default route: <code>0.0.0.0 0.0.0.0</code> in IPv4, <code>::/0</code> in IPv6. It matches any destination with the shortest length (/0): used only when nothing better matches. Code S*, it sets the gateway of last resort.',
    'Typical use: edge router of a stub network toward its ISP.',
    'Floating static: a static route to the same destination with an AD higher than the primary route. It stays out of the table while the primary exists.',
    'AD value: above 1 to back up a static (5 here); above 110 to back up an OSPF route.',
    'Failover: the floating route is installed when the primary disappears (interface down, dynamic route withdrawn). A failure beyond the first link does not remove a static: no failover without tracking (IP SLA).',
    'Sending the default route to other routers: <code>default-information originate</code> under OSPF (sheet 23).',
  ],
  schema: tr(fr.schema, [
    ['aria:Route par défaut flottante', 'Floating default route'],
    ['FAI-1', 'ISP-1'], ['FAI-2', 'ISP-2'], ['principale · AD 1', 'primary · AD 1'], ['flottante · AD 5', 'floating · AD 5'],
  ]),
  caption: 'The floating route (AD 5) enters the table only when g0/0/0 goes down; it leaves as soon as the primary returns.',
  commandes: [
    ['R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1', 'Primary default route'],
    ['R1(config)# ip route 0.0.0.0 0.0.0.0 198.51.100.1 5', 'Floating, AD 5'],
    ['R1(config)# ipv6 route ::/0 2001:db8:f1::1', 'Primary IPv6 default'],
    ['R1(config)# ipv6 route ::/0 2001:db8:f2::1 5', 'Floating IPv6, AD 5'],
    ['R1# show ip route static', 'Active route only', true],
    ['R1# show running-config | include ip route', 'All configured statics', true],
    ['R1# show ip route 0.0.0.0', 'Default route detail', true],
  ],
  pieges: [
    'The floating route does not appear in <code>show ip route</code> while the primary is active: check it in the running-config.',
    'To back up an OSPF route (AD 110), a floating route at AD 5 is wrong: it would replace the OSPF route.',
    'Primary via a distant next hop: a failure further away does not remove it, so the floating route never takes over.',
  ],
  qcm: [
    { q: 'The primary default route is learned through OSPF. Which AD for the floating static?', o: ['1', '5', '110', '120'], four: true, a: 'D', why: 'It must exceed 110: at 1 or 5 the static would replace OSPF; at 110, a tie.' },
    { q: 'Which network / mask pair defines an IPv4 default route?', o: ['0.0.0.0 0.0.0.0', '0.0.0.0 255.255.255.255', '255.255.255.255 0.0.0.0', '127.0.0.0 255.0.0.0'], a: 'A', why: 'Mask 0.0.0.0: no bit to compare, every destination matches.' },
    { q: 'The floating route (AD 5) is missing from <code>show ip route</code>. Why?', o: ['Syntax error', 'The primary (AD 1) is active', 'ip routing missing', 'AD 5 not allowed'], a: 'B', why: 'One route per prefix: the one with the lowest AD.' },
  ],
  mnemo: 'Floating: same destination, higher AD; it sleeps while the primary lives.',
};
