const fr = require('../fiches/07.js');
const tr = require('./_tr');

module.exports = {
  num: 7,
  domain: '1.0 Network Fundamentals',
  objectives: '1.11',
  title: 'Wireless principles',
  attend: 'Describe wireless principles: non-overlapping channels, SSID, radio frequency and encryption.',
  essentiel: [
    'Bands: 2.4 GHz (better range, more interference, 3 usable channels) and 5 GHz (more channels, shorter range); Wi-Fi 6E adds 6 GHz. Standards: 802.11b/g (2.4), a (5), n (Wi-Fi 4), ac (Wi-Fi 5, 5 GHz), ax (Wi-Fi 6 / 6E).',
    '2.4 GHz: centres 5 MHz apart for channels about 22 MHz wide; only 1, 6 and 11 do not overlap. 5 GHz: non-overlapping 20 MHz channels, bonded into 40, 80 or 160 MHz.',
    'Wi-Fi is shared and half duplex: access by CSMA/CA (collision avoidance), one transmitter per channel at a time.',
    'SSID: network name (up to 32 characters), advertised in beacons. BSS: one AP and its clients, identified by the BSSID (MAC of the AP radio). ESS: several BSSs under one SSID, with roaming. IBSS: ad hoc, no AP.',
    'RF behaviour: absorption (walls, water), reflection (metal), refraction, diffraction, scattering. Received level (RSSI) in dBm; −67 dBm is a common target for voice. SNR = signal − noise.',
    'Encryption: WEP (RC4, broken, do not use), WPA (TKIP), WPA2 (AES-CCMP), WPA3 (SAE and AES). Details on sheet 36.',
  ],
  schema: tr(fr.schema, [
    ['aria:Canaux Wi-Fi 2,4 GHz', '2.4 GHz Wi-Fi channels'],
    ['canal', 'channel'], ['Canaux non chevauchants : 1, 6 et 11', 'Non-overlapping channels: 1, 6 and 11'],
    ['Canal n : centre = 2407 + 5n MHz ; largeur ≈ 22 MHz. En 5 GHz, les canaux de 20 MHz (36, 40, 44…) ne se chevauchent pas.', 'Channel n: centre = 2407 + 5n MHz; width ≈ 22 MHz. At 5 GHz, 20 MHz channels (36, 40, 44…) do not overlap.'],
  ]),
  caption: 'A 2.4 GHz channel spills onto its four neighbours on each side. Channels 1, 6 and 11 are 25 MHz apart, so they do not overlap.',
  commandes: [
    ['WLC# show ap summary', 'APs joined to the controller (C9800)', true],
    ['WLC# show wireless client summary', 'Associated clients (C9800)', true],
    ['C:\\> netsh wlan show interfaces', 'SSID, BSSID, channel, signal', true],
    ['C:\\> netsh wlan show networks mode=bssid', 'Visible SSIDs and channels', true],
    ['$ iw dev wlan0 link', 'SSID, frequency, signal in dBm', true],
  ],
  pieges: [
    'Two neighbouring APs on channels 1 and 3 interfere: only 1, 6 and 11 are clear at 2.4 GHz.',
    'The BSSID is the MAC address of the AP radio; the SSID is the network name.',
    'Wi-Fi is half duplex and uses CSMA/CA, not CSMA/CD.',
  ],
  qcm: [
    { q: 'Three APs cover one floor at 2.4 GHz. Which channel plan?', o: ['1, 2, 3', '1, 6, 11', '2, 4, 6', '3, 6, 9'], four: true, a: 'B', why: '1, 6 and 11 are the only 2.4 GHz channels with no overlap.' },
    { q: 'Which identifier is the MAC address of an AP radio?', o: ['SSID', 'ESS', 'BSSID', 'VLAN ID'], four: true, a: 'C', why: 'The BSSID identifies a BSS by the AP radio MAC.' },
    { q: 'Which media access method does Wi-Fi use?', o: ['CSMA/CD', 'Token passing', 'TDMA', 'CSMA/CA'], four: true, a: 'D', why: 'A radio cannot detect collisions, so it avoids them (CSMA/CA).' },
  ],
  mnemo: '1, 6, 11: five channels apart, 25 MHz, more than the 22 MHz of a channel.',
};
