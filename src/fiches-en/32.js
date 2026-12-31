const fr = require('../fiches/32.js');
const tr = require('./_tr');

module.exports = {
  num: 32,
  domain: '5.0 Security Fundamentals',
  objectives: '5.3 · 4.8 · 2.8',
  title: 'Device access: passwords and SSH',
  attend: 'Configure and verify local passwords and SSH remote access; describe console, Telnet, HTTP(S), TACACS+, RADIUS and cloud management.',
  essentiel: [
    'Access methods: console (out of band), Telnet (TCP 23, clear text, avoid), SSH (TCP 22, encrypted), HTTP and HTTPS (web interface), central AAA (TACACS+, RADIUS), cloud management (Meraki).',
    '<code>enable secret</code>: stored as a hash. <code>enable password</code>: clear text or type 7; ignored as soon as an <code>enable secret</code> exists.',
    '<code>service password-encryption</code>: turns clear-text passwords in the configuration into type 7. Type 7 is reversible: it only stops shoulder surfing.',
    'SSH: host name other than Router, domain name, RSA key pair (768 bits minimum for SSHv2, 2048 recommended), local account, <code>login local</code> and <code>transport input ssh</code> on the VTY lines.',
    '<code>username admin privilege 15 secret …</code>: hashed local account, logged straight into privileged mode.',
    '<code>exec-timeout 10 0</code>: logout after 10 minutes idle (the default). <code>banner motd</code>: legal warning shown at login.',
  ],
  schema: tr(fr.schema, [
    ['aria:Accès de gestion', 'Management access'],
    ['SSH · TCP 22 · chiffré', 'SSH · TCP 22 · encrypted'], ['Telnet · TCP 23 · en clair', 'Telnet · TCP 23 · clear text'],
    ['hors bande, câble console', 'out of band, console cable'], ['comptes centralisés (fiche 33)', 'central accounts (sheet 33)'],
  ]),
  caption: 'SSH for remote administration, console for emergency access. Telnet sends credentials and commands in clear text.',
  commandes: [
    ['R1(config)# ip domain name example.local', 'Domain name (for the keys)'],
    ['R1(config)# crypto key generate rsa modulus 2048', 'RSA key pair'],
    ['R1(config)# ip ssh version 2', 'Forces SSHv2'],
    ['R1(config)# username admin privilege 15 secret Adm1n-Lab', 'Hashed local account'],
    ['R1(config)# enable secret Ens3cret-Lab', 'Hashed enable password'],
    ['R1(config-line)# login local', 'VTY: local accounts'],
    ['R1(config-line)# transport input ssh', 'VTY: SSH only'],
    ['R1# show ip ssh', 'Version, timeouts, state', true],
    ['R1# show ssh', 'Open SSH sessions', true],
  ],
  pieges: [
    '<code>crypto key generate rsa</code> fails while the host name is Router or the domain name is missing.',
    '<code>login</code> uses the line password; <code>login local</code> uses <code>username</code> accounts.',
    'Type 7 is decoded in seconds: only <code>secret</code> really protects.',
  ],
  qcm: [
    { q: 'Which command allows only SSH on the VTY lines?', o: ['transport input ssh', 'ip ssh version 2', 'login local', 'crypto key generate rsa'], a: 'A', why: 'transport input limits the protocols the line accepts.' },
    { q: 'What must be configured before generating the RSA keys?', o: ['enable secret', 'Host name and domain name', 'transport input ssh', 'A username account'], a: 'B', why: 'The key pair name is built from host name and domain.' },
    { q: 'Which storage protects the password the least?', o: ['enable secret', 'username … secret', 'Type 7 (password-encryption)', 'scrypt hash (type 9)'], a: 'C', why: 'Type 7 is a reversible encoding, not a hash.' },
  ],
  mnemo: 'Name, domain, keys, account, VTY: five steps to SSH.',
};
