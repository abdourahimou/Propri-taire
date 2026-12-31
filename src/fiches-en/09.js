const fr = require('../fiches/09.js');
const tr = require('./_tr');

module.exports = {
  num: 9,
  domain: '2.0 Network Access',
  objectives: '2.1',
  title: 'VLANs: data and voice ports',
  attend: 'Configure and verify normal-range VLANs spanning several switches, data and voice access ports, and the default VLAN.',
  essentiel: [
    'VLAN: a logical broadcast domain, in practice one IP subnet. Normal range 1–1005 (1002–1005 reserved), extended range 1006–4094. VLAN 1: default VLAN of every port; cannot be deleted or renamed.',
    'Access port: one data VLAN, frames sent untagged. <code>switchport access vlan 30</code> creates VLAN 30 if it does not exist yet.',
    'Voice VLAN: <code>switchport voice vlan 20</code>. The IP phone tags its voice with 802.1Q (VLAN 20, CoS 5); the PC behind it stays in the data VLAN, untagged. CDP or LLDP-MED tells the phone its voice VLAN.',
    'Traffic between VLANs: only through a router or an L3 switch (sheet 11).',
    'Several switches: the VLAN must exist on each one (created locally or by VTP) and cross inter-switch links over trunks (sheet 10).',
    'Normal-range VLANs are stored in <code>vlan.dat</code> in flash, outside the running-config (VTP server or client mode).',
  ],
  schema: tr(fr.schema, [
    ['aria:Port d\'accès données et voix', 'Access port with data and voice'],
    ['Tél. IP', 'IP phone'], ['données', 'data'], ['voix, étiquetée 802.1Q', 'voice, 802.1Q tagged'],
    ['données, non étiquetée', 'data, untagged'], ['non étiquetée', 'untagged'], ['Imprimante', 'Printer'],
  ]),
  caption: 'One cable carries two VLANs: the tagged voice of the phone and the untagged data of the PC. The port stays in access mode.',
  commandes: [
    ['SW1(config)# vlan 10', 'Creates VLAN 10'],
    ['SW1(config-vlan)# name DATA', 'Names the VLAN'],
    ['SW1(config-if)# switchport mode access', 'Static access port'],
    ['SW1(config-if)# switchport access vlan 10', 'Data VLAN'],
    ['SW1(config-if)# switchport voice vlan 20', 'Voice VLAN'],
    ['SW1# show vlan brief', 'VLANs and access ports', true],
    ['SW1# show interfaces g0/1 switchport', 'Mode, access and voice VLAN', true],
  ],
  pieges: [
    '<code>no vlan 10</code> makes its ports inactive; they do not return to VLAN 1.',
    '<code>show vlan brief</code> does not list trunks: a port missing from the list is often a trunk.',
    'A voice VLAN does not make the port a trunk: it stays an access port with one data VLAN and one voice VLAN.',
  ],
  qcm: [
    { q: 'Which command puts the IP phone traffic in VLAN 20?', o: ['switchport trunk native vlan 20', 'vlan 20 voice', 'switchport voice vlan 20', 'switchport access vlan 20'], a: 'C', why: 'voice vlan sets the tagged VLAN the phone uses.' },
    { q: 'What is the normal VLAN range?', o: ['1–1005', '1–4094', '1006–4094', '2–1001'], four: true, a: 'A', why: '1–1005: normal range; 1006–4094: extended range.' },
    { q: 'After <code>no vlan 30</code>, what happens to the access ports of VLAN 30?', o: ['They move to VLAN 1', 'They become inactive', 'They are shut down', 'They become trunks'], a: 'B', why: 'The ports stay assigned to the missing VLAN 30 and stop forwarding.' },
  ],
  mnemo: 'Data untagged, voice tagged.',
};
