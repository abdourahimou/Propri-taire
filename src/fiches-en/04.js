const fr = require('../fiches/04.js');
const tr = require('./_tr');

module.exports = {
  num: 4,
  domain: '1.0 Network Fundamentals',
  objectives: '1.5',
  title: 'TCP and UDP compared',
  attend: 'Compare TCP and UDP: connection setup, reliability, flow control, headers and typical uses.',
  essentiel: [
    'TCP: connection-oriented. Three-way handshake (SYN, SYN-ACK, ACK), closed with FIN and ACK or with RST. Header of 20 bytes minimum. UDP: connectionless, 8-byte header.',
    'TCP reliability: sequence numbers, acknowledgements (ACK), retransmission of lost segments, in-order delivery. UDP: no guarantee; the application handles loss if needed.',
    'TCP flow control by windowing: the receiver advertises how many bytes it will accept before acknowledging. UDP has none.',
    'Ports: well-known 0–1023, registered 1024–49151, dynamic 49152–65535. Socket = IP address + protocol + port.',
    'TCP: FTP 20/21, SSH 22, Telnet 23, SMTP 25, HTTP 80, POP3 110, IMAP 143, HTTPS 443. UDP: DHCP 67/68, TFTP 69, NTP 123, SNMP 161/162, Syslog 514. DNS: 53 on both UDP and TCP.',
    'UDP suits real-time voice and video (RTP), DNS and DHCP: data retransmitted late is useless.',
  ],
  schema: tr(fr.schema, [
    ['aria:Échanges TCP et UDP', 'TCP and UDP exchanges'],
    ['Serveur', 'Server'], ['pas de connexion,', 'no connection,'], ['pas de retransmission', 'no retransmission'],
    ['Données  seq=101, 500 o', 'Data  seq=101, 500 B'], ['Requête DNS  port 53', 'DNS query  port 53'],
    ['Réponse DNS', 'DNS reply'], ['RTP (voix), sans accusé', 'RTP (voice), no ACK'],
  ]),
  caption: 'Left, the TCP three-way handshake, then 500 bytes acknowledged (ack = 101 + 500). Right, UDP sends with no session and no acknowledgement.',
  commandes: [
    ['R1# show tcp brief', 'TCP sessions of the router', true],
    ['R1# show control-plane host open-ports', 'Listening TCP/UDP ports', true],
    ['R1# telnet 198.51.100.20 443', 'Tests whether a TCP port is open'],
    ['R1(config-ext-nacl)# permit udp any any eq 53', 'ACL: DNS over UDP'],
    ['R1(config-ext-nacl)# permit tcp any any eq 22', 'ACL: SSH over TCP'],
    ['C:\\> netstat -an', 'Connections and ports (Windows)', true],
    ['$ ss -tuln', 'Listening ports (Linux)', true],
  ],
  pieges: [
    'DNS is not UDP only: zone transfers and large responses use TCP 53.',
    'TFTP uses UDP 69; FTP uses TCP 20 and 21.',
    'Windowing belongs to TCP. An answer that gives UDP flow control is wrong.',
  ],
  qcm: [
    { q: 'Which sequence opens a TCP session?', o: ['SYN, SYN-ACK, ACK', 'SYN, ACK, SYN-ACK', 'SYN, SYN, ACK', 'ACK, SYN, FIN'], a: 'A', why: 'The client sends SYN, the server SYN-ACK, the client confirms with ACK.' },
    { q: 'Which protocol runs over UDP?', o: ['SSH', 'HTTPS', 'SNMP', 'SMTP'], four: true, a: 'C', why: 'SNMP: UDP 161 and 162. SSH, HTTPS and SMTP use TCP.' },
    { q: 'Which TCP mechanism limits the data sent before an acknowledgement arrives?', o: ['Port numbers', 'The checksum', 'The TTL', 'Windowing'], a: 'D', why: 'The window size sets how much unacknowledged data is allowed.' },
  ],
  mnemo: 'SYN, SYN-ACK, ACK: I ask; I accept and ask; I accept.',
};
