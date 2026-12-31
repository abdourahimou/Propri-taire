const fr = require('../fiches/22.js');
const tr = require('./_tr');

module.exports = {
  num: 22,
  domain: '3.0 IP Connectivity',
  objectives: '3.4',
  title: 'OSPFv2 neighbours and states',
  attend: 'Describe how OSPFv2 adjacencies form: Hello packets, adjacency requirements and neighbour states.',
  essentiel: [
    'OSPF: link-state protocol. All routers in an area share an identical LSDB and compute their best paths with the SPF (Dijkstra) algorithm. IP protocol 89; Hellos to <code>224.0.0.5</code>, DR and BDR also listen on <code>224.0.0.6</code>.',
    'Five packet types: Hello (1), DBD (2), LSR (3), LSU (4), LSAck (5).',
    'Adjacency requirements: same subnet and mask, same area ID, same Hello and Dead timers, same authentication, same MTU, distinct router IDs.',
    'Timers: Hello 10 s, Dead 40 s (4 × Hello) on broadcast and point-to-point networks.',
    'States: Down, Init (Hello received), 2-Way (own RID seen in the neighbour Hello; DR/BDR election), ExStart (master/slave), Exchange (DBD), Loading (LSR, LSU), Full (LSDBs synchronised).',
    'On a broadcast segment, two DROthers stay in 2-Way with each other: a stable, normal state.',
  ],
  schema: tr(fr.schema, [
    ['aria:États OSPF', 'OSPF states'],
    ['Hello (aucun voisin connu)', 'Hello (no neighbour known)'], ['Hello listant le RID de R1', 'Hello listing R1\'s RID'],
    ['DBD vides : maître / esclave', 'Empty DBDs: master / slave'], ['DBD : résumé de la LSDB', 'DBD: LSDB summary'],
    ['LSR : LSA manquants', 'LSR: missing LSAs'], ['LSU, puis LSAck', 'LSU, then LSAck'], ['LSDB identiques', 'LSDBs identical'],
    ['toutes', 'every'], ['les 10 s', '10 s'],
  ]),
  caption: 'Each step moves the neighbour state forward. An MTU mismatch stalls the exchange in ExStart or Exchange.',
  commandes: [
    ['R1# show ip ospf neighbor', 'State, Dead time, DR/BDR role', true],
    ['R1# show ip ospf interface g0/0/1', 'Area, timers, network type', true],
    ['R1# show ip ospf database', 'LSDB content', true],
    ['R1(config-if)# ip ospf hello-interval 5', 'Hello at 5 s (Dead follows at 20 s)'],
    ['R1(config-if)# ip ospf dead-interval 20', 'Explicit Dead interval'],
    ['R1# debug ip ospf adj', 'Follows state transitions', true],
  ],
  pieges: [
    'Neighbour stuck in ExStart or Exchange: MTU differs on the two ends.',
    '2-Way between two DROthers is normal, not a failure.',
    'Hello changed on one side only: Dead follows (× 4), timers no longer match, the adjacency drops.',
  ],
  qcm: [
    { q: 'Two routers stay stuck in EXSTART. Most likely cause?', o: ['Different process IDs', 'Different area IDs', 'MTU mismatch', 'Priority 0'], a: 'C', why: 'DBDs larger than the neighbour MTU are ignored: the exchange cannot progress.' },
    { q: 'Default Dead interval on an Ethernet interface?', o: ['40 s', '10 s', '30 s', '120 s'], four: true, a: 'A', why: 'Dead = 4 × Hello, so 40 s for a 10 s Hello.' },
    { q: 'In which state does a router see its own RID in the neighbour Hello?', o: ['Init', '2-Way', 'ExStart', 'Full'], four: true, a: 'B', why: '2-Way: two-way communication is confirmed.' },
  ],
  mnemo: 'Hello 10, Dead 40: Dead is four Hellos.',
};
