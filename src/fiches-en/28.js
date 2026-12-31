const fr = require('../fiches/28.js');
const tr = require('./_tr');

module.exports = {
  num: 28,
  domain: '4.0 IP Services',
  objectives: '4.2 · 4.3 · 4.6',
  title: 'IP services: DHCP, DNS, NTP',
  attend: 'Explain the role of DHCP and DNS, configure and verify a DHCP client and relay, and configure NTP in client and server mode.',
  essentiel: [
    'DHCP provides address, mask, gateway, DNS and lease time. DORA exchange: Discover (broadcast), Offer, Request, Ack. Server UDP 67, client UDP 68.',
    'Relay: a router does not forward broadcasts. <code>ip helper-address</code>, on the client-facing interface, sends the Discover as unicast to the server and writes giaddr (that interface address), which selects the pool.',
    'Router as DHCP client: <code>ip address dhcp</code> on the ISP-facing interface.',
    'DNS: resolves names to addresses. Records A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), PTR (reverse lookup). UDP 53, TCP 53 for large responses and zone transfers.',
    'NTP (UDP 123): synchronises clocks, essential for log timestamps and certificates. Stratum: distance from the reference clock; stratum 1 = directly attached; the lower, the more trusted.',
    'Client: <code>ntp server</code>. A synchronised router serves its own clients in turn. <code>ntp master</code> makes the local clock a source (stratum 8 by default); for labs.',
  ],
  schema: tr(fr.schema, [
    ['aria:DHCP DORA avec relais', 'DHCP DORA through a relay'],
    ['R1 · relais', 'R1 · relay'], ['Serveur DHCP', 'DHCP server'],
    ['UDP 67 (serveur) et 68 (client). Le giaddr indique au serveur dans quel pool puiser.', 'UDP 67 (server) and 68 (client). The giaddr tells the server which pool to use.'],
  ]),
  caption: 'The client broadcasts; R1 relays as unicast to 10.0.50.10. Replies go back through the relay before reaching the client.',
  commandes: [
    ['R1(config-if)# ip helper-address 10.0.50.10', 'Relay to the DHCP server'],
    ['R2(config-if)# ip address dhcp', 'DHCP client interface'],
    ['R1(config)# ip name-server 192.0.2.53', 'DNS server of the router'],
    ['R1(config)# ntp server 192.0.2.123', 'NTP client'],
    ['R1(config)# ntp master 3', 'Local NTP source, stratum 3'],
    ['R1# show ip interface g0/0/1', '"Helper address is" line', true],
    ['R2# show dhcp lease', 'Lease obtained by the interface', true],
    ['R1# show ntp status', 'Synchronised or not, stratum', true],
    ['R1# show ntp associations', 'NTP servers reached', true],
  ],
  pieges: [
    '<code>ip helper-address</code> goes on the interface that receives the client broadcasts, not on the one facing the server.',
    'Higher stratum = less trusted source; stratum 16 = unsynchronised.',
    'DHCP: UDP 67 on the server, 68 on the client. DNS: UDP and TCP 53.',
  ],
  qcm: [
    { q: 'In which order are DHCP messages exchanged?', o: ['Discover, Request, Offer, Ack', 'Discover, Offer, Request, Ack', 'Request, Offer, Discover, Ack', 'Offer, Discover, Ack, Request'], a: 'B', why: 'DORA: Discover, Offer, Request, Ack.' },
    { q: 'Where is <code>ip helper-address</code> configured?', o: ['In global configuration', 'On the server-facing interface', 'On the client-facing interface', 'On the DHCP server'], a: 'C', why: 'The interface that receives the broadcast Discover is the one that relays it.' },
    { q: 'Which command makes a router an NTP client?', o: ['ntp master 3', 'clock set', 'ip ntp client', 'ntp server 192.0.2.123'], a: 'D', why: 'ntp server names the source; ntp master makes the router a source.' },
  ],
  mnemo: 'DORA: Discover, Offer, Request, Ack.',
};
