const fr = require('../fiches/29.js');
const tr = require('./_tr');

module.exports = {
  num: 29,
  domain: '4.0 IP Services',
  objectives: '4.4 · 4.5 · 4.9',
  title: 'Monitoring: SNMP, Syslog, TFTP',
  attend: 'Explain the function of SNMP, describe Syslog facilities and severity levels, and the capabilities of TFTP and FTP.',
  essentiel: [
    'SNMP: a manager (NMS) polls agents; objects are described in the MIB and identified by OIDs. Get, GetNext, GetBulk (read), Set (write), Trap (unacknowledged alert), Inform (acknowledged alert). Agent on UDP 161, alerts to UDP 162.',
    'SNMPv1 and v2c: community string sent in clear text (RO or RW). SNMPv3: users, authentication and encryption (noAuthNoPriv, authNoPriv, authPriv).',
    'Syslog: timestamped messages to the console, the local buffer or a server (UDP 514). Format: <code>%FACILITY-SEVERITY-MNEMONIC: description</code>.',
    'Levels: a configured level includes every more severe level (lower number).<table class="ref"><tbody><tr><th>Level</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr><tr><th>Name</th><td>emerg.</td><td>alert</td><td>crit.</td><td>error</td><td>warn.</td><td>notif.</td><td>info.</td><td>debug</td></tr></tbody></table>',
    'TFTP: UDP 69, no authentication; configuration backups and IOS image transfers. FTP: TCP 21 (control) and 20 (data), user name and password in clear text. SCP and SFTP: encrypted equivalents.',
  ],
  schema: tr(fr.schema, [
    ['aria:SNMP, Syslog et TFTP', 'SNMP, Syslog and TFTP'],
    ['NMS (manager SNMP)', 'NMS (SNMP manager)'], ['Get / Set : NMS → agent, UDP 161', 'Get / Set: NMS → agent, UDP 161'],
    ['Trap / Inform : agent → NMS, UDP 162', 'Trap / Inform: agent → NMS, UDP 162'], ['Serveur Syslog', 'Syslog server'],
    ['Syslog : UDP 514', 'Syslog: UDP 514'], ['Serveur TFTP', 'TFTP server'], ['horodatage', 'timestamp'],
    ['gravité (3 = error)', 'severity (3 = error)'], ['mnémonique', 'mnemonic'],
  ]),
  caption: 'The manager polls the agent on UDP 161; the agent alerts on UDP 162. In the Syslog message, 3 = error.',
  commandes: [
    ['R1(config)# snmp-server community ReadOnly RO', 'Read-only v2c community'],
    ['R1(config)# snmp-server host 192.0.2.50 version 2c ReadOnly', 'Trap receiver'],
    ['R1(config)# logging host 192.0.2.51', 'Syslog server'],
    ['R1(config)# logging trap warnings', 'Levels 0 to 4 to the server'],
    ['R1(config)# service timestamps log datetime msec', 'Precise log timestamps'],
    ['R1# copy running-config tftp:', 'Backup to TFTP'],
    ['R1# show logging', 'Active levels and messages', true],
    ['R1# show snmp', 'SNMP counters', true],
  ],
  pieges: [
    '<code>logging trap warnings</code> (level 4) sends levels 0 to 4, not level 4 alone.',
    'The most severe level has the lowest number: 0 = emergency, 7 = debugging.',
    'Get/Set requests: UDP 161 to the agent. Traps: UDP 162 to the manager.',
  ],
  qcm: [
    { q: 'Which SNMP version encrypts its exchanges?', o: ['v1', 'v2c', 'v3', 'None'], four: true, a: 'C', why: 'Only SNMPv3 (authPriv) encrypts; v1 and v2c send the community in clear text.' },
    { q: '<code>logging trap notifications</code>: which levels go to the server?', o: ['5 only', '0 to 5', '5 to 7', '0 to 4'], four: true, a: 'B', why: 'notifications = 5; levels 0 to 5, equal or more severe, are sent.' },
    { q: 'Which transfer protocol runs on UDP 69 with no authentication?', o: ['TFTP', 'FTP', 'SCP', 'SFTP'], four: true, a: 'A', why: 'TFTP: UDP 69, no account. FTP: TCP 20/21; SCP and SFTP run over SSH.' },
  ],
  mnemo: 'Every Awesome Cisco Engineer Will Need Ice cream Daily: levels 0 to 7.',
};
