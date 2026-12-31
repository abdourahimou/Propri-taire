const fr = require('../fiches/01.js');
const tr = require('./_tr');

module.exports = {
  num: 1,
  domain: '1.0 Network Fundamentals',
  objectives: '1.1',
  title: 'Network components and their roles',
  attend:
    'Explain the role and function of network components: routers, L2 and L3 switches, next-generation firewalls and IPS, access points, controllers, endpoints, servers and PoE.',
  essentiel: [
    'Router: connects separate IP networks and picks the path from the destination IP address (layer 3). Each interface bounds a broadcast domain.',
    'L2 switch: forwards frames by destination MAC address (layer 2); each port is its own collision domain. L3 (multilayer) switch: adds inter-VLAN routing through SVIs, in hardware.',
    'NGFW (next-generation firewall): stateful filtering, application control, built-in IPS, URL filtering. IPS: sits inline and blocks by signature; an IDS analyses a copy and only alerts.',
    'Autonomous AP: configured one by one. Lightweight AP: managed by a WLC (Wireless LAN Controller) over CAPWAP. Catalyst Center: SDN controller, central management through APIs.',
    'Endpoints: PCs, IP phones, printers, IoT, the source and destination of traffic. Servers: DHCP, DNS, web and file services.',
    'PoE (Power over Ethernet): the switch powers APs, phones and cameras over copper. 802.3af: 15.4 W per port; 802.3at (PoE+): 30 W; 802.3bt: 60 W (type 3) or 90 W (type 4).',
  ],
  schema: tr(fr.schema, [
    ['aria:Composants d\'un réseau de campus', 'Campus network components'],
    ['FAI', 'ISP'], ['Routeur', 'Router'], ['Serveurs', 'Servers'], ['accès, PoE', 'access, PoE'],
    ['Tél. IP', 'IP phone'], ['Caméra', 'Camera'], ['terminal', 'endpoint'], ['AP léger ↔ WLC', 'lightweight AP ↔ WLC'],
  ]),
  caption:
    'A typical campus chain. The access switch powers PoE endpoints; the lightweight AP sends control traffic to the WLC through a CAPWAP tunnel.',
  commandes: [
    ['R1# show version', 'Model, IOS version, interfaces', true],
    ['SW1# show cdp neighbors', 'Neighbour type (R, S, I, P)', true],
    ['SW1(config-if)# power inline auto', 'Negotiated PoE (default)'],
    ['SW1(config-if)# power inline never', 'Turns PoE off on the port'],
    ['SW1# show power inline', 'Watts allocated per PoE port', true],
    ['SW1# show mac address-table', 'MAC table of the L2 switch', true],
  ],
  pieges: [
    'An L2 switch splits collision domains, not broadcast domains: that takes a router or VLANs.',
    'IDS and IPS are not the same: the IDS gets a copy of the traffic (SPAN) and blocks nothing; the IPS is inline.',
    'A lightweight AP in local mode depends on the WLC: its traffic goes through CAPWAP. Only FlexConnect switches locally.',
  ],
  qcm: [
    { q: 'Which device inspects traffic inline and blocks an attack matched by signature?', o: ['IDS', 'IPS', 'L2 switch', 'WLC'], four: true, a: 'B', why: 'The IPS is inline and can drop traffic; the IDS only alerts.' },
    { q: 'Which standard supplies up to 30 W per port to power an AP?', o: ['802.3af', '802.1Q', '802.3at', '802.3ad'], four: true, a: 'C', why: '802.3at (PoE+): 30 W. 802.3af: 15.4 W; 802.3ad: link aggregation.' },
    { q: 'Which element bounds a broadcast domain?', o: ['A hub', 'An L2 switch port', 'An access point', 'A router interface'], a: 'D', why: 'A router does not forward broadcasts; each interface is a separate domain.' },
  ],
  mnemo: 'PoE: af 15.4 W · at 30 W · bt 60 or 90 W; the letters go up, so does the power.',
};
