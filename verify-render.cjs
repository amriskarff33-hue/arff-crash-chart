/* Render probe — runs the real app scripts in a Node VM with a minimal DOM
   shim and asserts the rendered HTML for key routes. Dev-only; not shipped. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;

function stubEl(id) {
  return {
    id,
    innerHTML: '',
    textContent: '',
    className: '',
    hidden: false,
    dataset: {},
    style: {},
    _listeners: {},
    addEventListener(type, fn) { (this._listeners[type] = this._listeners[type] || []).push(fn); },
    removeEventListener() {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    querySelector() { return stubEl(id + ':q'); },
    querySelectorAll() { return []; },
    appendChild() {},
    remove() {},
    setAttribute() {},
    getAttribute() { return null; },
    focus() {},
    select() {},
    click() {}
  };
}

const els = {};
const store = new Map();
const listeners = {};

const sandbox = {
  console,
  JSON,
  Math,
  Date,
  setTimeout,
  clearTimeout,
  navigator: {},
  history: { back() {} },
  confirm() { return false; },
  localStorage: {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k)
  },
  addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
  removeEventListener() {},
  scrollTo() {},
  location: { hash: '#/' },
  document: {
    getElementById(id) { return els[id] || (els[id] = stubEl(id)); },
    addEventListener() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
    createElement() { return stubEl('created'); },
    body: stubEl('body'),
    execCommand() { return false; }
  }
};
sandbox.window = sandbox;
sandbox.global = sandbox;
vm.createContext(sandbox);

// index.html script order
const scripts = [
  'js/store.js',
  'js/data/aircraft.js',
  'js/data/scenarios.js',
  'js/data/arff-ref.js',
  'js/data/fleet-extra-a.js',
  'js/data/fleet-extra-b.js',
  'js/data/fleet-extra-c.js',
  'js/data/fleet-extra-d.js',
  'js/data/charts.js',
  'js/data/photos-aircraft.js',
  'js/data/incident-photos.js',
  'js/data/photos.js',
  'js/data/aircraft-detail-photos.js',
  'js/data/helicopters.js',
  'js/data/photos-helicopters.js',
  'js/data/charts-helicopters.js',
  'js/data/heli-scenarios.js',
  'js/data/uav.js',
  'js/data/signals.js',
  'js/art/aircraft.js',
  'js/art/hazard.js',
  'js/art/heli.js',
  'js/app.js'
];

let errors = [];
for (const s of scripts) {
  try {
    vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), sandbox, { filename: s });
  } catch (e) {
    errors.push(s + ': ' + e.message);
  }
}

// home already rendered at boot (render() runs on load)
function route(hash) {
  sandbox.location.hash = hash;
  (listeners.hashchange || []).forEach((fn) => fn());
  return els.view.innerHTML;
}

const checks = [
  ['home', '#/', ['Find an aircraft', 'Browse all 40 aircraft types', 'Helicopters', 'UAV &amp; drones', 'Signals &amp; comms', '40 TYPES · 9 MAKERS']],
  ['types', '#/types', ['Aircraft types', 'rows--group', 'row--maker', '40 aircraft']],
  ['helis', '#/helis', ['pagehead', 'Helicopters', 'Robinson R44', 'Sikorsky S-92', 'DRAFT', 'h225']],
  ['h145', '#/h/h145', ['H145', 'Rotor diameter', 'keep-out', 'Helicopter incident', 'Li-ion', 'heli-art']],
  ['uav', '#/uav', ['UAV &amp; drones', 'thermal runaway', 'Classes by mass', 'keep-out']],
  ['signals', '#/signals', ['Signals &amp; communications', 'marshaller hand signals', 'ATC light-gun', 'Emergency stop', 'roger', 'sigcard__fig', 'ARFF hand signals', 'The six that matter most', 'SERVICING']],
  ['heliScenarioList', '#/h/h145', ['Emergency situations', 'Main rotor strike', 'Tail rotor failure', 'Ditching / landing on water', 'TYPE']],
  ['heliScenarioCard', '#/h/h145/s/battery', ['TYPE-SPECIFIC', 'Lithium-ion', 'Cool the pack continuously', 'Previous', 'Next']],
  ['heliVariant', '#/h/aw139/s/ditching', ['offshore-configured', 'TYPE-SPECIFIC', 'Float bags deploy explosively']]
];

let fail = 0;
for (const [name, hash, marks] of checks) {
  const html = route(hash);
  const missing = marks.filter((m) => !html.includes(m));
  const bad = html.includes('Not found') && !html.includes('pagehead');
  const ok = missing.length === 0 && !bad;
  if (!ok) fail++;
  console.log((ok ? 'PASS ' : 'FAIL ') + name.padEnd(9) + (missing.length ? 'missing: ' + missing.join(' | ') : ''));
}

// prove the merged fleet list on the types page: 9 maker group headers, 40 type rows under them
const typesPage = route('#/types');
const makers = (typesPage.match(/row--maker/g) || []).length;
const typeRows = (typesPage.match(/href="#\/a\//g) || []).length;
console.log('types merged list: maker groups =', makers, '(expect 9), type rows =', typeRows, '(expect 40)');
if (makers !== 9 || typeRows !== 40) { fail++; console.log('FAIL types list counts'); }

// heli count proof
const helis = route('#/helis');
console.log('heli rows in #/helis =', (helis.match(/href="#\/h\//g) || []).length, '(expect 10)');
if ((helis.match(/href="#\/h\//g) || []).length !== 10) { fail++; console.log('FAIL heli count'); }

// helicopter scenarios: 8 rows on every type page + figure count on signals
const hpage = route('#/h/h145');
const scnRows = (hpage.match(/href="#\/h\/h145\/s\//g) || []).length;
console.log('heli scenario rows on #/h/h145 =', scnRows, '(expect 8)');
if (scnRows !== 8) { fail++; console.log('FAIL heli scenario count'); }
// helicopter photos + ground rescue booklet pages must all exist on disk
const heliIds = sandbox.HELI_AIRCRAFT.map((h) => h.id);
let missingHeli = [];
let photoN = 0, chartN = 0;
for (const id of heliIds) {
  const html = route('#/h/' + id);
  const refs = [...html.matchAll(/src="((?:assets\/helicopter-photos|assets\/charts\/helis)\/[^"]+)"/g)].map((m) => m[1]);
  if (/The helicopter/.test(html)) photoN++;
  if (/chartgrid/.test(html)) chartN++;
  for (const r of refs) if (!fs.existsSync(path.join(ROOT, r))) missingHeli.push(id + ':' + r);
  const pend = /Awaiting source \/ SME/.test(html);
  if (!pend && !/chartgrid/.test(html)) missingHeli.push(id + ':no chart and no pending note');
}
console.log('heli types =', heliIds.length, '| with photo =', photoN, '| with chart pages =', chartN,
  '| pending note =', heliIds.length - chartN);
console.log('missing heli image refs =', missingHeli.length, missingHeli.slice(0, 5).join(' '));
if (missingHeli.length || photoN !== 10 || chartN !== 5) { fail++; console.log('FAIL heli photos/charts'); }

const sigPage = route('#/signals');
const figN = (sigPage.match(/class="sigcard__fig"/g) || []).length;
const prioN = (sigPage.match(/class="sigprio__fig"/g) || []).length;
const missingImgs = [...sigPage.matchAll(/src="(assets\/photos\/signals\/[^"]+)"/g)]
  .map((m) => m[1]).filter((p) => !fs.existsSync(path.join(ROOT, p)));
console.log('signal cards =', figN, '(expect 40: 35 pilot + 5 ARFF); priority strip =', prioN, '(expect 6)');
if (figN !== 40 || prioN !== 6) { fail++; console.log('FAIL signal card count'); }
console.log('missing signal image files =', missingImgs.length, missingImgs.join(' '));
if (missingImgs.length) { fail++; console.log('FAIL missing signal images'); }

if (errors.length) { fail++; console.log('SCRIPT ERRORS:'); errors.forEach((e) => console.log('  ' + e)); }
console.log(fail === 0 ? 'ALL PROBES PASS' : fail + ' PROBE(S) FAILED');
process.exit(fail === 0 ? 0 : 1);