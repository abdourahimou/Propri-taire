const fr = require('../fiches/02.js');
const tr = require('./_tr');

module.exports = {
  num: 2,
  domain: '1.0 Network Fundamentals',
  objectives: '1.2 · 1.12',
  title: 'Topologies, cloud and virtualization',
  attend:
    'Describe two-tier, three-tier, spine-leaf, WAN, SOHO, on-premises and cloud architectures, and explain server virtualization, containers and VRFs.',
  essentiel: [
    'Three-tier: access (endpoints, PoE, port security), distribution (inter-VLAN routing, policy, aggregation), core (fast transport between blocks, no filtering). Two-tier (collapsed core): core and distribution merged.',
    'Spine-leaf: every leaf connects to every spine, never leaf to leaf or spine to spine. Between two servers: leaf, spine, leaf. Predictable east-west latency; adding a spine adds capacity.',
    'WAN: links remote sites (MPLS, Metro Ethernet, Internet + VPN) point to point, hub-and-spoke or full mesh. SOHO (small office/home office): one box is router, switch, AP and firewall.',
    'On-premises: infrastructure owned and run on site. Cloud: IaaS, PaaS, SaaS services; public, private, hybrid or community deployment.',
    'Type 1 hypervisor (bare metal: ESXi, Hyper-V) or type 2 (hosted: VirtualBox): runs VMs, each with its own OS; a vSwitch connects the vNICs to the network. Container (Docker): shares the host kernel, lighter than a VM.',
    'VRF (Virtual Routing and Forwarding): several isolated routing tables on one router. The same prefix can live in two VRFs without conflict.',
  ],
  schema: tr(fr.schema, [
    ['aria:Architectures 3-tier et spine-leaf', 'Three-tier and spine-leaf architectures'],
    ['3-TIER (CAMPUS)', 'THREE-TIER (CAMPUS)'], ['Cœur', 'Core'], ['Accès', 'Access'],
    ['SPINE-LEAF (CENTRE DE DONNÉES)', 'SPINE-LEAF (DATA CENTER)'], ['leafs', 'leaves'],
  ]),
  caption: 'Left, the hierarchical campus; right, spine-leaf, where every server is the same distance from every other.',
  commandes: [
    ['R1(config)# vrf definition CLIENT-A', 'Creates VRF CLIENT-A'],
    ['R1(config-vrf)# address-family ipv4', 'Enables IPv4 in the VRF'],
    ['R1(config-if)# vrf forwarding CLIENT-A', 'Binds the interface to the VRF'],
    ['R1(config-if)# ip address 10.0.0.1 255.255.255.0', 'Address (enter it again)'],
    ['R1# show vrf', 'VRFs and their interfaces', true],
    ['R1# show ip route vrf CLIENT-A', 'Routing table of the VRF', true],
    ['R1# ping vrf CLIENT-A 10.0.0.2', 'Test inside the VRF', true],
  ],
  pieges: [
    '<code>vrf forwarding</code> removes the IP address already on the interface: enter it again.',
    'Spine-leaf has no leaf–leaf or spine–spine link. A diagram that shows one is not spine-leaf.',
    'A container is not a VM: it carries no full operating system.',
  ],
  qcm: [
    { q: 'Which path does traffic take between two servers on different leaves?', o: ['Leaf, leaf', 'Leaf, spine, leaf', 'Leaf, spine, spine, leaf', 'Leaf, core, leaf'], a: 'B', why: 'Every leaf connects to every spine: one spine separates two leaves.' },
    { q: 'Which cloud model provides VMs whose OS the customer manages?', o: ['SaaS', 'PaaS', 'IaaS', 'Hybrid cloud'], four: true, a: 'C', why: 'IaaS: the provider runs the hardware, the customer runs the OS and apps.' },
    { q: 'Two customers use 10.0.0.0/24 on the same router. Which technology avoids the conflict?', o: ['Static NAT', 'HSRP', 'VLAN', 'VRF'], four: true, a: 'D', why: 'Each VRF has its own routing table.' },
  ],
  mnemo: 'Three-tier: Access, Distribution, Core, from the endpoint to the centre.',
};
