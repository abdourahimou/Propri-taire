// Mémo A4 recto-verso : valeurs, ports, timers et commandes à connaître par cœur.
const { band, foot, shell, renderPdf } = require('./doc');

const LABEL = 'CCNA 200-301 — Mémo de la veille';
const c = (s) => `<code class="p">${s}</code>`;

// Bloc = titre + tableau à 2 ou 3 colonnes.
const block = (title, rows, opts = {}) => `
<div class="blk"><h2>${title}</h2>
<table class="mm${opts.stack ? ' st' : ''}"><tbody>${rows.map((r) => opts.stack
  ? `<tr><td><span class="k">${r[0]}</span><br><span class="v">${r[1]}</span></td></tr>`
  : `<tr>${r.map((x, i) => `<td${i === 0 && opts.mono0 ? ' class="m"' : ''}${i === r.length - 1 && opts.right ? ' class="r"' : ''}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>
${opts.note ? `<p class="note">${opts.note}</p>` : ''}</div>`;

const CSS = `
.cols { column-count: 3; column-gap: 5mm; column-fill: balance; height: 252mm; }
.blk { break-inside: avoid; margin-bottom: 3mm; }
.blk h2 { margin-bottom: .8mm; }
table.mm { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
table.mm td { border-bottom: var(--hair) solid var(--rule); padding: .45mm .6mm; font-size: 9pt; line-height: 1.22; vertical-align: top; }
table.mm td.m, table.mm td code { font-family: var(--f-mono); font-size: 8.5pt; background: none; padding: 0; }
table.mm td.r { text-align: right; }
table.mm.st .v { color: var(--ink-2); }
table.mm.st .k code { font-weight: 600; }
.blk .note { font-size: 8pt; margin-top: .6mm; }
.memo-title { font-family: var(--f-title); font-weight: 700; font-size: 20pt; line-height: 1; margin: 2.6mm 0 1.4mm; }
`;

const p1 = `
<div class="memo-title">Mémo de la veille</div>
<div class="cols">
${block('Distances administratives', [
  ['Connectée', '0'], ['Statique', '1'], ['eBGP', '20'], ['EIGRP interne', '90'], ['OSPF', '110'], ['IS-IS', '115'],
  ['RIP', '120'], ['EIGRP externe', '170'], ['iBGP', '200'], ['Inconnue (jamais installée)', '255'],
], { right: true, note: 'Ordre de choix : préfixe le plus long, puis AD, puis métrique.' })}
${block('Masques', [
  ['/16', c('255.255.0.0'), '65 534'], ['/20', c('255.255.240.0'), '4 094'], ['/21', c('255.255.248.0'), '2 046'],
  ['/22', c('255.255.252.0'), '1 022'], ['/23', c('255.255.254.0'), '510'], ['/24', c('255.255.255.0'), '254'],
  ['/25', c('255.255.255.128'), '126'], ['/26', c('255.255.255.192'), '62'], ['/27', c('255.255.255.224'), '30'],
  ['/28', c('255.255.255.240'), '14'], ['/29', c('255.255.255.248'), '6'], ['/30', c('255.255.255.252'), '2'],
  ['/31', c('255.255.255.254'), '2 (P2P)'], ['/32', c('255.255.255.255'), 'hôte'],
], { right: true, note: 'Pas = 256 − octet du masque. Wildcard = 255 − octet du masque.' })}
${block('Plages IPv4', [
  ['Privées (RFC 1918)', c('10/8 · 172.16/12 · 192.168/16')], ['APIPA', c('169.254.0.0/16')], ['Loopback', c('127.0.0.0/8')],
  ['Multicast', c('224.0.0.0/4')], ['Documentation (RFC 5737)', c('192.0.2.0/24') + '<br>' + c('198.51.100.0/24') + '<br>' + c('203.0.113.0/24')],
], { stack: true })}
${block('IPv6', [
  ['GUA', c('2000::/3')], ['ULA', c('FC00::/7')], ['Link-local', c('FE80::/10')], ['Multicast', c('FF00::/8')],
  ['Tous les nœuds', c('FF02::1')], ['Tous les routeurs', c('FF02::2')], ['Solicited-node', c('FF02::1:FF00:0/104')],
  ['Loopback / non spécifiée', c('::1 · ::')], ['Défaut', c('::/0')],
], { note: 'EUI-64 : FFFE au milieu, 7<sup>e</sup> bit inversé.' })}
${block('Ports TCP', [
  ['FTP', '20, 21'], ['SSH / SCP / SFTP', '22'], ['Telnet', '23'], ['SMTP', '25'], ['DNS', '53'], ['HTTP', '80'],
  ['POP3', '110'], ['IMAP', '143'], ['HTTPS', '443'], ['NETCONF', '830'], ['TACACS+', '49'],
], { right: true })}
${block('Ports UDP', [
  ['DNS', '53'], ['DHCP serveur / client', '67 / 68'], ['TFTP', '69'], ['NTP', '123'], ['SNMP / traps', '161 / 162'],
  ['Syslog', '514'], ['RADIUS', '1812 / 1813'], ['IKE / NAT-T', '500 / 4500'], ['CAPWAP', '5246 / 5247'],
], { right: true, note: 'IP 50 = ESP · IP 51 = AH · IP 89 = OSPF.' })}
${block('Spanning Tree', [
  ['Priorité par défaut', '32768 + VLAN'], ['Pas de priorité', '4096'], ['root primary / secondary', '24576 / 28672'],
  ['Hello, max age, forward delay', '2 s, 20 s, 15 s'], ['Coût 10 M / 100 M / 1 G / 10 G', '100 / 19 / 4 / 2'],
  ['États RSTP', 'discarding, learning, forwarding'],
], { stack: true })}
${block('OSPFv2', [
  ['Hello / Dead (broadcast, P2P)', '10 / 40 s'], ['Bande passante de référence', '100 Mbit/s'], ['Priorité d\'interface', '1 (0 = jamais DR)'],
  ['Multicast', '224.0.0.5 / .6'], ['RID', 'manuel > loopback > physique'],
  ['États', 'Down, Init, 2-Way, ExStart, Exchange, Loading, Full'],
], { stack: true })}
</div>`;

const p2 = `
<div class="cols" style="height:263mm">
${block('Valeurs par défaut', [
  ['Table MAC (aging)', '300 s'], ['Cache ARP (routeur Cisco)', '4 h'], ['CDP annonce / holdtime', '60 / 180 s'],
  ['LLDP annonce / holdtime', '30 / 120 s'], ['HSRP hello / hold, priorité', '3 / 10 s, 100'], ['VRRP priorité, préemption', '100, oui'],
  ['HSRP préemption', 'non'], ['exec-timeout', '10 min'], ['NAT dynamique (expiration)', '24 h'],
  ['Port security max, violation', '1, shutdown'], ['DAI (ports untrusted)', '15 ARP/s'], ['errdisable recovery', '300 s'],
  ['ntp master', 'stratum 8'], ['Native VLAN', '1'], ['VLAN normaux / étendus', '1–1005 / 1006–4094'],
], { right: true })}
${block('Codes de la table de routage', [
  ['C', 'connecté'], ['L', 'local (adresse de l\'interface)'], ['S', 'statique'], ['O', 'OSPF intra-area'], ['O IA', 'OSPF inter-area'],
  ['O E1 / E2', 'OSPF externe'], ['D', 'EIGRP'], ['R', 'RIP'], ['B', 'BGP'], ['*', 'candidat par défaut'],
], { mono0: true })}
${block('Syslog', [
  ['0 emergency', '4 warning'], ['1 alert', '5 notification'], ['2 critical', '6 informational'], ['3 error', '7 debugging'],
], { note: 'Un niveau inclut tous les niveaux plus graves (numéro plus petit).' })}
${block('QoS (DSCP)', [
  ['EF', '46 · voix'], ['AF41', '34 · vidéo interactive'], ['CS6', '48 · contrôle réseau'], ['BE / CS0', '0 · best effort'], ['AFxy', 'x = classe, y = rejet'],
], { mono0: true, note: 'Voix : ≤ 150 ms, gigue ≤ 30 ms, perte ≤ 1 %.' })}
${block('Wi-Fi', [
  ['2,4 GHz non chevauchants', '1, 6, 11'], ['WPA / WPA2 / WPA3', 'TKIP / AES-CCMP / SAE'], ['PSK', '8 à 63 caractères'],
  ['QoS WLC', 'Platinum, Gold, Silver, Bronze'], ['Accès au média', 'CSMA/CA, half-duplex'],
])}
${block('REST', [
  ['Create · Read', 'POST · GET'], ['Update · Delete', 'PUT/PATCH · DELETE'], ['200 · 201 · 204', 'OK · Created · No Content'],
  ['400 · 401 · 403 · 404', 'requête · auth · interdit · introuvable'], ['500', 'erreur serveur'],
])}
${block('Commandes show essentielles', [
  [c('show ip interface brief'), 'adresses, état'], [c('show interfaces'), 'erreurs, duplex'], [c('show interfaces status'), 'ports, VLAN, vitesse'],
  [c('show vlan brief'), 'VLAN et ports d\'accès'], [c('show interfaces trunk'), 'trunks, native'], [c('show spanning-tree vlan 10'), 'root, rôles'],
  [c('show etherchannel summary'), 'Po, flags'], [c('show cdp neighbors detail'), 'voisins, IP'], [c('show mac address-table'), 'table MAC'],
  [c('show ip route'), 'table de routage'], [c('show ip ospf neighbor'), 'voisins OSPF'], [c('show ip protocols'), 'RID, réseaux'],
  [c('show ip nat translations'), 'traductions'], [c('show access-lists'), 'ACL, compteurs'], [c('show port-security interface'), 'violations'],
  [c('show ip dhcp snooping binding'), 'liaisons'], [c('show standby brief'), 'HSRP'], [c('show ntp status'), 'synchro'],
  [c('show ipv6 interface brief'), 'IPv6'], [c('show running-config'), 'configuration active'],
], { stack: true })}
</div>`;

const pages = [p1, p2];
const body = pages
  .map((p, i) => `<section class="page">${band('Bonus · Mémo', 'À relire la veille', `M${i + 1}<small>/2</small>`)}${p}${foot(LABEL, i + 1)}</section>`)
  .join('\n');

renderPdf(shell('CCNA 200-301 — Mémo de la veille', body, CSS, 'A4'), 'memo-a4', { size: 'A4', verbose: true }).then((b) => { if (b) process.exitCode = 1; });
