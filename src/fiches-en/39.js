const fr = require('../fiches/39.js');
const tr = require('./_tr');

module.exports = {
  num: 39,
  domain: '6.0 Automation & Programmability',
  objectives: '6.5 · 6.7',
  title: 'REST APIs and JSON',
  attend: 'Describe characteristics of REST-based APIs (authentication, CRUD, HTTP verbs, data encoding) and recognise the components of JSON-encoded data.',
  essentiel: [
    'REST: stateless client-server architecture (each request carries everything needed), over HTTP or HTTPS; resources identified by URIs; responses may be cached.',
    'CRUD and HTTP verbs: Create = POST, Read = GET, Update = PUT (replace) or PATCH (partial change), Delete = DELETE.',
    'Status codes: 2xx success (200 OK, 201 Created, 204 No Content), 3xx redirection, 4xx client error (400, 401 Unauthorized, 403 Forbidden, 404 Not Found), 5xx server error.',
    'Authentication: Basic (user name and password Base64-encoded, HTTPS only), API key, token (bearer token), OAuth.',
    'Encoding: JSON, XML or YAML. <code>Content-Type</code> header: format sent; <code>Accept</code>: format expected in the response.',
    'JSON: object <code>{ }</code> of <code>"key": value</code> pairs separated by commas; array <code>[ ]</code>; values: string in double quotes, number, <code>true</code> / <code>false</code>, <code>null</code>, object, array. No trailing comma, no comments.',
  ],
  schema: tr(fr.schema, [
    ['aria:Requête REST et réponse JSON', 'REST request and JSON response'],
    ['objet { }', 'object { }'], ['clé : chaîne', 'key: string'], ['valeur booléenne', 'boolean value'], ['tableau [ ]', 'array [ ]'],
  ]),
  caption: 'Reading (GET) an interface through RESTCONF; the router answers 200 OK with a JSON document that follows the ietf-interfaces YANG model.',
  commandes: [
    ['$ curl -X GET https://192.0.2.10/restconf/data/ietf-interfaces:interfaces', 'Read: gets the interfaces'],
    ['$ curl -X POST … -d @vlan.json', 'Create: new resource'],
    ['$ curl -X PUT … -d @intf.json', 'Update: replaces the resource'],
    ['$ curl -X PATCH … -d @desc.json', 'Partial update'],
    ['$ curl -X DELETE …', 'Delete'],
    ['$ curl -u admin:Lab-Pass …', 'Basic authentication'],
    ['$ curl -H "Accept: application/yang-data+json" …', 'Expected response format'],
    ['$ python3 -m json.tool response.json', 'Validates and indents JSON', true],
  ],
  pieges: [
    'PUT replaces the whole resource; PATCH changes only the fields sent.',
    '401: authentication missing or invalid. 403: identity known, access refused.',
    'JSON: double quotes required, no comma after the last item, true and false in lower case.',
  ],
  qcm: [
    { q: 'Which HTTP verb matches the CRUD Create operation?', o: ['GET', 'POST', 'PATCH', 'DELETE'], four: true, a: 'B', why: 'Create = POST; Read = GET; Update = PUT or PATCH; Delete = DELETE.' },
    { q: 'Which code does the API return when the requested resource does not exist?', o: ['200', '401', '404', '500'], four: true, a: 'C', why: '404 Not Found: client-side error on the requested URI.' },
    { q: 'Which JSON document is valid?', o: ['<code>{\'vlan\': 10}</code>', '<code>{"vlan": 10, "name": "VOICE",}</code>', '<code>{"vlan": 10, "active": true}</code>', '<code>{vlan: 10}</code>'], a: 'C', why: 'A: single quotes; B: trailing comma; D: unquoted key.' },
  ],
  mnemo: 'CRUD = POST, GET, PUT or PATCH, DELETE.',
};
