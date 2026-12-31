const fr = require('../fiches/16.js');
const tr = require('./_tr');

module.exports = {
  num: 16,
  domain: '2.0 Network Access',
  objectives: '2.6 · 2.7',
  title: 'Cisco wireless architectures',
  attend: 'Describe Cisco wireless architectures and AP modes, then the physical connections of APs and the WLC: access ports, trunks and LAG.',
  essentiel: [
    'Autonomous: each AP is configured and managed on its own; it maps SSIDs to VLANs itself. Suits very small sites.',
    'Split-MAC (lightweight AP + WLC): the AP handles real time (beacons, radio ACKs, encryption); the WLC handles authentication, association, roaming and RF (RRM). CAPWAP tunnel: UDP 5246 (control, DTLS encrypted) and 5247 (data).',
    'Controller placement: central appliance, controller embedded in a switch or an AP (EWC), or cloud (Meraki: managed over the Internet, client traffic stays local).',
    'AP modes: local (default, serves clients, traffic to the WLC), FlexConnect (local switching, survives WLC loss), monitor (sensor, serves no client), sniffer, rogue detector, SE-Connect (spectrum analysis), bridge (mesh).',
    'Connections: local-mode AP on an access port (AP management VLAN), PoE; FlexConnect or autonomous AP on a trunk (one VLAN per SSID). WLC on an 802.1Q trunk (management + WLAN VLANs).',
    'AireOS WLC LAG: all distribution ports in one logical link; on the switch, EtherChannel in mode <code>on</code>, without LACP or PAgP.',
  ],
  schema: tr(fr.schema, [
    ['aria:Raccordement AP et WLC', 'Connecting APs and the WLC'],
    ['SW2 · accès', 'SW2 · access'], ['CAPWAP : UDP 5246 contrôle,', 'CAPWAP: UDP 5246 control,'], ['UDP 5247 données', 'UDP 5247 data'],
    ['AP local : trafic client', 'Local AP: client traffic'], ['dans le tunnel', 'inside the tunnel'],
    ['FlexConnect : trafic client', 'FlexConnect: client traffic'], ['commuté sur place', 'switched locally'],
  ]),
  caption: 'The local-mode AP needs one VLAN only: the WLC maps each SSID to its VLAN. The FlexConnect AP gets a trunk to switch locally.',
  commandes: [
    ['SW2(config-if)# switchport mode access', 'Port of a local-mode AP'],
    ['SW2(config-if)# switchport access vlan 100', 'AP management VLAN'],
    ['SW2(config-if)# switchport mode trunk', 'Port of a FlexConnect AP'],
    ['SW1(config-if-range)# channel-group 1 mode on', 'LAG to the AireOS WLC'],
    ['SW2# show power inline', 'PoE power to the APs', true],
    ['SW1# show etherchannel summary', 'LAG state', true],
    ['WLC# show ap summary', 'APs joined to the WLC (C9800)', true],
  ],
  pieges: [
    'Local-mode AP: an access port is enough; the WLC maps each SSID to its VLAN.',
    'AireOS WLC LAG: EtherChannel <code>on</code>; LACP and PAgP are not supported.',
    'An AP in monitor mode serves no client: it only listens.',
  ],
  qcm: [
    { q: 'Which AP mode keeps switching local traffic when the WLC becomes unreachable?', o: ['Local', 'Monitor', 'FlexConnect', 'Sniffer'], four: true, a: 'C', why: 'FlexConnect switches locally and survives losing the controller.' },
    { q: 'Which ports does the CAPWAP tunnel use?', o: ['UDP 5246 and 5247', 'UDP 1812 and 1813', 'UDP 161 and 162', 'UDP 67 and 68'], a: 'A', why: '5246 for control, 5247 for data.' },
    { q: 'How is the switch port of a local-mode AP configured?', o: ['Trunk', 'Access', 'Routed port', 'LAG'], four: true, a: 'B', why: 'A local-mode AP uses one VLAN; client traffic is carried inside CAPWAP.' },
  ],
  mnemo: 'CAPWAP: 5246 control, 5247 data, in that order.',
};
