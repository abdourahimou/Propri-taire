"""Génère les exercices de calcul (IPv4, VLSM, wildcard, IPv6, résumé).
Toutes les réponses sont calculées par le module standard ipaddress.
Usage : python3 src/bonus/gen_subnet.py > data/exercices-calcul.json
"""
import ipaddress as ip
import json
import random

rng = random.Random(200301)  # graine fixe : exercices reproductibles

def host_count(net):
    if net.prefixlen >= 31:
        return 2 if net.prefixlen == 31 else 1
    return net.num_addresses - 2

def ex_identify(n=12):
    pools = [ip.ip_network('10.0.0.0/8'), ip.ip_network('172.16.0.0/12'), ip.ip_network('192.168.0.0/16')]
    out = []
    prefixes = [18, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30]
    rng.shuffle(prefixes)
    for i in range(n):
        p = prefixes[i % len(prefixes)]
        pool = pools[i % 3]
        addr = ip.ip_address(int(pool.network_address) + rng.randrange(1, pool.num_addresses - 1))
        net = ip.ip_network(f'{addr}/{p}', strict=False)
        if addr in (net.network_address, net.broadcast_address):
            addr = net.network_address + 1
        out.append({
            'q': f'{addr}/{p}',
            'mask': str(net.netmask),
            'network': str(net.network_address),
            'broadcast': str(net.broadcast_address),
            'first': str(net.network_address + 1),
            'last': str(net.broadcast_address - 1),
            'hosts': host_count(net),
        })
    return out

def ex_mask(n=8):
    needs = [2, 6, 12, 25, 50, 100, 200, 500, 1000, 2000]
    rng.shuffle(needs)
    out = []
    for h in needs[:n]:
        p = 32
        while (2 ** (32 - p) - 2) < h:
            p -= 1
        net = ip.ip_network(f'0.0.0.0/{p}')
        out.append({'need': h, 'prefix': p, 'mask': str(net.netmask), 'hosts': 2 ** (32 - p) - 2})
    return out

def vlsm(base, needs):
    """needs: liste (nom, hôtes). Allocation par taille décroissante."""
    base = ip.ip_network(base)
    cur = int(base.network_address)
    res = []
    for name, h in sorted(needs, key=lambda x: -x[1]):
        p = 32
        while (2 ** (32 - p) - 2) < h:
            p -= 1
        size = 2 ** (32 - p)
        if cur % size:
            cur += size - cur % size
        net = ip.ip_network(f'{ip.ip_address(cur)}/{p}')
        assert net.subnet_of(base)
        res.append({'name': name, 'need': h, 'net': str(net), 'mask': str(net.netmask),
                    'first': str(net.network_address + 1), 'last': str(net.broadcast_address - 1),
                    'broadcast': str(net.broadcast_address), 'hosts': size - 2})
        cur += size
    used = cur - int(base.network_address)
    return {'base': str(base), 'needs': needs, 'plan': res, 'free_from': str(ip.ip_address(cur)) if used < base.num_addresses else None}

def ex_wildcard():
    nets = ['192.168.50.0/24', '10.20.0.0/16', '172.16.32.0/20', '192.168.8.64/26', '10.1.4.0/22', '203.0.113.16/28', '198.51.100.0/25', '172.20.128.0/17']
    out = []
    for s in nets:
        n = ip.ip_network(s)
        out.append({'net': s, 'wildcard': str(n.hostmask), 'acl': f'{n.network_address} {n.hostmask}'})
    return out

def ex_ipv6():
    full = ['2001:0db8:0000:0000:0000:0000:0000:0001', '2001:0db8:00a0:0000:0000:0000:0000:0000',
            'fe80:0000:0000:0000:0204:61ff:fe9d:f156', '2001:0db8:0000:0001:0000:0000:0000:0010',
            'fd00:0000:0000:0010:0000:0000:0000:0abc', '2001:0db8:1234:0000:0000:abcd:0000:0001']
    abbrev = [{'full': f, 'short': str(ip.ip_address(f))} for f in full]
    for a in abbrev:  # vérification : aller-retour
        assert ip.ip_address(a['short']).exploded == a['full']
    macs = ['00:1a:2b:3c:4d:5e', '00:50:56:ab:cd:ef', '28:6f:7f:12:34:56']
    eui = []
    for m in macs:
        b = bytes(int(x, 16) for x in m.split(':'))
        e = bytes([b[0] ^ 0x02]) + b[1:3] + b'\xff\xfe' + b[3:]
        iid = ':'.join(f'{(e[i] << 8) | e[i+1]:x}' for i in range(0, 8, 2))
        addr = ip.ip_address('2001:db8:acad:1::') + int.from_bytes(e, 'big')
        eui.append({'mac': m, 'iid': iid, 'gua': str(addr)})
    subs = []
    site = ip.ip_network('2001:db8:cafe::/48')
    for k in (0, 1, 10, 255):
        sn = list(site.subnets(new_prefix=64))[k] if k < 300 else None
        subs.append({'site': str(site), 'index': k, 'subnet': str(sn)})
    return {'abbrev': abbrev, 'eui64': eui, 'subnets': subs}

def ex_summary():
    groups = [
        ['172.16.0.0/24', '172.16.1.0/24', '172.16.2.0/24', '172.16.3.0/24'],
        ['10.8.16.0/24', '10.8.17.0/24', '10.8.18.0/24', '10.8.19.0/24', '10.8.20.0/24', '10.8.21.0/24', '10.8.22.0/24', '10.8.23.0/24'],
        ['192.168.64.0/26', '192.168.64.64/26', '192.168.64.128/26', '192.168.64.192/26'],
        ['10.1.4.0/24', '10.1.5.0/24', '10.1.6.0/24', '10.1.7.0/24'],
    ]
    out = []
    for g in groups:
        nets = [ip.ip_network(x) for x in g]
        # plus petit préfixe unique couvrant tous les réseaux
        first = nets[0]
        p = first.prefixlen
        while True:
            cand = ip.ip_network(f'{first.network_address}/{p}', strict=False)
            if all(n.subnet_of(cand) for n in nets):
                break
            p -= 1
        exact = sum(n.num_addresses for n in nets) == cand.num_addresses
        out.append({'nets': g, 'summary': str(cand), 'mask': str(cand.netmask), 'exact': exact})
    return out

data = {
    'identify': ex_identify(),
    'mask': ex_mask(),
    'vlsm': [
        vlsm('192.168.40.0/24', [('Production', 60), ('Bureaux', 28), ('Wi-Fi invités', 100), ('Serveurs', 12), ('Lien R1–R2', 2), ('Lien R1–R3', 2)]),
        vlsm('10.50.0.0/22', [('Étage 1', 250), ('Étage 2', 120), ('Voix', 200), ('Gestion', 20), ('Lien WAN', 2)]),
    ],
    'wildcard': ex_wildcard(),
    'ipv6': ex_ipv6(),
    'summary': ex_summary(),
}
print(json.dumps(data, ensure_ascii=False, indent=1))
