const fr = require('../fiches/31.js');
const tr = require('./_tr');

module.exports = {
  num: 31,
  domain: '5.0 Security Fundamentals',
  objectives: '5.1 · 5.2 · 5.4',
  title: 'Security concepts and policies',
  attend: 'Define threats, vulnerabilities, exploits and mitigation; describe a security program and password policies, including MFA, certificates and biometrics.',
  essentiel: [
    'Vulnerability: a weakness in a system. Exploit: a method or code that uses it. Threat: the danger that an actor exploits that weakness. Mitigation: a measure that reduces likelihood or impact. Goals: confidentiality, integrity, availability (CIA).',
    'Common attacks: DoS and DDoS, spoofing, reflection and amplification, man-in-the-middle, reconnaissance, malware (virus, worm, Trojan, ransomware), social engineering (phishing, spear phishing, whaling, vishing, smishing), password attacks.',
    'Security program: user awareness for everyone, role-based training, physical access control (badges, locks, CCTV, locked equipment rooms).',
    'Password policy: minimum length, known or reused passwords refused, change after compromise, password manager, lockout after repeated failures.',
    'MFA (multi-factor authentication): factors from different categories. Digital certificate: a public key bound to an identity and signed by a certificate authority (CA). Biometrics: convenient, but cannot be revoked if leaked.',
  ],
  schema: tr(fr.schema, [
    ['aria:Risque et facteurs', 'Risk and factors'],
    ['Menace', 'Threat'], ['Vulnérabilité', 'Vulnerability'], ['Actif', 'Asset'], ['acteur, intention', 'actor, intent'],
    ['code ou méthode', 'code or method'], ['faiblesse', 'weakness'], ['donnée, service', 'data, service'],
    ['Atténuation : correctif, ACL, MFA, formation…', 'Mitigation: patch, ACL, MFA, training…'],
    ['MFA : au moins deux catégories différentes', 'MFA: at least two different categories'],
    ['Ce que l\'on sait', 'Something you know'], ['mot de passe, PIN', 'password, PIN'],
    ['Ce que l\'on possède', 'Something you have'], ['jeton, téléphone, carte', 'token, phone, card'],
    ['Ce que l\'on est', 'Something you are'], ['empreinte, visage', 'fingerprint, face'],
  ]),
  caption: 'Mitigation acts on the vulnerability or on the exploit. Two items from the same category are not MFA.',
  commandes: [
    ['R1(config)# security passwords min-length 10', 'Enforced minimum length'],
    ['R1(config)# login block-for 120 attempts 3 within 60', 'Block 120 s after 3 failures in 60 s'],
    ['R1(config)# login on-failure log', 'Logs failures'],
    ['R1# show login', 'Lockout state', true],
    ['R1# show login failures', 'Failed attempts', true],
  ],
  pieges: [
    'Password plus PIN: one factor only (two things you know).',
    'A vulnerability can exist with no known exploit; an exploit always needs a vulnerability.',
    'Phishing: mass mailing. Spear phishing: a specific target. Whaling: an executive.',
  ],
  qcm: [
    { q: 'Which combination is multi-factor authentication?', o: ['Password + PIN', 'Password + security question', 'Smart card + fingerprint', 'Two passwords'], a: 'C', why: 'Card (possession) and fingerprint (biometrics): two different categories.' },
    { q: 'What is code that takes advantage of a software weakness called?', o: ['Exploit', 'Threat', 'Vulnerability', 'Mitigation'], four: true, a: 'A', why: 'An exploit uses the vulnerability; the threat is the potential danger.' },
    { q: 'Which security program element regularly reminds all employees of the risks?', o: ['Physical access control', 'User awareness', 'Firewall', 'Encryption'], a: 'B', why: 'User awareness: messages and campaigns for everyone; training targets roles.' },
  ],
  mnemo: 'Know, have, are: MFA draws from two categories.',
};
