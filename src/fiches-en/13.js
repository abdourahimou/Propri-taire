const fr = require('../fiches/13.js');
const tr = require('./_tr');

module.exports = {
  num: 13,
  domain: '2.0 Network Access',
  objectives: '2.4',
  title: 'EtherChannel with LACP',
  attend: 'Configure and verify a layer 2 or layer 3 EtherChannel negotiated with LACP.',
  essentiel: [
    'EtherChannel: up to 8 active physical links bundled into one logical link (port-channel). STP sees a single port: no link is blocked, and losing a member does not drop the channel.',
    'LACP (IEEE 802.3ad): active (initiates) and passive (responds) modes. At least one side must be active. PAgP (Cisco): desirable and auto. Mode <code>on</code>: channel forced without negotiation, on both sides.',
    'Members must match: speed, duplex, access or trunk mode, access VLAN, allowed VLANs and native VLAN. A mismatched member is suspended.',
    'Load balancing per flow, by hashing MAC or IP addresses (<code>port-channel load-balance</code>). One flow always uses one link.',
    'Configuration on <code>interface port-channel 1</code> (trunk, VLANs) applies to the members: configure the port-channel, not each port.',
    'L3 EtherChannel: <code>no switchport</code> on the members and on the port-channel, IP address on the port-channel.',
  ],
  schema: tr(fr.schema, [
    ['aria:EtherChannel LACP', 'EtherChannel with LACP'],
    ['canal', 'channel'], ['LACP : active / passive', 'LACP: active / passive'],
    ['PAgP : desirable / auto', 'PAgP: desirable / auto'], ['on : aucun protocole', 'on: no protocol'],
  ]),
  caption: 'Four links become Po1. The channel forms only if at least one side initiates (active) or both are forced on.',
  commandes: [
    ['SW1(config)# interface range g0/1 - 4', 'Selects the members'],
    ['SW1(config-if-range)# channel-group 1 mode active', 'LACP, initiates negotiation'],
    ['SW1(config)# interface port-channel 1', 'Logical interface Po1'],
    ['SW1(config-if)# switchport mode trunk', 'Applied to every member'],
    ['SW1(config)# port-channel load-balance src-dst-ip', 'Hash on IP addresses'],
    ['SW1# show etherchannel summary', 'Channels, protocol, flags', true],
    ['SW1# show lacp neighbor', 'LACP partners', true],
    ['SW1# show etherchannel load-balance', 'Hashing method', true],
  ],
  pieges: [
    'passive + passive: no channel. At least one side must be active.',
    '<code>on</code> negotiates nothing: facing active or desirable, the channel does not form.',
    '<code>show etherchannel summary</code> flags: P = bundled member, s = suspended, I = stand-alone; SU = L2 Po in use, RU = L3 Po.',
  ],
  qcm: [
    { q: 'SW1 and SW2 are both set to <code>channel-group 1 mode passive</code>. Result?', o: ['LACP channel', 'No channel', 'PAgP channel', 'Err-disabled'], four: true, a: 'B', why: 'In passive mode, neither side starts LACP negotiation.' },
    { q: 'In <code>show etherchannel summary</code>, what does the P flag on a member mean?', o: ['Port suspended', 'Port stand-alone', 'Negotiated with PAgP', 'Bundled in the port-channel'], a: 'D', why: 'P = bundled in port-channel: active member.' },
    { q: 'Which standard defines LACP?', o: ['802.1D', '802.1w', '802.3ad', '802.1Q'], four: true, a: 'C', why: '802.3ad (now in 802.1AX). 802.1w: RSTP; 802.1Q: trunking.' },
  ],
  mnemo: 'Active talks, passive listens: two listeners never talk.',
};
