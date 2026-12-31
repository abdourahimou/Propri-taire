const fr = require('../fiches/24.js');
const tr = require('./_tr');

module.exports = {
  num: 24,
  domain: '3.0 IP Connectivity',
  objectives: '3.4',
  title: 'OSPF DR, BDR and network types',
  attend: 'Configure and verify DR/BDR election and the OSPF broadcast and point-to-point network types.',
  essentiel: [
    'Broadcast network (Ethernet, default type): a DR (Designated Router) and a BDR are elected to limit the number of adjacencies. DROthers reach Full only with the DR and BDR.',
    'DROthers send their updates to the DR and BDR on <code>224.0.0.6</code>; the DR floods them to all on <code>224.0.0.5</code>.',
    'Election: highest interface priority (1 by default, 0 to 255), then highest RID. Priority 0: never DR or BDR.',
    'Non-preemptive election: a higher-priority router that arrives later does not take over. If the DR fails, the BDR becomes DR and a new BDR is elected.',
    'Point-to-point (serial link, or Ethernet with <code>ip ospf network point-to-point</code>): no election, straight to Full. Recommended between two routers on Ethernet.',
    'The DR is elected per segment: a router can be DR on one interface and DROther on another.',
  ],
  schema: tr(fr.schema, [
    ['aria:Élection DR et BDR', 'DR and BDR election'],
    ['Full avec DR et BDR seulement ;', 'Full with DR and BDR only;'], ['2-Way entre DROther.', '2-Way between DROthers.'],
  ]),
  caption: 'R2 (priority 100) is DR, R3 (50) BDR. R4, at priority 0, cannot be elected. R1 forms full adjacencies only with R2 and R3.',
  commandes: [
    ['R2(config-if)# ip ospf priority 100', 'Favours election as DR'],
    ['R4(config-if)# ip ospf priority 0', 'Excludes from the election'],
    ['R1(config-if)# ip ospf network point-to-point', 'No election on the link'],
    ['R1# clear ip ospf process', 'Restarts the election'],
    ['R1# show ip ospf neighbor', 'FULL/DR, FULL/BDR, 2WAY/DROTHER', true],
    ['R1# show ip ospf interface g0/0/0', 'Network type, priority, DR, BDR', true],
    ['R1# show ip ospf interface brief', 'State per interface (DR, P2P…)', true],
  ],
  pieges: [
    'Raising the priority is not enough: the election is not preemptive.',
    'Priority 0 does not prevent adjacencies: the router stays DROther, Full with DR and BDR.',
    'On point-to-point links, <code>show ip ospf neighbor</code> shows <code>FULL/  -</code>: no DR, no BDR.',
  ],
  qcm: [
    { q: 'Default priorities, simultaneous start. RIDs: R1 1.1.1.1, R2 2.2.2.2, R3 3.3.3.3. Which becomes DR?', o: ['R1', 'R2', 'R3', 'None'], four: true, a: 'C', why: 'Equal priorities: the highest RID wins.' },
    { q: 'Which setting stops a router from becoming DR or BDR?', o: ['ip ospf priority 0', 'ip ospf priority 255', 'ip ospf priority 1', 'ip ospf cost 0'], a: 'A', why: 'Priority 0: excluded from the election.' },
    { q: 'R1 is a DROther. Which state does it show for another DROther?', o: ['FULL/DROTHER', 'INIT/DROTHER', 'EXSTART/DROTHER', '2WAY/DROTHER'], a: 'D', why: 'Two DROthers stop at 2-Way; only DR and BDR reach Full.' },
  ],
  mnemo: 'Priority first, RID next; 0 never wins; no pre-emption.',
};
