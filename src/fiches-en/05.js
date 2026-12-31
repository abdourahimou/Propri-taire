const fr = require('../fiches/05.js');
const tr = require('./_tr');

module.exports = {
  num: 5,
  domain: '1.0 Network Fundamentals',
  objectives: '1.6 · 1.7 · 1.10',
  title: 'IPv4 subnetting and private addressing',
  attend: 'Configure and verify IPv4 addressing on an interface and a client, subnet a block and identify private ranges.',
  essentiel: [
    'Prefix /n: n network bits, h = 32 – n host bits. Usable hosts: 2<sup>h</sup> – 2, excluding the network and broadcast addresses. Exception: /31 on point-to-point links (RFC 3021).',
    'Block size = 256 – mask octet value. /27 → 255.255.255.224 → block of 32: subnets .0, .32, .64, .96…<table class="ref"><tbody><tr><th>Prefix</th><td>/25</td><td>/26</td><td>/27</td><td>/28</td><td>/29</td><td>/30</td></tr><tr><th>4th octet</th><td>128</td><td>192</td><td>224</td><td>240</td><td>248</td><td>252</td></tr><tr><th>Block</th><td>128</td><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td></tr><tr><th>Hosts</th><td>126</td><td>62</td><td>30</td><td>14</td><td>6</td><td>2</td></tr></tbody></table>',
    'VLSM (Variable Length Subnet Masking): allocate needs from largest to smallest, each block starting on a multiple of its size.',
    'RFC 1918 private ranges, not routed on the Internet (NAT required): <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>. Distinct from <code>169.254.0.0/16</code> (APIPA, self-assigned without DHCP) and <code>127.0.0.0/8</code> (loopback).',
    'On a client, check address, mask, gateway and DNS: Windows <code>ipconfig /all</code>; Linux <code>ip addr</code>, <code>ip route</code>; macOS <code>ifconfig</code>, <code>netstat -rn</code>.',
  ],
  schema: tr(fr.schema, [
    ['aria:Plan VLSM de 192.168.10.0/24', 'VLSM plan for 192.168.10.0/24'],
    ['LAN B · 50 hôtes', 'LAN B · 50 hosts'], ['LAN A · 100 hôtes', 'LAN A · 100 hosts'], ['LAN C · 20 hôtes', 'LAN C · 20 hosts'],
    ['libre', 'free'], ['WAN1 et WAN2 (.224 à .231)', 'WAN1 and WAN2 (.224 to .231)'],
  ]),
  caption: 'VLSM plan for 192.168.10.0/24. Blocks allocated largest first; 192.168.10.232 to .255 stay free (a /29 then a /28).',
  commandes: [
    ['R1(config)# interface g0/0/1', 'LAN A interface'],
    ['R1(config-if)# ip address 192.168.10.1 255.255.255.128', 'Address and dotted-decimal mask'],
    ['R1(config-if)# no shutdown', 'Enables the interface (off by default)'],
    ['SW1(config-if)# ip address 192.168.10.2 255.255.255.128', 'Management address (SVI VLAN 1)'],
    ['SW1(config)# ip default-gateway 192.168.10.1', 'Gateway of an L2 switch'],
    ['R1# show ip interface brief', 'Address and state of each interface', true],
    ['R1# show ip interface g0/0/1', '/25 address, state, ACLs', true],
    ['C:\\> ipconfig /all', 'IP settings on Windows', true],
  ],
  pieges: [
    'A /27 gives 30 hosts, not 32: the network and broadcast addresses cannot be assigned.',
    'IOS rejects <code>ip address 192.168.10.1/25</code>: IPv4 masks are written in dotted decimal.',
    '<code>172.32.0.1</code> is public: the private block <code>172.16.0.0/12</code> ends at 172.31.255.255.',
  ],
  qcm: [
    { q: 'Host <code>172.16.45.200/21</code>: what is the broadcast address of its subnet?', o: ['172.16.45.255', '172.16.47.255', '172.16.48.255', '172.16.40.255'], four: true, a: 'B', why: '/21 = block of 8 in the 3rd octet; 45 is in block 40–47, broadcast 172.16.47.255.' },
    { q: 'Which mask gives at least 50 usable hosts while wasting the fewest addresses?', o: ['255.255.255.224', '255.255.255.128', '255.255.255.192', '255.255.255.240'], four: true, a: 'C', why: '/26 = 2⁶ – 2 = 62 hosts; a /27 (30 hosts) is too small.' },
    { q: 'A Windows PC shows <code>169.254.12.7</code>, mask <code>255.255.0.0</code>, no gateway. Most likely cause?', o: ['RFC 1918 address typed by hand', 'Wrong subnet mask', 'DNS server unreachable', 'No DHCP reply received'], a: 'D', why: '169.254.0.0/16 (APIPA) is self-assigned when no DHCP offer arrives.' },
  ],
  mnemo: 'Masks: 128 · 192 · 224 · 240 · 248 · 252 · 254 · 255; each bit halves the block.',
};
