const fr = require('../fiches/10.js');
const tr = require('./_tr');

module.exports = {
  num: 10,
  domain: '2.0 Network Access',
  objectives: '2.2',
  title: '802.1Q trunks and native VLAN',
  attend: 'Configure and verify 802.1Q trunks between switches, the allowed VLAN list and the native VLAN.',
  essentiel: [
    'Trunk: a link that carries several VLANs. 802.1Q inserts a 4-byte tag (TPID <code>0x8100</code>, 3-bit PCP for CoS, 1-bit DEI, 12-bit VID) between the source MAC and the EtherType, then recomputes the FCS.',
    'Native VLAN (VLAN 1 by default): its frames travel untagged. It must match on both ends; otherwise CDP reports a native VLAN mismatch and native traffic changes VLAN.',
    'DTP (Dynamic Trunking Protocol): auto + auto = access; desirable + auto or desirable = trunk; trunk + auto or desirable = trunk. Default on Catalyst 2960: dynamic auto.',
    'Best practice: <code>switchport mode trunk</code> then <code>switchport nonegotiate</code> to turn DTP off.',
    'Allowed VLANs: 1–4094 by default. <code>allowed vlan 10,20</code> replaces the list; <code>allowed vlan add 30</code> extends it.',
    'Security: a dedicated, unused native VLAN (999 here) against double-tagging VLAN hopping. On switches that also support ISL, <code>switchport trunk encapsulation dot1q</code> comes before <code>mode trunk</code>.',
  ],
  schema: tr(fr.schema, [
    ['aria:Trunk et étiquette 802.1Q', 'Trunk and 802.1Q tag'],
    ['trame', 'frame'], ['native : sans étiquette', 'native: untagged'], ['MAC dest.', 'Dest. MAC'],
    ['MAC source', 'Source MAC'], ['Données', 'Data'],
  ]),
  caption: 'VLANs 10 and 20 cross the trunk tagged; only the native VLAN goes untagged. Bottom, position and content of the 802.1Q tag.',
  commandes: [
    ['SW1(config-if)# switchport trunk encapsulation dot1q', 'If the switch also supports ISL'],
    ['SW1(config-if)# switchport mode trunk', 'Static trunk'],
    ['SW1(config-if)# switchport trunk native vlan 999', 'Native VLAN'],
    ['SW1(config-if)# switchport trunk allowed vlan 10,20,999', 'Allowed VLAN list'],
    ['SW1(config-if)# switchport trunk allowed vlan add 30', 'Adds VLAN 30'],
    ['SW1(config-if)# switchport nonegotiate', 'Turns DTP off'],
    ['SW1# show interfaces trunk', 'Trunks, native, active VLANs', true],
    ['SW1# show interfaces g0/1 switchport', 'Administrative and operational mode', true],
  ],
  pieges: [
    '<code>allowed vlan 30</code> without <code>add</code> replaces the list: every other VLAN is cut off.',
    'Two ports in dynamic auto do not form a trunk: they stay in access mode.',
    'Different native VLANs on each side: the link stays up, but native traffic jumps from one VLAN to the other.',
  ],
  qcm: [
    { q: 'SW1 and SW2 are linked by two ports in dynamic auto. Operational mode of the link?', o: ['Trunk', 'Access', 'Err-disabled', 'Down'], four: true, a: 'B', why: 'Neither side asks for a trunk: the link stays in access mode.' },
    { q: 'How large is the 802.1Q tag?', o: ['12 bits', '2 bytes', '8 bytes', '4 bytes'], four: true, a: 'D', why: '4 bytes: TPID (16 bits) + PCP, DEI, VID (16 bits). The VID alone is 12 bits.' },
    { q: 'Which command allows VLAN 30 without removing the VLANs already allowed?', o: ['switchport trunk native vlan 30', 'switchport trunk allowed vlan 30', 'switchport trunk allowed vlan add 30', 'vlan 30'], a: 'C', why: 'add extends the list; without add, the list is replaced.' },
  ],
  mnemo: 'Auto + auto = access: one side must desire or force the trunk.',
};
