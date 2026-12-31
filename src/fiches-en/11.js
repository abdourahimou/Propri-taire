const fr = require('../fiches/11.js');
const tr = require('./_tr');

module.exports = {
  num: 11,
  domain: '2.0 Network Access',
  objectives: '2.1',
  title: 'Inter-VLAN routing',
  attend: 'Configure and verify inter-VLAN connectivity with router-on-a-stick and with SVIs on an L3 switch.',
  essentiel: [
    'Each VLAN is a subnet: a host reaches another VLAN through its default gateway, which must route.',
    'Router-on-a-stick (ROAS): one router interface as an 802.1Q trunk, split into subinterfaces (<code>g0/0/1.10</code>, <code>.20</code>), each with <code>encapsulation dot1Q</code> and the VLAN gateway address. The switch port facing it is a trunk.',
    'Native VLAN on ROAS: <code>encapsulation dot1Q 99 native</code> on the matching subinterface.',
    'L3 switch: one SVI (<code>interface vlan 10</code>) per VLAN and <code>ip routing</code>. Routing in hardware, without the single-link bottleneck. An SVI is up/up if its VLAN exists and has at least one active port.',
    'Routed port on an L3 switch: <code>no switchport</code> then <code>ip address</code>; the interface becomes a layer 3 interface, outside any VLAN.',
    'ROAS limit: all inter-VLAN traffic crosses the same physical link twice.',
  ],
  schema: tr(fr.schema, [
    ['aria:Router-on-a-stick', 'Router-on-a-stick'],
    ['étiqueté 10', 'tagged 10'], ['étiqueté 20', 'tagged 20'],
  ]),
  caption: 'PC-A (VLAN 10) reaches PC-B (VLAN 20): the frame goes up to R1 tagged 10, R1 routes it, then sends it back tagged 20 on the same link.',
  commandes: [
    ['R1(config)# interface g0/0/1.10', 'VLAN 10 subinterface'],
    ['R1(config-subif)# encapsulation dot1Q 10', 'Binds VLAN 10'],
    ['R1(config-subif)# ip address 192.168.10.1 255.255.255.0', 'VLAN 10 gateway'],
    ['R1(config-if)# no shutdown', 'On the physical interface g0/0/1'],
    ['SW2(config)# ip routing', 'Enables routing (L3 switch)'],
    ['SW2(config)# interface vlan 20', 'VLAN 20 SVI, then ip address'],
    ['R1# show vlans', '802.1Q subinterfaces', true],
    ['SW2# show ip interface brief', 'SVI state', true],
  ],
  pieges: [
    'Without <code>no shutdown</code> on the physical interface, all of its subinterfaces stay down.',
    'The <code>.10</code> number is just a name: only <code>encapsulation dot1Q 10</code> binds the subinterface to VLAN 10.',
    'SVI down/down: the VLAN does not exist or no active port uses it.',
  ],
  qcm: [
    { q: 'Which command binds subinterface g0/0/1.30 to VLAN 30?', o: ['encapsulation dot1Q 30', 'switchport access vlan 30', 'vlan 30', 'ip vlan 30'], a: 'A', why: 'A subinterface is tied to its VLAN by its encapsulation.' },
    { q: 'SVI <code>interface vlan 20</code> is down/down. Likely cause?', o: ['ip routing missing', 'No IP address', 'No active port in VLAN 20', 'Native VLAN mismatch'], a: 'C', why: 'An SVI comes up if the VLAN exists and has an active port; ip routing does not affect its state.' },
    { q: 'How is the switch port facing a ROAS router configured?', o: ['Access', 'Routed port', 'Voice VLAN', 'Trunk'], four: true, a: 'D', why: 'The link carries several tagged VLANs: it is a trunk.' },
  ],
  mnemo: 'The subinterface number is a name; dot1Q is what counts.',
};
