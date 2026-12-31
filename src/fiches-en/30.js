const fr = require('../fiches/30.js');
const tr = require('./_tr');

module.exports = {
  num: 30,
  domain: '4.0 IP Services',
  objectives: '4.7',
  title: 'QoS per-hop behaviour',
  attend: 'Explain the QoS per-hop behaviour (PHB): classification, marking, queuing, congestion, policing and shaping.',
  essentiel: [
    'Voice: at most 150 ms one-way latency, 30 ms jitter and 1 % loss, low and steady bandwidth. Interactive video: similar limits, more bandwidth. Data: tolerant.',
    'Classification: identify traffic (ACL, NBAR, received marking). Marking: write a value into the header; CoS (3 PCP bits of 802.1Q, layer 2), DSCP (6 bits of the IP header, layer 3).',
    'Common DSCP: EF (46) for voice, AF41 (34) for interactive video, CS6 (48) for network control, 0 (best effort). AFxy: x = class (1 to 4), y = drop probability (1 to 3).',
    'Trust boundary: the point from which markings are accepted, ideally the IP phone or the access port.',
    'Congestion: CBWFQ guarantees bandwidth per class; LLQ adds a strict priority queue for voice. WRED drops early and at random to avoid saturation and TCP global synchronisation.',
    'Policing: drops or re-marks the excess, inbound or outbound. Shaping: queues the excess and delays it, outbound only.',
  ],
  schema: tr(fr.schema, [
    ['aria:QoS : chaîne et limitation', 'QoS: chain and rate limiting'],
    ['Classifier', 'Classify'], ['Marquer', 'Mark'], ['Files', 'Queues'], ['ACL, NBAR, DSCP reçu', 'ACL, NBAR, received DSCP'],
    ['LLQ · voix EF', 'LLQ · voice EF'], ['CBWFQ · vidéo AF41', 'CBWFQ · video AF41'], ['CBWFQ · défaut', 'CBWFQ · default'],
    ['sortie', 'egress'], ['ordonnanceur : LLQ servie en premier', 'scheduler: LLQ served first'], ['débit contractuel', 'contracted rate'],
    ['excédent rejeté (ou re-marqué)', 'excess dropped (or re-marked)'], ['excédent mis en file, puis émis plus tard', 'excess queued, sent later'],
  ]),
  caption: 'Top, how one device handles a packet. Bottom, the same traffic (grey) limited by a policer and by a shaper (black).',
  commandes: [
    ['R1(config)# class-map match-any VOICE', 'Defines class VOICE'],
    ['R1(config-cmap)# match dscp ef', 'Match: DSCP EF'],
    ['R1(config)# policy-map WAN-OUT', 'Creates the policy'],
    ['R1(config-pmap)# class VOICE', 'Selects the class'],
    ['R1(config-pmap-c)# priority percent 20', 'LLQ: priority queue, 20 %'],
    ['R1(config-pmap-c)# bandwidth percent 30', 'CBWFQ, under another class'],
    ['R1(config-if)# service-policy output WAN-OUT', 'Applies outbound'],
    ['R1# show policy-map interface g0/0/0', 'Counters per class', true],
  ],
  pieges: [
    'Policing drops, shaping delays. Shaping applies outbound only.',
    'CoS lives in the 802.1Q tag and is lost when routed; DSCP travels in the IP header.',
    'AF43 is not higher priority than AF41: the second digit means a higher drop probability.',
  ],
  qcm: [
    { q: 'Which DSCP value is recommended for voice?', o: ['AF41', 'CS6', 'EF', 'AF11'], four: true, a: 'C', why: 'EF (46): expedited forwarding, for voice.' },
    { q: 'Which mechanism queues the excess to smooth the rate?', o: ['Policing', 'Shaping', 'WRED', 'NBAR'], four: true, a: 'B', why: 'A shaper delays; a policer drops or re-marks.' },
    { q: 'Which tool adds a strict priority queue to CBWFQ?', o: ['WRED', 'FIFO', 'NBAR', 'LLQ'], four: true, a: 'D', why: 'LLQ = CBWFQ + a priority queue, capped so other classes are not starved.' },
  ],
  mnemo: 'The policer cuts, the shaper makes you wait.',
};
