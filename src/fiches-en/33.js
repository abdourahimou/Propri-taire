const fr = require('../fiches/33.js');
const tr = require('./_tr');

module.exports = {
  num: 33,
  domain: '5.0 Security Fundamentals',
  objectives: '5.8 · 5.5',
  title: 'AAA and IPsec VPNs',
  attend: 'Compare authentication, authorization and accounting (AAA) with RADIUS and TACACS+, and describe site-to-site and remote access IPsec VPNs.',
  essentiel: [
    'AAA: Authentication (who are you), Authorization (what may you do), Accounting (what did you do: logging of sessions and commands).',
    'RADIUS: standard, UDP 1812 and 1813, encrypts only the password, combines authentication and authorization. TACACS+: Cisco, TCP 49, encrypts the whole body, separates the three functions and authorizes per command.',
    '802.1X: supplicant (client), authenticator (switch or AP), authentication server (RADIUS). EAP travels as EAPoL between client and switch.',
    'IPsec: confidentiality (AES), integrity (SHA), origin authentication (pre-shared key or certificates), anti-replay. ESP (IP protocol 50) encrypts and authenticates; AH (IP 51) authenticates without encrypting. IKE (UDP 500, 4500 with NAT-T) negotiates the keys.',
    'Site to site: two gateways encrypt traffic between two networks, invisibly to the hosts. GRE over IPsec adds multicast and dynamic routing.',
    'Remote access: a VPN client on the PC (Cisco Secure Client) builds a TLS or IPsec tunnel to a gateway; clientless variant through a browser (HTTPS).',
  ],
  schema: tr(fr.schema, [
    ['aria:VPN et AAA', 'VPN and AAA'],
    ['Site à site', 'Site to site'], ['routeur A', 'router A'], ['routeur B', 'router B'], ['Accès distant', 'Remote access'],
    ['client VPN', 'VPN client'], ['passerelle VPN', 'VPN gateway'], ['TLS ou IPsec', 'TLS or IPsec'], ['Chiffrement', 'Encryption'],
    ['mot de passe seul', 'password only'], ['corps entier du paquet', 'whole packet body'], ['Usage type', 'Typical use'],
    ['accès réseau (802.1X, VPN)', 'network access (802.1X, VPN)'], ['administration des équipements', 'device administration'],
  ]),
  caption: 'Site to site, the hosts are unaware of encryption; in remote access, the PC carries the tunnel itself.',
  commandes: [
    ['R1(config)# aaa new-model', 'Enables AAA'],
    ['R1(config)# radius server ISE', 'Declares a RADIUS server'],
    ['R1(config-radius-server)# address ipv4 10.0.50.20 auth-port 1812 acct-port 1813', 'Address and ports'],
    ['R1(config-radius-server)# key Rad1us-Lab', 'Shared secret'],
    ['R1(config)# aaa authentication login default group radius local', 'RADIUS, then local accounts'],
    ['R1# show aaa servers', 'Server state and counters', true],
    ['R1# show crypto isakmp sa', 'IKE phase 1', true],
    ['R1# show crypto ipsec sa', 'Tunnels, encrypted packets', true],
  ],
  pieges: [
    'RADIUS encrypts only the password; TACACS+ encrypts the whole packet body.',
    '<code>local</code> at the end of the list is used only if the server does not answer, not if the user is rejected.',
    'AH provides no confidentiality: only ESP encrypts.',
  ],
  qcm: [
    { q: 'Which AAA protocol uses TCP 49 and separates the three functions?', o: ['RADIUS', 'TACACS+', 'LDAP', 'Kerberos'], four: true, a: 'B', why: 'TACACS+: TCP 49, authorization separate from authentication.' },
    { q: 'Which IPsec component encrypts the data?', o: ['AH', 'IKE', 'ESP', 'GRE'], four: true, a: 'C', why: 'ESP encrypts; AH only authenticates; IKE negotiates keys.' },
    { q: 'A salesperson connects to the company network from a hotel. Which VPN type?', o: ['Site to site', 'MPLS', 'GRE only', 'Remote access'], four: true, a: 'D', why: 'A single PC with a VPN client: remote access.' },
  ],
  mnemo: 'Who are you, what can you do, what did you do: the three As.',
};
