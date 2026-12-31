const fr = require('../fiches/38.js');
const tr = require('./_tr');

module.exports = {
  num: 38,
  domain: '6.0 Automation & Programmability',
  objectives: '6.3',
  title: 'SDN: planes and APIs',
  attend: 'Describe controller-based, software-defined architecture: separation of control and data planes, overlay, underlay and fabric, northbound and southbound APIs.',
  essentiel: [
    'Data plane: forwards packets (switching, ACLs, NAT), in hardware. Control plane: builds the tables (OSPF, STP, ARP). Management plane: administrative access (SSH, SNMP, APIs).',
    'SDN: the control plane is centralised, fully or partly, in a controller with a global view; devices apply its decisions.',
    'Northbound API: between applications and the controller, usually REST over HTTPS with JSON. Southbound API: between the controller and devices (NETCONF, RESTCONF, OpenFlow, OpFlex, SSH, SNMP).',
    'Underlay: the physical network and IP routing that connect the nodes. Overlay: a logical network built on top with tunnels (VXLAN, GRE, IPsec). Fabric: underlay and overlay managed as a whole.',
    'Cisco SD-Access: routed underlay (IS-IS), VXLAN overlay for data, LISP for control, group-based policy (SGT), driven by Catalyst Center.',
    'Cisco SD-WAN: an overlay of IPsec tunnels over several transports (Internet, MPLS, 4G/5G), driven by SD-WAN Manager, Controller and Validator.',
  ],
  schema: tr(fr.schema, [
    ['aria:Architecture SDN', 'SDN architecture'],
    ['northbound : REST (HTTPS, JSON)', 'northbound: REST (HTTPS, JSON)'], ['Contrôleur', 'Controller'],
    ['plan de contrôle centralisé', 'centralised control plane'], ['southbound : NETCONF, RESTCONF,', 'southbound: NETCONF, RESTCONF,'],
    ['équipements : plan de données', 'devices: data plane'], ['liens physiques + routage IP', 'physical links + IP routing'],
    ['(IS-IS en SD-Access)', '(IS-IS in SD-Access)'],
  ]),
  caption: 'Left, the controller sits between applications (north) and devices (south). Right, an overlay tunnel links two nodes across the underlay.',
  commandes: [
    ['R1# show ip ospf neighbor', 'Control plane: neighbours', true],
    ['R1# show ip cef', 'Data plane: FIB', true],
    ['R1# show adjacency', 'Data plane: L2 rewrite', true],
    ['R1(config)# netconf-yang', 'Southbound: NETCONF'],
    ['R1(config)# restconf', 'Southbound: RESTCONF'],
    ['R1# show interfaces tunnel 0', 'Overlay interface (GRE)', true],
  ],
  pieges: [
    'Northbound: toward applications. Southbound: toward devices.',
    'The underlay is not just cabling: it includes the IP routing between nodes.',
    'SSH, SNMP and APIs belong to the management plane, not the control plane.',
  ],
  qcm: [
    { q: 'Which API connects an automation script to the controller?', o: ['Southbound', 'Northbound', 'OpenFlow', 'Eastbound'], four: true, a: 'B', why: 'Applications and scripts consume the controller northbound API.' },
    { q: 'Which plane builds the routing table?', o: ['Management', 'Data', 'Control', 'Overlay'], four: true, a: 'C', why: 'The control plane computes routes; the data plane uses them.' },
    { q: 'Which protocol encapsulates overlay traffic in SD-Access?', o: ['LISP', 'IS-IS', 'OSPF', 'VXLAN'], four: true, a: 'D', why: 'VXLAN carries data; LISP is the control plane; IS-IS the underlay.' },
  ],
  mnemo: 'North talks to applications, south to devices.',
};
