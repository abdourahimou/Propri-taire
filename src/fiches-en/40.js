const fr = require('../fiches/40.js');
const tr = require('./_tr');

const nb = (s) => s.replace(/ /g, '\u00A0'); // playbook lines use no-break spaces

module.exports = {
  num: 40,
  domain: '6.0 Automation & Programmability',
  objectives: '6.6',
  title: 'Ansible and Terraform',
  attend: 'Recognise the capabilities of the configuration management tools Ansible and Terraform.',
  essentiel: [
    'Configuration management: the desired state is written in versioned text files (Git), then applied repeatably to many devices. Idempotence: applying again changes nothing once the state is reached.',
    'Ansible (Red Hat): agentless, from a control node, over SSH or APIs; push model. Written in Python; playbooks in YAML.',
    'Ansible building blocks: inventory (hosts and groups), playbook (a list of plays), play (tasks applied to a group), task (a module call, for example <code>cisco.ios.ios_config</code>), variables, Jinja2 templates.',
    'Terraform (HashiCorp): declarative infrastructure as code in HCL; providers (cloud, Meraki, Catalyst Center…). Cycle: <code>init</code>, <code>plan</code>, <code>apply</code>, <code>destroy</code>. A state file records what was created.',
    'Ansible: mostly procedural (task order), focused on device configuration. Terraform: declarative, focused on provisioning resources.',
    'Blueprint v1.1 lists Ansible and Terraform; Puppet and Chef (agents, pull model) are no longer in it.',
  ],
  schema: tr(fr.schema, [
    ['aria:Ansible et Terraform', 'Ansible and Terraform'],
    [nb('- name: Configurer NTP'), nb('- name: Configure NTP')],
    [nb('  hosts: routeurs'), nb('  hosts: routers')],
    [nb('    - name: Serveur NTP'), nb('    - name: NTP server')],
    ['groupe de l\'inventaire', 'inventory group'], ['tâche', 'task'],
    ['nœud de contrôle → SSH → équipements, sans agent', 'control node → SSH → devices, agentless'],
    ['état voulu', 'desired state'], ['aperçu des écarts', 'preview of changes'], ['via le provider', 'through the provider'],
    ['API cloud / contrôleur', 'cloud / controller API'], ['ressources créées', 'resources created'],
    ['fichier d\'état (state) : réel vs voulu', 'state file: actual vs desired'],
  ]),
  caption: 'Left, a play that pushes an NTP server to the routers group. Right, the Terraform cycle: describe, preview, apply.',
  commandes: [
    ['$ ansible-inventory -i hosts.yml --list', 'Shows the inventory', true],
    ['$ ansible-playbook -i hosts.yml ntp.yml --check', 'Dry run, no change', true],
    ['$ ansible-playbook -i hosts.yml ntp.yml', 'Runs the playbook'],
    ['$ terraform init', 'Downloads the providers'],
    ['$ terraform plan', 'Preview of changes', true],
    ['$ terraform apply', 'Applies the desired state'],
    ['$ terraform destroy', 'Removes managed resources'],
  ],
  pieges: [
    'Ansible installs no agent on devices; Puppet and Chef require one.',
    'Ansible playbooks in YAML; Terraform configuration in HCL (.tf files).',
    '<code>terraform plan</code> changes nothing: only <code>apply</code> applies.',
  ],
  qcm: [
    { q: 'Which statement describes Ansible?', o: ['Agent on every device', 'Agentless, over SSH', 'HCL language', 'Pull model'], a: 'B', why: 'Ansible pushes tasks over SSH or APIs from a control node.' },
    { q: 'Which Terraform command shows changes without applying them?', o: ['terraform init', 'terraform apply', 'terraform plan', 'terraform destroy'], a: 'C', why: 'plan compares desired and actual state and lists the differences.' },
    { q: 'In which format is an Ansible playbook written?', o: ['JSON', 'HCL', 'XML', 'YAML'], four: true, a: 'D', why: 'Playbooks and inventories are YAML (or INI for the inventory).' },
  ],
  mnemo: 'Ansible: YAML and SSH, agentless. Terraform: HCL, plan then apply.',
};
