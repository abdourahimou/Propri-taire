const fr = require('../fiches/36.js');
const tr = require('./_tr');

module.exports = {
  num: 36,
  domain: '5.0 Security Fundamentals',
  objectives: '5.9 · 5.10 · 2.9',
  title: 'Wi-Fi: WPA2, WPA3, WLC GUI',
  attend: 'Describe WPA, WPA2 and WPA3, then interpret and configure a WPA2-PSK WLAN in a WLC GUI.',
  essentiel: [
    'WEP: RC4, static key, broken. WPA: TKIP, a stopgap. WPA2 (802.11i): AES-CCMP. WPA3: SAE in Personal mode (resists offline dictionary attacks), mandatory PMF (protected management frames), 192-bit Enterprise mode.',
    'Personal (PSK): one key shared by all, 8 to 63 ASCII characters. Enterprise: 802.1X / EAP with a RADIUS server, credentials per user.',
    'Creating it (AireOS GUI): WLANs, Create New, then Profile Name, SSID and ID. General tab: Status Enabled, Interface (VLAN where clients exit), SSID broadcast.',
    'Security tab, Layer 2: WPA+WPA2, WPA2 Policy, AES encryption, Auth Key Management set to PSK, ASCII format, key entry.',
    'QoS tab: Platinum (voice), Gold (video), Silver (best effort, default), Bronze (background). Advanced tab: FlexConnect Local Switching, AAA Override, session timeouts, client exclusion.',
    'Catalyst 9800: same logic split into profiles; WLAN Profile (SSID, security), Policy Profile (VLAN, QoS), joined by a Policy Tag applied to the APs.',
  ],
  schema: tr(fr.schema, [
    ['aria:WLAN WPA2-PSK dans la GUI', 'WPA2-PSK WLAN in the GUI'],
    ['WLANs > Edit  « CORP »', 'WLANs > Edit  "CORP"'],
    ['Clé (8 à 63 car.)', 'Key (8 to 63 chars)'], ['General :', 'General:'], ['de sortie', 'for clients'],
    ['QoS :', 'QoS:'], ['Platinum = voix', 'Platinum = voice'], ['Silver = défaut', 'Silver = default'],
  ]),
  caption: 'WPA2-PSK WLAN settings: security under Security > Layer 2, client VLAN under General, priority under QoS.',
  commandes: [
    ['WLC(config)# wlan CORP 1 CORP', 'WLAN: profile, ID, SSID (C9800)'],
    ['WLC(config-wlan)# no security wpa akm dot1x', 'Removes 802.1X'],
    ['WLC(config-wlan)# security wpa akm psk', 'PSK authentication'],
    ['WLC(config-wlan)# security wpa psk set-key ascii 0 WPA2-Lab-Key', 'Shared key'],
    ['WLC(config-wlan)# no shutdown', 'Enables the WLAN'],
    ['WLC# show wlan summary', 'WLANs, SSIDs, state', true],
    ['WLC# show wireless client summary', 'Associated clients', true],
  ],
  pieges: [
    'TKIP instead of AES: obsolete encryption, and 802.11n then caps the rate at 54 Mbit/s.',
    'A PSK shorter than 8 characters is rejected.',
    'The client VLAN is chosen on the General tab (Interface), not under Security.',
  ],
  qcm: [
    { q: 'Which encryption does WPA2 require?', o: ['TKIP', 'RC4', 'AES-CCMP', 'DES'], four: true, a: 'C', why: 'WPA2 = 802.11i with AES-CCMP; TKIP belongs to WPA.' },
    { q: 'What does WPA3-Personal use instead of the WPA2 PSK exchange?', o: ['SAE', 'EAP-TLS', 'TKIP', 'LEAP'], four: true, a: 'A', why: 'SAE resists offline dictionary attacks.' },
    { q: 'Which WLC QoS profile suits a voice WLAN?', o: ['Silver', 'Bronze', 'Gold', 'Platinum'], four: true, a: 'D', why: 'Platinum: voice; Gold: video; Silver: default; Bronze: background.' },
  ],
  mnemo: 'Platinum voice, Gold video, Silver default, Bronze background.',
};
