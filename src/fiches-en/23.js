const fr = require('../fiches/23.js');
const tr = require('./_tr');

module.exports = {
  num: 23,
  domain: '3.0 IP Connectivity',
  objectives: '3.4',
  title: 'Single-area OSPFv2 configuration',
  attend: 'Configure and verify single-area OSPFv2: enabling interfaces, router ID, passive interfaces and default route propagation.',
  essentiel: [
    '<code>router ospf 1</code>: the process ID (1 to 65535) is local and may differ between neighbours. The area ID must match; in a single area, use area 0 (backbone). Administrative distance: 110.',
    '<code>network 10.0.12.0 0.0.0.3 area 0</code> enables OSPF on every interface whose address matches. The prefix advertised is the interface one, not the one in the command. Alternative: <code>ip ospf 1 area 0</code> on the interface.',
    'Wildcard mask = 255.255.255.255 – mask: /30 → <code>0.0.0.3</code>, /24 → <code>0.0.0.255</code>. <code>0.0.0.0</code> targets a single interface address.',
    'Router ID (32-bit, unique): manual <code>router-id</code>, otherwise highest active loopback IP, otherwise highest active interface IP. A new RID applies only after <code>clear ip ospf process</code> or a reload.',
    '<code>passive-interface</code>: the interface network is still advertised, but no Hello is sent, so no neighbour forms there. Use it toward user LANs.',
    'Cost = reference bandwidth ÷ interface bandwidth. Default reference: 100 Mbit/s, so FastEthernet, GigabitEthernet and 10 GbE all cost 1. <code>auto-cost reference-bandwidth</code> must match on every router.',
  ],
  schema: tr(fr.schema, [
    ['aria:Topologie OSPFv2 zone unique', 'Single-area OSPFv2 topology'],
    ['FAI', 'ISP'], ['statique', 'static'], ['R2 et R3 reçoivent O*E2 0.0.0.0/0', 'R2 and R3 receive O*E2 0.0.0.0/0'],
  ]),
  caption: 'R1 advertises 10.0.12.0/30 and its passive LAN, and propagates its static default route to the ISP. The ISP link stays outside OSPF.',
  commandes: [
    ['R1(config)# router ospf 1', 'Creates OSPF process 1'],
    ['R1(config-router)# router-id 1.1.1.1', 'Sets the router ID'],
    ['R1(config-router)# network 10.0.12.0 0.0.0.3 area 0', 'OSPF on g0/0/1 (LAN: 0.0.0.255)'],
    ['R1(config-router)# passive-interface g0/0/2', 'No Hellos toward the LAN'],
    ['R1(config-router)# default-information originate', 'Propagates the existing default route'],
    ['R1# show ip ospf neighbor', 'Neighbours, states, DR/BDR', true],
    ['R1# show ip protocols', 'RID, networks, passive interfaces', true],
    ['R1# show ip route ospf', 'O and O*E2 routes', true],
  ],
  pieges: [
    'Different process IDs: adjacency forms. Different area, Hello/Dead or mask (broadcast): it fails.',
    'A <code>router-id</code> typed on a running process applies only after <code>clear ip ospf process</code>.',
    '<code>passive-interface</code> on the R1–R2 link: the /30 is still advertised, but the adjacency drops.',
  ],
  qcm: [
    { q: 'No loopback or <code>router-id</code>; active: 10.0.12.1, 192.168.1.1, 172.16.5.1. RID?', o: ['10.0.12.1', '172.16.5.1', '192.168.1.1', '0.0.0.0'], four: true, a: 'C', why: 'No manual RID or loopback: highest active interface IP.' },
    { q: 'LAN 192.168.1.0/24 must stay advertised, with no Hellos to the PCs. What to configure?', o: ['passive-interface g0/0/2', 'ip ospf cost 65535', 'shutdown on g0/0/2', 'Remove the LAN network'], a: 'A', why: 'A passive interface is still advertised but sends no Hellos.' },
    { q: 'R1 (process 1), R2 (process 10), Ethernet /30, area 0, default timers. State?', o: ['FULL', '2WAY', 'EXSTART', 'No neighbour'], four: true, a: 'A', why: 'Process ID is local; between DR and BDR the adjacency reaches FULL.' },
  ],
  mnemo: 'RID: manual, then loopback, then physical; at each step, the highest IP.',
};
