const fr = require('../fiches/34.js');
const tr = require('./_tr');

module.exports = {
  num: 34,
  domain: '5.0 Security Fundamentals',
  objectives: '5.6',
  title: 'Access control lists',
  attend: 'Configure and verify standard and extended, numbered and named IPv4 ACLs, then apply them on the right interface in the right direction.',
  essentiel: [
    'Top-down processing: the first matching line applies, the rest are skipped. An implicit <code>deny any</code> ends every ACL: a list with no <code>permit</code> blocks everything.',
    'Standard (1–99, 1300–1999): source address only, place near the destination. Extended (100–199, 2000–2699): protocol, source, destination, ports, place near the source.',
    'One ACL per interface, per direction, per protocol. <code>in</code>: traffic entering the router on that interface, checked before routing. <code>out</code>: traffic leaving it. An <code>out</code> ACL does not filter traffic the router generates itself.',
    'Wildcard mask: bit 0 = checked, bit 1 = ignored. <code>host 192.0.2.10</code> equals <code>192.0.2.10 0.0.0.0</code>; <code>any</code> equals <code>0.0.0.0 255.255.255.255</code>.',
    'Named ACL: lines numbered 10, 20, 30… by default. Insert with <code>15 deny …</code>, delete with <code>no 20</code>, without rewriting the list.',
    'VTY access (Telnet / SSH): <code>access-class</code> under <code>line vty</code>, not <code>ip access-group</code>.',
  ],
  schema: tr(fr.schema, [
    ['aria:Placement des ACL standard et étendue', 'Placing standard and extended ACLs'],
    ['ACL étendue FILTRE-WEB', 'Extended ACL WEB-FILTER'], ['in, près de la source', 'in, near the source'],
    ['ACL standard : out,', 'Standard ACL: out,'], ['près de la destination', 'near the destination'],
    ['Flux filtré : 192.168.10.0/24 <tspan class="m">→</tspan> 10.1.1.10, seul TCP 443 autorisé', 'Filtered flow: 192.168.10.0/24 <tspan class="m">→</tspan> 10.1.1.10, only TCP 443 allowed'],
  ]),
  caption: 'The extended ACL blocks the flow as soon as it enters R1. A standard ACL only sees the source: placed near it, it would cut access to every destination.',
  commandes: [
    ['R1(config)# ip access-list extended WEB-FILTER', 'Named extended ACL'],
    ['R1(config-ext-nacl)# 10 permit tcp 192.168.10.0 0.0.0.255 host 10.1.1.10 eq 443', 'Allows HTTPS to .10'],
    ['R1(config-ext-nacl)# 20 deny ip 192.168.10.0 0.0.0.255 host 10.1.1.10', 'Blocks any other flow to .10'],
    ['R1(config-ext-nacl)# 30 permit ip any any', 'Lets the rest through'],
    ['R1(config-if)# ip access-group WEB-FILTER in', 'Inbound on g0/0/0'],
    ['R1(config)# access-list 10 permit host 192.168.10.5', 'Standard ACL: admin PC'],
    ['R1(config-line)# access-class 10 in', 'VTY reserved for host .5'],
    ['R1# show access-lists', 'Lines and match counters', true],
    ['R1# show ip interface g0/0/0', 'ACLs applied in / out', true],
  ],
  pieges: [
    'A <code>deny ip any any</code> at sequence 10 makes every later <code>permit</code> useless.',
    'No final <code>permit ip any any</code>: all else is blocked, OSPF Hellos included.',
    'Standard ACL near the source: the host loses access to every destination.',
  ],
  qcm: [
    { q: 'Which wildcard mask matches network <code>172.16.32.0/20</code>?', o: ['0.0.16.255', '0.0.31.255', '0.0.15.0', '0.0.15.255'], four: true, a: 'D', why: '/20 = 255.255.240.0; 255.255.255.255 – 255.255.240.0 = 0.0.15.255.' },
    { q: 'Inbound ACL: <code>10 deny ip 192.168.10.0 0.0.0.255 any</code> then <code>20 permit ip host 192.168.10.5 any</code>. Packet from .5?', o: ['Permitted by line 20', 'Denied by line 10', 'Denied by the implicit deny', 'Permitted, host is more specific'], a: 'B', why: 'First match wins: line 10 covers .5.' },
    { q: 'Where does Cisco advise placing the extended ACL of the diagram?', o: ['g0/0/0, in', 'g0/0/1, in', 'g0/0/0, out', 'line vty 0 4'], four: true, a: 'A', why: 'Extended: as close to the source as possible, inbound on g0/0/0.' },
  ],
  mnemo: 'Standard → Destination, Extended → Source.',
};
