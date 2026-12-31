const fr = require('../fiches/37.js');
const tr = require('./_tr');

module.exports = {
  num: 37,
  domain: '6.0 Automation & Programmability',
  objectives: '6.1 · 6.2 · 6.4',
  title: 'Automation, controllers and AI',
  attend: 'Explain how automation affects network management, compare traditional and controller-based networking, and explain generative AI, predictive AI and machine learning in network operations.',
  essentiel: [
    'Traditional management: device-by-device configuration in the CLI. Consequences: typing errors, configuration drift, slow deployments, incomplete documentation.',
    'Automation: configurations generated from templates and data (infrastructure as code), deployed at scale, verified, reversible, versioned. Gains: consistency, speed, traceability.',
    'Controller-based network: central view, policy defined once then translated and pushed through APIs to the devices (Catalyst Center, Meraki Dashboard, SD-WAN Manager).',
    'Predictive AI: models trained on history (telemetry, logs) to set baselines, detect anomalies and forecast failures and congestion.',
    'Generative AI: produces content (configuration, script, incident summary, natural-language answer). Its output can be plausible and wrong: review and test before applying.',
    'Machine learning: supervised (labelled data, for example classifying traffic), unsupervised (clustering, anomalies), reinforcement (trial and reward). AIOps: these techniques applied to operations.',
  ],
  schema: tr(fr.schema, [
    ['aria:Automatisation et IA', 'Automation and AI'],
    ['TRADITIONNEL', 'TRADITIONAL'], ['CLI, un par un', 'CLI, one by one'], ['À CONTRÔLEUR', 'CONTROLLER-BASED'], ['politique', 'policy'],
    ['Contrôleur', 'Controller'], ['Télémétrie, logs', 'Telemetry, logs'], ['Modèle (ML)', 'Model (ML)'],
    ['Prédiction, anomalie', 'Prediction, anomaly'], ['Action validée', 'Approved action'],
    ['apprend sur l\'historique', 'learns from history'], ['l\'humain relit et décide', 'a human reviews and decides'],
  ]),
  caption: 'Top, the operator configures each device, or states a policy that the controller deploys. Bottom, an AI chain applied to operations.',
  commandes: [
    ['R1(config)# netconf-yang', 'Enables NETCONF (TCP 830)'],
    ['R1(config)# ip http secure-server', 'HTTPS server, needed for RESTCONF'],
    ['R1(config)# restconf', 'Enables RESTCONF'],
    ['R1# show netconf-yang sessions', 'Open NETCONF sessions', true],
    ['R1# show platform software yang-management process', 'YANG model processes', true],
    ['R1# show archive config differences', 'Running vs startup drift', true],
  ],
  pieges: [
    'A configuration written by generative AI must be reviewed and tested: it can be plausible and wrong.',
    'With a controller such as Catalyst Center, devices keep their routing protocols; the controller centralises configuration, policy and monitoring.',
    'Predictive: anticipates from history. Generative: creates new content.',
  ],
  qcm: [
    { q: 'What is the main benefit of network automation?', o: ['No more monitoring needed', 'Consistent, repeatable configurations', 'CLI made unusable', 'Faster links'], a: 'B', why: 'The same templates produce the same configurations, without typing errors.' },
    { q: 'A tool analyses telemetry and warns that a link will saturate in three days. Which type of AI?', o: ['Generative', 'Static rule', 'Predictive', 'None'], four: true, a: 'C', why: 'Forecasting a future state from history is predictive AI.' },
    { q: 'In a controller-based network, how is a policy applied?', o: ['CLI on each device', 'Through SNMP traps', 'Manual TFTP copy', 'Defined on the controller, pushed by API'], a: 'D', why: 'The controller translates the intent and configures devices through its southbound APIs.' },
  ],
  mnemo: 'Predictive forecasts, generative writes; a human approves.',
};
