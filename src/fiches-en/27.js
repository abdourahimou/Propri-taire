const fr = require('../fiches/27.js');
const tr = require('./_tr');

module.exports = {
  num: 27,
  domain: '4.0 IP Services',
  objectives: '4.1',
  title: 'Static NAT, pools and PAT',
  attend: 'Configure and verify inside source NAT: static, dynamic with a pool, and with overload (PAT).',
  essentiel: [
    'Inside local: private address of the inside host. Inside global: public address that represents it. Outside global: real address of the outside host. Outside local: that same address as seen from inside (identical without outside NAT).',
    '<code>ip nat inside</code> on the LAN side, <code>ip nat outside</code> on the ISP side: translation applies only to traffic moving from one to the other.',
    'Static NAT: permanent 1:1 mapping, for a server reachable from the Internet.',
    'Dynamic NAT: an ACL selects the addresses to translate, a pool provides the public addresses; temporary 1:1 mapping. Pool exhausted: new flows are dropped.',
    'PAT (overload): many hosts share one public address, told apart by source port. Common form: <code>ip nat inside source list 1 interface g0/0/0 overload</code>.',
    'Dynamic translations expire after 24 h of inactivity by default; <code>clear ip nat translation *</code> clears them.',
  ],
  schema: tr(fr.schema, [
    ['aria:Traduction PAT', 'PAT translation'],
    ['adresse publique + port', 'public address + port'], ['adresse privée réelle', 'real private address'],
    ['port réattribué si déjà pris', 'port reassigned if taken'],
  ]),
  caption: 'Two hosts open HTTPS sessions with the same source port: R1 keeps 49152 for the first and gives the second another port.',
  commandes: [
    ['R1(config-if)# ip nat inside', 'LAN-side interface'],
    ['R1(config-if)# ip nat outside', 'ISP-side interface'],
    ['R1(config)# ip nat inside source static 192.168.1.10 203.0.113.10', 'Static NAT (server)'],
    ['R1(config)# access-list 1 permit 192.168.1.0 0.0.0.255', 'Addresses to translate'],
    ['R1(config)# ip nat pool PUB 203.0.113.17 203.0.113.30 netmask 255.255.255.240', 'Pool of public addresses'],
    ['R1(config)# ip nat inside source list 1 pool PUB', 'Dynamic NAT'],
    ['R1(config)# ip nat inside source list 1 interface g0/0/0 overload', 'PAT on the interface'],
    ['R1# show ip nat translations', 'Translation table', true],
    ['R1# show ip nat statistics', 'Counters, inside/outside interfaces', true],
  ],
  pieges: [
    '<code>ip nat inside</code> and <code>ip nat outside</code> swapped: nothing is translated.',
    'An ACL that misses the LAN: traffic leaves untranslated and replies never come back.',
    'Inside global = public address of the inside host; inside local = its private address.',
  ],
  qcm: [
    { q: 'In the diagram table, what is the inside local address of the first flow?', o: ['203.0.113.2', '192.168.1.11', '198.51.100.80', '203.0.113.1'], four: true, a: 'B', why: 'Inside local: the real private address of the inside host.' },
    { q: 'Which keyword lets 200 hosts share one public address?', o: ['static', 'pool', 'overload', 'extendable'], four: true, a: 'C', why: 'overload enables PAT: multiplexing by port number.' },
    { q: 'Dynamic NAT without overload, pool of 14 addresses all in use. What happens to a 15th host flow?', o: ['Translated with PAT', 'Sent untranslated', 'Uses the interface IP', 'Dropped'], a: 'D', why: 'With no free pool address, the packet is not translated and is dropped.' },
  ],
  mnemo: 'Local = at home, global = as seen from the Internet.',
};
