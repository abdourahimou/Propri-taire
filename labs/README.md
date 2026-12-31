# Labs Packet Tracer — CCNA 200-301

Douze labs guidés. L'énoncé de chaque lab (objectifs, câblage, adressage, étapes, vérifications) est dans `dist/bonus/labs-packet-tracer.pdf`.

Chaque dossier contient la configuration complète de chaque équipement (`R1.txt`, `S1.txt`…), à coller en mode `configure terminal` après le câblage et l'adressage des PC.

Matériel Packet Tracer utilisé : routeurs ISR4331, switchs 2960-24TT, switch L3 3560-24PS (lab 04).

Ces configurations suivent la syntaxe Cisco IOS et ont été relues, mais elles n'ont pas été exécutées dans Packet Tracer par l'auteur du document : tester chaque lab avant diffusion. Si Packet Tracer refuse `crypto key generate rsa general-keys modulus 2048`, saisir `crypto key generate rsa` puis répondre 2048.

| Lab | Sujet | Fiches |
|---|---|---|
| 01 | Configuration de base et SSH | 32 |
| 02 | VLAN et trunk 802.1Q | 09, 10 |
| 03 | Router-on-a-stick | 11 |
| 04 | Routage inter-VLAN par SVI | 11, 19 |
| 05 | EtherChannel LACP | 13 |
| 06 | Rapid PVST+ et protections | 14, 15 |
| 07 | Routes statiques et route flottante | 19, 21 |
| 08 | Adressage et routage statique IPv6 | 06, 20 |
| 09 | OSPFv2 zone unique | 22 à 25 |
| 10 | DHCP, relais et NAT/PAT | 27, 28 |
| 11 | ACL standard et étendue | 34 |
| 12 | Sécurité L2 : port security, DHCP snooping | 35 |
