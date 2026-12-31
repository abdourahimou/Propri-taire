// 12 labs Packet Tracer : énoncé, adressage, étapes, vérifications et configurations complètes.
// Équipements : ISR4331 (g0/0/0-2), 2960-24TT (fa0/1-24, gi0/1-2), 3560-24PS (fa0/1-24, gi0/1-2).

const SSH = (vty = '0 4') => `ip domain-name lab.local
username admin privilege 15 secret Lab-Admin1
crypto key generate rsa general-keys modulus 2048
ip ssh version 2
line vty ${vty}
 login local
 transport input ssh
 exec-timeout 10 0`;

const BASE = (name) => `hostname ${name}
no ip domain-lookup
enable secret Lab-Secret1
service password-encryption
banner motd # Acces reserve au personnel autorise #
line con 0
 password Lab-Con1
 login
 logging synchronous
 exec-timeout 10 0`;

module.exports = [
  {
    id: '01', slug: 'base-ssh', title: 'Configuration de base et SSH', fiches: '32',
    objectifs: ['Sécuriser l\'accès console et le mode privilégié', 'Activer SSHv2 avec un compte local', 'Donner une adresse de gestion à un switch L2'],
    cablage: [['PC1 Fa0', 'S1 Fa0/1'], ['S1 Gi0/1', 'R1 G0/0/1']],
    adressage: [['R1', 'G0/0/1', '192.168.1.1/24', '—'], ['S1', 'VLAN 1', '192.168.1.2/24', '192.168.1.1'], ['PC1', 'NIC', '192.168.1.10/24', '192.168.1.1']],
    etapes: [
      'Câbler la topologie et adresser PC1.',
      'Sur R1 et S1 : nom d\'hôte, enable secret, mot de passe console, bannière, chiffrement des mots de passe.',
      'Sur S1 : adresse de la SVI VLAN 1 et passerelle par défaut.',
      'Sur R1 et S1 : nom de domaine, compte admin, clés RSA 2048 bits, SSHv2, lignes VTY en SSH seul.',
      'Enregistrer : copy running-config startup-config.',
    ],
    verifs: [['PC1> ssh -l admin 192.168.1.1', 'Connexion SSH ouverte sur R1'], ['R1# show ip ssh', 'SSH Enabled - version 2.0'], ['R1# show running-config | include secret', 'Mots de passe sous forme hachée'], ['S1# show ip interface brief', 'Vlan1 up/up, 192.168.1.2']],
    configs: {
      R1: `${BASE('R1')}
${SSH()}
interface g0/0/1
 description Vers S1
 ip address 192.168.1.1 255.255.255.0
 no shutdown
end`,
      S1: `${BASE('S1')}
${SSH('0 15')}
interface vlan 1
 ip address 192.168.1.2 255.255.255.0
 no shutdown
ip default-gateway 192.168.1.1
end`,
    },
  },
  {
    id: '02', slug: 'vlan-trunk', title: 'VLAN et trunk 802.1Q', fiches: '09, 10',
    objectifs: ['Créer des VLAN et affecter des ports d\'accès', 'Configurer un trunk 802.1Q avec un native VLAN dédié', 'Vérifier l\'isolement entre VLAN'],
    cablage: [['PC1 Fa0', 'S1 Fa0/1'], ['PC2 Fa0', 'S1 Fa0/2'], ['PC3 Fa0', 'S2 Fa0/1'], ['PC4 Fa0', 'S2 Fa0/2'], ['S1 Gi0/1', 'S2 Gi0/1']],
    adressage: [['PC1', 'VLAN 10', '192.168.10.11/24', '—'], ['PC2', 'VLAN 20', '192.168.20.12/24', '—'], ['PC3', 'VLAN 10', '192.168.10.13/24', '—'], ['PC4', 'VLAN 20', '192.168.20.14/24', '—']],
    etapes: [
      'Créer les VLAN 10 (DONNEES), 20 (COMPTA) et 99 (NATIVE) sur S1 et S2.',
      'Placer Fa0/1 en accès VLAN 10 et Fa0/2 en accès VLAN 20 sur chaque switch.',
      'Configurer Gi0/1 en trunk : native VLAN 99, VLAN autorisés 10, 20, 99, sans DTP.',
      'Tester les pings PC1–PC3, PC2–PC4, puis PC1–PC2.',
    ],
    verifs: [['S1# show vlan brief', 'Fa0/1 dans VLAN 10, Fa0/2 dans VLAN 20'], ['S1# show interfaces trunk', 'Gi0/1 trunking, native 99, VLAN 10,20,99'], ['PC1> ping 192.168.10.13', 'Réussi (même VLAN)'], ['PC1> ping 192.168.20.12', 'Échec : pas de routeur entre VLAN']],
    configs: Object.fromEntries(['S1', 'S2'].map((n) => [n, `hostname ${n}
vlan 10
 name DONNEES
vlan 20
 name COMPTA
vlan 99
 name NATIVE
interface fa0/1
 switchport mode access
 switchport access vlan 10
interface fa0/2
 switchport mode access
 switchport access vlan 20
interface gi0/1
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,99
 switchport nonegotiate
end`])),
  },
  {
    id: '03', slug: 'router-on-a-stick', title: 'Router-on-a-stick', fiches: '11',
    objectifs: ['Router entre VLAN avec des sous-interfaces 802.1Q', 'Gérer le native VLAN côté routeur', 'Donner une adresse de gestion au switch dans un VLAN dédié'],
    cablage: [['PC1 Fa0', 'S1 Fa0/1'], ['PC2 Fa0', 'S1 Fa0/2'], ['S1 Gi0/1', 'R1 G0/0/1']],
    adressage: [['R1', 'G0/0/1.10', '192.168.10.1/24', '—'], ['R1', 'G0/0/1.20', '192.168.20.1/24', '—'], ['R1', 'G0/0/1.99', '192.168.99.1/24', '—'], ['S1', 'VLAN 99', '192.168.99.2/24', '192.168.99.1'], ['PC1', 'VLAN 10', '192.168.10.11/24', '192.168.10.1'], ['PC2', 'VLAN 20', '192.168.20.12/24', '192.168.20.1']],
    etapes: [
      'Sur S1 : VLAN 10, 20, 99 ; ports d\'accès ; Gi0/1 en trunk avec native VLAN 99.',
      'Sur S1 : SVI VLAN 99 et passerelle par défaut.',
      'Sur R1 : activer G0/0/1 puis créer les sous-interfaces .10, .20 et .99 (native).',
      'Tester PC1 → PC2 et tracer le chemin.',
    ],
    verifs: [['R1# show ip interface brief', 'Sous-interfaces up/up'], ['PC1> tracert 192.168.20.12', 'Premier saut : 192.168.10.1'], ['S1# show interfaces trunk', 'Native VLAN 99'], ['PC1> ping 192.168.99.2', 'Réussi : la gestion de S1 est joignable']],
    configs: {
      R1: `hostname R1
interface g0/0/1
 no shutdown
interface g0/0/1.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
interface g0/0/1.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
interface g0/0/1.99
 encapsulation dot1Q 99 native
 ip address 192.168.99.1 255.255.255.0
end`,
      S1: `hostname S1
vlan 10
vlan 20
vlan 99
interface fa0/1
 switchport mode access
 switchport access vlan 10
interface fa0/2
 switchport mode access
 switchport access vlan 20
interface gi0/1
 switchport mode trunk
 switchport trunk native vlan 99
interface vlan 99
 ip address 192.168.99.2 255.255.255.0
 no shutdown
ip default-gateway 192.168.99.1
end`,
    },
  },
  {
    id: '04', slug: 'svi-switch-l3', title: 'Routage inter-VLAN par SVI', fiches: '11, 19',
    objectifs: ['Activer le routage sur un switch L3', 'Créer des SVI et un port routé', 'Ajouter une route par défaut et les routes de retour'],
    cablage: [['PC1 Fa0', 'MLS1 Fa0/1'], ['PC2 Fa0', 'MLS1 Fa0/2'], ['MLS1 Gi0/1', 'R1 G0/0/1']],
    adressage: [['MLS1', 'VLAN 10', '192.168.10.1/24', '—'], ['MLS1', 'VLAN 20', '192.168.20.1/24', '—'], ['MLS1', 'Gi0/1 (routé)', '10.0.0.1/30', '—'], ['R1', 'G0/0/1', '10.0.0.2/30', '—'], ['R1', 'Loopback 0', '198.51.100.1/32', '« Internet »'], ['PC1', 'VLAN 10', '192.168.10.11/24', '192.168.10.1'], ['PC2', 'VLAN 20', '192.168.20.12/24', '192.168.20.1']],
    etapes: [
      'Utiliser un switch 3560-24PS nommé MLS1.',
      'Activer ip routing, créer les VLAN 10 et 20, affecter Fa0/1 et Fa0/2.',
      'Créer les SVI VLAN 10 et 20 ; passer Gi0/1 en port routé.',
      'Route par défaut sur MLS1 vers R1 ; routes de retour sur R1.',
      'Tester PC1 → PC2 puis PC1 → 198.51.100.1.',
    ],
    verifs: [['MLS1# show ip route', 'C pour VLAN 10, 20 et 10.0.0.0/30 ; S* vers 10.0.0.2'], ['MLS1# show ip interface brief', 'Vlan10, Vlan20, Gi0/1 up/up'], ['PC1> ping 192.168.20.12', 'Réussi'], ['PC1> ping 198.51.100.1', 'Réussi']],
    configs: {
      MLS1: `hostname MLS1
ip routing
vlan 10
vlan 20
interface fa0/1
 switchport mode access
 switchport access vlan 10
interface fa0/2
 switchport mode access
 switchport access vlan 20
interface vlan 10
 ip address 192.168.10.1 255.255.255.0
 no shutdown
interface vlan 20
 ip address 192.168.20.1 255.255.255.0
 no shutdown
interface gi0/1
 no switchport
 ip address 10.0.0.1 255.255.255.252
ip route 0.0.0.0 0.0.0.0 10.0.0.2
end`,
      R1: `hostname R1
interface g0/0/1
 ip address 10.0.0.2 255.255.255.252
 no shutdown
interface loopback 0
 ip address 198.51.100.1 255.255.255.255
ip route 192.168.10.0 255.255.255.0 10.0.0.1
ip route 192.168.20.0 255.255.255.0 10.0.0.1
end`,
    },
  },
  {
    id: '05', slug: 'etherchannel-lacp', title: 'EtherChannel LACP', fiches: '13',
    objectifs: ['Agréger deux liens en un Port-channel LACP', 'Configurer le trunk sur le Port-channel', 'Vérifier la tolérance à la perte d\'un lien'],
    cablage: [['S1 Fa0/23', 'S2 Fa0/23'], ['S1 Fa0/24', 'S2 Fa0/24'], ['PC1 Fa0', 'S1 Fa0/1'], ['PC2 Fa0', 'S2 Fa0/1']],
    adressage: [['PC1', 'VLAN 10', '192.168.10.11/24', '—'], ['PC2', 'VLAN 10', '192.168.10.12/24', '—']],
    etapes: [
      'Créer le VLAN 10 et placer Fa0/1 en accès VLAN 10 sur S1 et S2.',
      'Sur S1 : Fa0/23-24 en channel-group 1 mode active. Sur S2 : mode passive.',
      'Configurer interface port-channel 1 en trunk sur les deux switchs.',
      'Lancer un ping continu (ping -t) de PC1 vers PC2, puis couper S1 Fa0/23.',
    ],
    verifs: [['S1# show etherchannel summary', 'Po1(SU), membres Fa0/23(P) et Fa0/24(P)'], ['S1# show interfaces trunk', 'Po1 en trunk'], ['S1# show lacp neighbor', 'Partenaire S2 visible'], ['PC1> ping -t 192.168.10.12', 'Le ping continue après la coupure d\'un lien']],
    configs: Object.fromEntries([['S1', 'active'], ['S2', 'passive']].map(([n, m]) => [n, `hostname ${n}
vlan 10
interface fa0/1
 switchport mode access
 switchport access vlan 10
interface range fa0/23 - 24
 channel-group 1 mode ${m}
interface port-channel 1
 switchport mode trunk
end`])),
  },
  {
    id: '06', slug: 'rapid-pvst', title: 'Rapid PVST+ et protections', fiches: '14, 15',
    objectifs: ['Choisir le root bridge et son secours', 'Identifier root ports, designated ports et port alternate', 'Protéger les ports d\'accès avec PortFast et BPDU Guard'],
    cablage: [['S1 Gi0/1', 'S2 Gi0/1'], ['S1 Gi0/2', 'S3 Gi0/1'], ['S2 Gi0/2', 'S3 Gi0/2'], ['PC1 Fa0', 'S2 Fa0/1'], ['PC2 Fa0', 'S3 Fa0/1']],
    adressage: [['PC1', 'VLAN 1', '192.168.1.11/24', '—'], ['PC2', 'VLAN 1', '192.168.1.12/24', '—']],
    etapes: [
      'Passer les trois switchs en Rapid PVST+.',
      'Faire de S1 le root primaire et de S2 le root secondaire du VLAN 1.',
      'Sur S2 et S3, Fa0/1 : PortFast et BPDU Guard.',
      'Relever le rôle de chaque port, puis brancher un switch sur S3 Fa0/1 à la place de PC2.',
    ],
    verifs: [['S1# show spanning-tree', 'This bridge is the root ; ports Desg'], ['S3# show spanning-tree', 'Gi0/1 Root FWD ; Gi0/2 Altn BLK'], ['S2# show spanning-tree interface fa0/1 detail', 'PortFast et BPDU Guard actifs'], ['S3# show interfaces status err-disabled', 'Fa0/1 err-disabled après branchement d\'un switch']],
    configs: {
      S1: `hostname S1
spanning-tree mode rapid-pvst
spanning-tree vlan 1 root primary
end`,
      S2: `hostname S2
spanning-tree mode rapid-pvst
spanning-tree vlan 1 root secondary
interface fa0/1
 switchport mode access
 spanning-tree portfast
 spanning-tree bpduguard enable
end`,
      S3: `hostname S3
spanning-tree mode rapid-pvst
interface fa0/1
 switchport mode access
 spanning-tree portfast
 spanning-tree bpduguard enable
end`,
    },
  },
  {
    id: '07', slug: 'statique-flottante', title: 'Routes statiques et route flottante', fiches: '19, 21',
    objectifs: ['Configurer des routes statiques réseau', 'Ajouter une route flottante de secours', 'Observer la bascule en cas de panne'],
    cablage: [['PC1 Fa0', 'R1 G0/0/0'], ['PC2 Fa0', 'R2 G0/0/0'], ['R1 G0/0/1', 'R2 G0/0/1'], ['R1 G0/0/2', 'R3 G0/0/1'], ['R3 G0/0/2', 'R2 G0/0/2']],
    adressage: [['R1', 'G0/0/0', '192.168.1.1/24', '—'], ['R1', 'G0/0/1', '10.0.12.1/30', '—'], ['R1', 'G0/0/2', '10.0.13.1/30', '—'], ['R2', 'G0/0/0', '192.168.2.1/24', '—'], ['R2', 'G0/0/1', '10.0.12.2/30', '—'], ['R2', 'G0/0/2', '10.0.23.2/30', '—'], ['R3', 'G0/0/1', '10.0.13.2/30', '—'], ['R3', 'G0/0/2', '10.0.23.1/30', '—'], ['PC1', 'NIC', '192.168.1.10/24', '192.168.1.1'], ['PC2', 'NIC', '192.168.2.10/24', '192.168.2.1']],
    etapes: [
      'Adresser toutes les interfaces (câbles croisés entre routeurs si le câblage automatique n\'est pas utilisé).',
      'Routes principales par le lien direct R1–R2.',
      'Routes flottantes (AD 5) par R3 ; routes de R3 vers les deux LAN.',
      'Vérifier la table, puis couper R1 G0/0/1 et vérifier à nouveau.',
    ],
    verifs: [['R1# show ip route static', 'S 192.168.2.0/24 [1/0] via 10.0.12.2'], ['R1(config-if)# shutdown (sur G0/0/1)', 'Panne du lien principal'], ['R1# show ip route static', 'S 192.168.2.0/24 [5/0] via 10.0.13.2'], ['PC1> tracert 192.168.2.10', 'Passage par 10.0.13.2 (R3)']],
    configs: {
      R1: `hostname R1
interface g0/0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown
interface g0/0/1
 ip address 10.0.12.1 255.255.255.252
 no shutdown
interface g0/0/2
 ip address 10.0.13.1 255.255.255.252
 no shutdown
ip route 192.168.2.0 255.255.255.0 10.0.12.2
ip route 192.168.2.0 255.255.255.0 10.0.13.2 5
end`,
      R2: `hostname R2
interface g0/0/0
 ip address 192.168.2.1 255.255.255.0
 no shutdown
interface g0/0/1
 ip address 10.0.12.2 255.255.255.252
 no shutdown
interface g0/0/2
 ip address 10.0.23.2 255.255.255.252
 no shutdown
ip route 192.168.1.0 255.255.255.0 10.0.12.1
ip route 192.168.1.0 255.255.255.0 10.0.23.1 5
end`,
      R3: `hostname R3
interface g0/0/1
 ip address 10.0.13.2 255.255.255.252
 no shutdown
interface g0/0/2
 ip address 10.0.23.1 255.255.255.252
 no shutdown
ip route 192.168.1.0 255.255.255.0 10.0.13.1
ip route 192.168.2.0 255.255.255.0 10.0.23.2
end`,
    },
  },
  {
    id: '08', slug: 'ipv6-statique', title: 'Adressage et routage statique IPv6', fiches: '06, 20',
    objectifs: ['Adresser des interfaces en IPv6 (GUA et link-local)', 'Configurer une route avec next hop link-local et une avec next hop global', 'Vérifier la résolution NDP'],
    cablage: [['PC1 Fa0', 'R1 G0/0/0'], ['PC2 Fa0', 'R2 G0/0/0'], ['R1 G0/0/1', 'R2 G0/0/1']],
    adressage: [['R1', 'G0/0/0', '2001:db8:1:1::1/64 · fe80::1', '—'], ['R1', 'G0/0/1', '2001:db8:1:12::1/64 · fe80::1', '—'], ['R2', 'G0/0/0', '2001:db8:1:2::1/64 · fe80::2', '—'], ['R2', 'G0/0/1', '2001:db8:1:12::2/64 · fe80::2', '—'], ['PC1', 'NIC', '2001:db8:1:1::10/64', 'fe80::1'], ['PC2', 'NIC', '2001:db8:1:2::10/64', 'fe80::2']],
    etapes: [
      'Activer ipv6 unicast-routing sur R1 et R2.',
      'Adresser les interfaces : GUA et link-local fixe.',
      'R1 : route vers 2001:db8:1:2::/64 par G0/0/1 et fe80::2. R2 : route vers 2001:db8:1:1::/64 par next hop global.',
      'Adresser les PC avec leur passerelle link-local, puis tester.',
    ],
    verifs: [['R1# show ipv6 interface brief', 'GUA et FE80::1 sur chaque interface'], ['R1# show ipv6 route static', 'S 2001:DB8:1:2::/64 via FE80::2, G0/0/1'], ['R1# show ipv6 neighbors', 'FE80::2 résolu'], ['PC1> ping 2001:db8:1:2::10', 'Réussi']],
    configs: {
      R1: `hostname R1
ipv6 unicast-routing
interface g0/0/0
 ipv6 address 2001:db8:1:1::1/64
 ipv6 address fe80::1 link-local
 no shutdown
interface g0/0/1
 ipv6 address 2001:db8:1:12::1/64
 ipv6 address fe80::1 link-local
 no shutdown
ipv6 route 2001:db8:1:2::/64 g0/0/1 fe80::2
end`,
      R2: `hostname R2
ipv6 unicast-routing
interface g0/0/0
 ipv6 address 2001:db8:1:2::1/64
 ipv6 address fe80::2 link-local
 no shutdown
interface g0/0/1
 ipv6 address 2001:db8:1:12::2/64
 ipv6 address fe80::2 link-local
 no shutdown
ipv6 route 2001:db8:1:1::/64 2001:db8:1:12::1
end`,
    },
  },
  {
    id: '09', slug: 'ospf-zone-unique', title: 'OSPFv2 zone unique', fiches: '22 à 25',
    objectifs: ['Activer OSPF avec network et router-id', 'Rendre les LAN passifs', 'Propager une route par défaut'],
    cablage: [['R1 G0/0/0', 'FAI G0/0/0'], ['R1 G0/0/1', 'R2 G0/0/1'], ['R2 G0/0/2', 'R3 G0/0/2'], ['PC1 Fa0', 'R1 G0/0/2'], ['PC3 Fa0', 'R3 G0/0/0']],
    adressage: [['FAI', 'G0/0/0', '203.0.113.1/30', '—'], ['FAI', 'Loopback 0', '198.51.100.1/32', '—'], ['R1', 'G0/0/0', '203.0.113.2/30', '—'], ['R1', 'G0/0/1', '10.0.12.1/30', '—'], ['R1', 'G0/0/2', '192.168.1.1/24', '—'], ['R2', 'G0/0/1', '10.0.12.2/30', '—'], ['R2', 'G0/0/2', '10.0.23.1/30', '—'], ['R3', 'G0/0/2', '10.0.23.2/30', '—'], ['R3', 'G0/0/0', '192.168.3.1/24', '—'], ['PC1', 'NIC', '192.168.1.10/24', '192.168.1.1'], ['PC3', 'NIC', '192.168.3.10/24', '192.168.3.1']],
    etapes: [
      'Adresser toutes les interfaces ; routes statiques du FAI vers les réseaux internes.',
      'OSPF processus 1, aire 0, router-id 1.1.1.1 / 2.2.2.2 / 3.3.3.3.',
      'Annoncer les liens et les LAN ; LAN en passive-interface.',
      'Sur R1 : route par défaut vers le FAI et default-information originate.',
      'Tester PC3 → PC1 et PC3 → 198.51.100.1.',
    ],
    verifs: [['R2# show ip ospf neighbor', '1.1.1.1 et 3.3.3.3 en FULL'], ['R3# show ip route ospf', 'O 192.168.1.0/24 et O*E2 0.0.0.0/0'], ['R1# show ip protocols', 'RID 1.1.1.1, G0/0/2 passive'], ['PC3> ping 198.51.100.1', 'Réussi']],
    configs: {
      FAI: `hostname FAI
interface g0/0/0
 ip address 203.0.113.1 255.255.255.252
 no shutdown
interface loopback 0
 ip address 198.51.100.1 255.255.255.255
ip route 10.0.0.0 255.0.0.0 203.0.113.2
ip route 192.168.0.0 255.255.0.0 203.0.113.2
end`,
      R1: `hostname R1
interface g0/0/0
 ip address 203.0.113.2 255.255.255.252
 no shutdown
interface g0/0/1
 ip address 10.0.12.1 255.255.255.252
 no shutdown
interface g0/0/2
 ip address 192.168.1.1 255.255.255.0
 no shutdown
ip route 0.0.0.0 0.0.0.0 203.0.113.1
router ospf 1
 router-id 1.1.1.1
 network 10.0.12.0 0.0.0.3 area 0
 network 192.168.1.0 0.0.0.255 area 0
 passive-interface g0/0/2
 default-information originate
end`,
      R2: `hostname R2
interface g0/0/1
 ip address 10.0.12.2 255.255.255.252
 no shutdown
interface g0/0/2
 ip address 10.0.23.1 255.255.255.252
 no shutdown
router ospf 1
 router-id 2.2.2.2
 network 10.0.12.0 0.0.0.3 area 0
 network 10.0.23.0 0.0.0.3 area 0
end`,
      R3: `hostname R3
interface g0/0/2
 ip address 10.0.23.2 255.255.255.252
 no shutdown
interface g0/0/0
 ip address 192.168.3.1 255.255.255.0
 no shutdown
router ospf 1
 router-id 3.3.3.3
 network 10.0.23.0 0.0.0.3 area 0
 network 192.168.3.0 0.0.0.255 area 0
 passive-interface g0/0/0
end`,
    },
  },
  {
    id: '10', slug: 'dhcp-relais-nat', title: 'DHCP, relais et NAT/PAT', fiches: '27, 28',
    objectifs: ['Faire de R1 un serveur DHCP pour deux LAN', 'Relayer le DHCP depuis un autre routeur', 'Traduire les adresses privées par PAT'],
    cablage: [['R1 G0/0/0', 'FAI G0/0/0'], ['R1 G0/0/1', 'S1 Gi0/1'], ['R1 G0/0/2', 'R2 G0/0/1'], ['R2 G0/0/0', 'S2 Gi0/1'], ['PC-A Fa0', 'S1 Fa0/1'], ['PC-B Fa0', 'S2 Fa0/1']],
    adressage: [['FAI', 'G0/0/0', '203.0.113.1/30', '—'], ['FAI', 'Loopback 0', '198.51.100.1/32', '—'], ['R1', 'G0/0/0', '203.0.113.2/30', '—'], ['R1', 'G0/0/1', '192.168.10.1/24', '—'], ['R1', 'G0/0/2', '10.0.12.1/30', '—'], ['R2', 'G0/0/1', '10.0.12.2/30', '—'], ['R2', 'G0/0/0', '192.168.20.1/24', '—'], ['PC-A, PC-B', 'NIC', 'DHCP', 'DHCP']],
    etapes: [
      'Adresser les routeurs. Le FAI n\'a aucune route vers les réseaux privés.',
      'Sur R1 : exclure .1 à .9 de chaque LAN, créer les pools LAN-A et LAN-B.',
      'Sur R2 : ip helper-address 10.0.12.1 sur G0/0/0 ; route par défaut vers R1.',
      'Sur R1 : ip nat inside / outside, ACL 1 pour les deux LAN, PAT sur G0/0/0.',
      'Passer les PC en DHCP, puis tester vers 198.51.100.1.',
    ],
    verifs: [['R1# show ip dhcp binding', 'Un bail par PC, dans le bon pool'], ['PC-B> ipconfig', 'Adresse 192.168.20.x, passerelle .1'], ['PC-A> ping 198.51.100.1', 'Réussi grâce au PAT'], ['R1# show ip nat translations', 'Inside global 203.0.113.2 avec ports']],
    configs: {
      FAI: `hostname FAI
interface g0/0/0
 ip address 203.0.113.1 255.255.255.252
 no shutdown
interface loopback 0
 ip address 198.51.100.1 255.255.255.255
end`,
      R1: `hostname R1
ip dhcp excluded-address 192.168.10.1 192.168.10.9
ip dhcp excluded-address 192.168.20.1 192.168.20.9
ip dhcp pool LAN-A
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 198.51.100.53
ip dhcp pool LAN-B
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.1
 dns-server 198.51.100.53
interface g0/0/0
 ip address 203.0.113.2 255.255.255.252
 ip nat outside
 no shutdown
interface g0/0/1
 ip address 192.168.10.1 255.255.255.0
 ip nat inside
 no shutdown
interface g0/0/2
 ip address 10.0.12.1 255.255.255.252
 ip nat inside
 no shutdown
ip route 0.0.0.0 0.0.0.0 203.0.113.1
ip route 192.168.20.0 255.255.255.0 10.0.12.2
access-list 1 permit 192.168.10.0 0.0.0.255
access-list 1 permit 192.168.20.0 0.0.0.255
ip nat inside source list 1 interface g0/0/0 overload
end`,
      R2: `hostname R2
interface g0/0/0
 ip address 192.168.20.1 255.255.255.0
 ip helper-address 10.0.12.1
 no shutdown
interface g0/0/1
 ip address 10.0.12.2 255.255.255.252
 no shutdown
ip route 0.0.0.0 0.0.0.0 10.0.12.1
end`,
    },
  },
  {
    id: '11', slug: 'acl', title: 'ACL standard et étendue', fiches: '34',
    objectifs: ['Limiter l\'accès SSH de R1 au seul poste d\'administration', 'Autoriser seulement HTTP et HTTPS vers le serveur web', 'Lire les compteurs d\'une ACL'],
    cablage: [['PC-ADMIN Fa0', 'S1 Fa0/1'], ['PC-A Fa0', 'S1 Fa0/2'], ['S1 Gi0/1', 'R1 G0/0/1'], ['R1 G0/0/2', 'S2 Gi0/1'], ['SRV-WEB Fa0', 'S2 Fa0/1']],
    adressage: [['R1', 'G0/0/1', '192.168.10.1/24', '—'], ['R1', 'G0/0/2', '10.1.1.1/24', '—'], ['PC-ADMIN', 'NIC', '192.168.10.5/24', '192.168.10.1'], ['PC-A', 'NIC', '192.168.10.20/24', '192.168.10.1'], ['SRV-WEB', 'NIC', '10.1.1.10/24', '10.1.1.1']],
    etapes: [
      'Adresser, activer les services HTTP et HTTPS sur SRV-WEB.',
      'Configurer SSH sur R1 (voir lab 01).',
      'ACL standard 10 : seul 192.168.10.5 ; l\'appliquer en access-class sur les lignes VTY.',
      'ACL étendue FILTRE-WEB : HTTP et HTTPS vers 10.1.1.10, refus du reste vers ce serveur, tout le reste permis ; en entrée de G0/0/1.',
      'Tester depuis PC-A et PC-ADMIN.',
    ],
    verifs: [['PC-A> navigateur http://10.1.1.10', 'Page affichée'], ['PC-A> ping 10.1.1.10', 'Échec : ICMP refusé'], ['PC-A> ssh -l admin 192.168.10.1', 'Connexion refusée'], ['R1# show access-lists', 'Compteurs « matches » sur les lignes testées']],
    configs: {
      R1: `${BASE('R1')}
${SSH()}
access-list 10 permit host 192.168.10.5
line vty 0 4
 access-class 10 in
ip access-list extended FILTRE-WEB
 permit tcp 192.168.10.0 0.0.0.255 host 10.1.1.10 eq 80
 permit tcp 192.168.10.0 0.0.0.255 host 10.1.1.10 eq 443
 deny ip 192.168.10.0 0.0.0.255 host 10.1.1.10
 permit ip any any
interface g0/0/1
 ip address 192.168.10.1 255.255.255.0
 ip access-group FILTRE-WEB in
 no shutdown
interface g0/0/2
 ip address 10.1.1.1 255.255.255.0
 no shutdown
end`,
    },
  },
  {
    id: '12', slug: 'securite-l2', title: 'Sécurité L2 : port security, DHCP snooping', fiches: '35',
    objectifs: ['Limiter chaque port d\'accès à une adresse MAC apprise', 'Neutraliser un serveur DHCP pirate', 'Remettre en service un port err-disabled'],
    cablage: [['R1 G0/0/1', 'S1 Gi0/1'], ['PC1 Fa0', 'S1 Fa0/1'], ['PC2 Fa0', 'S1 Fa0/2'], ['PIRATE Fa0', 'S1 Fa0/3']],
    adressage: [['R1', 'G0/0/1', '192.168.1.1/24 (serveur DHCP)', '—'], ['PIRATE', 'NIC', '192.168.1.250/24 (service DHCP activé, autre pool)', '—'], ['PC1, PC2', 'NIC', 'DHCP', 'DHCP']],
    etapes: [
      'Sur R1 : pool DHCP pour 192.168.1.0/24. Sur PIRATE (serveur) : service DHCP actif avec une autre passerelle.',
      'Sur S1 : DHCP snooping sur le VLAN 1, Gi0/1 en trusted, option 82 désactivée.',
      'Sur Fa0/1-2 : port security, une MAC, sticky, violation shutdown.',
      'Renouveler le DHCP des PC : seule l\'offre de R1 doit arriver.',
      'Remplacer PC1 par un autre PC, observer, puis réactiver le port.',
    ],
    verifs: [['S1# show ip dhcp snooping binding', 'Liaisons de PC1 et PC2 sur Fa0/1-2'], ['PC1> ipconfig', 'Passerelle 192.168.1.1 (pas celle du pirate)'], ['S1# show port-security interface fa0/1', 'Secure-shutdown après changement de PC'], ['S1(config-if)# shutdown puis no shutdown', 'Port rétabli']],
    configs: {
      R1: `hostname R1
ip dhcp excluded-address 192.168.1.1 192.168.1.9
ip dhcp pool LAN
 network 192.168.1.0 255.255.255.0
 default-router 192.168.1.1
interface g0/0/1
 ip address 192.168.1.1 255.255.255.0
 no shutdown
end`,
      S1: `hostname S1
ip dhcp snooping
ip dhcp snooping vlan 1
no ip dhcp snooping information option
interface gi0/1
 ip dhcp snooping trust
interface range fa0/1 - 2
 switchport mode access
 switchport port-security
 switchport port-security maximum 1
 switchport port-security mac-address sticky
 switchport port-security violation shutdown
interface fa0/3
 switchport mode access
end`,
    },
  },
];
