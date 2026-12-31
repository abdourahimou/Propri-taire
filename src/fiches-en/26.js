const fr = require('../fiches/26.js');
const tr = require('./_tr');

module.exports = {
  num: 26,
  domain: '3.0 IP Connectivity',
  objectives: '3.5',
  title: 'FHRP: HSRP, VRRP, GLBP',
  attend: 'Describe the purpose, functions and concepts of first hop redundancy protocols: HSRP, VRRP and GLBP.',
  essentiel: [
    'A host knows only one default gateway: if that router fails, it loses everything outside its subnet. An FHRP (First Hop Redundancy Protocol) presents a virtual gateway, IP and MAC, shared by several routers.',
    'HSRP (Cisco): one active router, one standby. Priority 100 by default, highest wins, then highest IP. Pre-emption off by default. Hello 3 s, hold 10 s. Multicast <code>224.0.0.2</code> (v1), <code>224.0.0.102</code> (v2).',
    'VRRP (IETF standard): one master, backups; priority 100, pre-emption on by default. The virtual IP can be a router real address (owner, priority 255). Multicast <code>224.0.0.18</code>.',
    'GLBP (Cisco): the AVG answers ARP requests with different virtual MACs; up to 4 AVFs forward. Load sharing within a single group.',
    'HSRP and VRRP: load sharing with several groups (for example one per VLAN), each with a different active router.',
    'Object tracking: priority drops when the uplink fails; with pre-emption, the other router takes over.',
  ],
  schema: tr(fr.schema, [
    ['aria:FHRP', 'FHRP'],
    ['R1 · actif', 'R1 · active'], ['IP virtuelle', 'Virtual IP'], ['passerelle : .1', 'gateway: .1'],
    ['Norme', 'Standard'], ['Rôles', 'Roles'], ['actif / standby', 'active / standby'], ['Préemption', 'Pre-emption'],
    ['non par défaut', 'off by default'], ['oui par défaut', 'on by default'], ['MAC virtuelle', 'Virtual MAC'],
  ]),
  caption: 'The PCs use .1, the address R1 holds while it is active. If it fails, R2 takes over the same virtual IP and MAC.',
  commandes: [
    ['R1(config-if)# standby version 2', 'Switches to HSRPv2'],
    ['R1(config-if)# standby 10 ip 192.168.10.1', 'Virtual IP of group 10'],
    ['R1(config-if)# standby 10 priority 110', 'Priority (100 by default)'],
    ['R1(config-if)# standby 10 preempt', 'Takes back the active role'],
    ['R1# show standby brief', 'Role, priority, virtual IP', true],
    ['R1# show standby', 'Virtual MAC, timers', true],
    ['R1# show vrrp brief', 'VRRP group state', true],
  ],
  pieges: [
    'HSRP without <code>preempt</code>: the higher-priority router, back after a failure, stays standby.',
    'Hosts point to the virtual IP, never to a router real address.',
    'VRRP pre-empts by default, HSRP does not.',
  ],
  qcm: [
    { q: 'Which FHRP is an IETF standard?', o: ['HSRP', 'GLBP', 'VRRP', 'PAgP'], four: true, a: 'C', why: 'VRRP (RFC 5798). HSRP and GLBP are Cisco proprietary; PAgP is for EtherChannel.' },
    { q: 'What is the HSRPv1 virtual MAC of group 10?', o: ['0000.0C07.AC10', '0000.0C07.AC0A', '0000.5E00.010A', '0007.B400.0A01'], a: 'B', why: 'The last byte is the group in hexadecimal: 10 = 0x0A.' },
    { q: 'Which protocol shares load within one group by handing out several virtual MACs?', o: ['HSRP', 'VRRP', 'LACP', 'GLBP'], four: true, a: 'D', why: 'The GLBP AVG hands the AVF MACs out to hosts.' },
  ],
  mnemo: 'HSRP does not insist (no pre-emption), VRRP takes its place back.',
};
