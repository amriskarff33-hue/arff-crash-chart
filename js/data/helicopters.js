/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   Helicopters module (training reference)
   -------------------------------------------------------------------------
   Handled separately from the 40 fixed-wing types: helicopter incidents
   have their own approach rules (rotors, downhill side, ADELT, float bags)
   and the shared response card in HELI_COMMON is the anchor point.

   Figures are approximate, published public figures — treat as pre-planning
   numbers and verify against the type data sheet / SME before use in anger.
   Sources: IFTC "FFR — Incidents involving Helicopters" (2005) for the
   common tactics; manufacturer public data for dimensions/weights.
   ========================================================================= */

var HELI_COMMON = {
  id: 'heli-common',
  title: 'Helicopter incident — common response',
  role: 'Apply to any helicopter incident until the type card overrides it.',
  lines: [
    'Isolate the fuselage from any fuel fire immediately — cover every fuel spill with aspirated foam and maintain the blanket for the whole incident.',
    'Rotors still turning: approach crouched and low, in full view of the pilot, and follow the pilot\u2019s directions. Keep tools below waist level, chinstraps secure. The blades sag as they slow — head height is not clear.',
    'Approach from the downhill side; never approach or leave from the uphill side. Avoid engine intakes and exhaust efflux areas.',
    'Knock down with appliance monitors first, then switch to charged aspirated handlines. Keep charged guard lines at the cabin and never cut water to lines working inside the aircraft.',
    'Rescue from the cabin and cockpit is simultaneous with fire control; move evacuees upwind.',
    'Float bags / ADELT: a direct jet of water can deploy them — do not stand beside wheel hubs, and protect them from monitor spray.',
    'Military helicopters: approach at a 45\u00B0 angle from the front or rear — never directly from the front or rear (weapons).',
    'Magnesium parts burn violently, react with water, and need D-class powder; water spray cools unaffected parts. Full PPE, visors down. Carbon-fibre composites generally resist ignition.',
    'Do not slam cabin doors; let them close gently.'
  ],
  source: 'IFTC FFR — Incidents involving Helicopters (2005); with ICAO Heliport Manual context. Paraphrased training doctrine \u2014 verify against station SOP.'
};

var HELI_AIRCRAFT = [
  {
    id: 'r44',
    name: 'Robinson R44',
    maker: 'Robinson',
    icao: 'R44',
    family: 'Raven II / Clipper',
    role: 'Light piston — training, tourism, private',
    crew: 1, pax: 3,
    rotor: 10.1, blades: 2, tail: 'tail rotor',
    gear: 'Skids',
    engines: '1 \u00D7 Lycoming IO-540 piston (AvGas 100LL)',
    fuel: { type: 'AvGas 100LL', l: '\u2248155 L usable' },
    mtoW: '\u22481100 kg', length: '\u224810 m (rotors)', height: '\u22483.3 m',
    exits: 'Two skid-door openings, one per side \u2014 small cabin.',
    battery: 'Lead-acid behind cabin (check type data).',
    hazards: [
      'AvGas \u2014 explosive vapours pool low',
      'Two-blade teetering rotor \u2014 blade float when shut down',
      'Light construction \u2014 rollover likely'
    ],
    notes: ['Common Cape Town training / scenic type.', 'Small cabin: entry via both side doors; cut tools for extrication.'],
    source: 'Manufacturer public data \u2014 \u2248; await SME type check.'
  },
  {
    id: 'b206',
    name: 'Bell 206 (JetRanger / LongRanger)',
    maker: 'Bell',
    icao: 'B06',
    family: 'JetRanger III',
    role: 'Light turbine — tourism, utility, police',
    crew: 1, pax: 6,
    rotor: 11.28, blades: 2, tail: 'tail rotor',
    gear: 'Skids',
    engines: '1 \u00D7 Allison 250-C20 turboshaft (Jet A-1)',
    fuel: { type: 'Jet A-1', l: '419 L (ICAO, 206L4)' },
    mtoW: '2,064 kg (206L4, ICAO)', length: '10.13 m fuselage (ICAO) \u2014 \u224812 m over rotors', height: '\u22482.9 m',
    exits: 'Two forward doors + two clamshell rear doors (aft cowling area).',
    battery: 'Lead-acid (check type data).',
    hazards: ['Blade float on two-blade rotor when shut down', 'Low-riding skids \u2014 entry level near ground'],
    notes: ['Rear clamshell doors give a large access for rescue.', 'Pod-and-boom layout: fuel under floor forward of the mast.'],
    source: 'Manufacturer public data \u2014 \u2248; await SME type check.'
  },
  {
    id: 'h125',
    name: 'Airbus H125 / AS350 (Squirrel)',
    maker: 'Airbus Helicopters',
    icao: 'AS50',
    family: 'H125 / AS350 B3e',
    role: 'Light turbine — tourism, utility, agricultural support',
    crew: 1, pax: 7,
    rotor: 10.69, blades: 3, tail: 'tail rotor',
    gear: 'Skids',
    engines: '1 \u00D7 Turbomeca Arriel 2D turboshaft (Jet A-1)',
    fuel: { type: 'Jet A-1', l: '541 L standard (ICAO / Airbus GRB) \u2014 plus optional auxiliary tank' },
    mtoW: '2,250 kg (ICAO / Airbus GRB)', length: '10.93 m fuselage (ICAO) \u2014 \u224813.0 m over rotors', height: '\u22483.4 m',
    exits: 'Two forward crew/pax doors, two rear cargo-clamshell doors.',
    battery: 'Li-ion main battery on current builds \u2014 thermal-runaway risk on fire.',
    hazards: [
      'Li-ion battery \u2014 treat fire as thermal runaway',
      'Composites in blades and cowlings',
      'Skid-mounted \u2014 limited ground clearance'
    ],
    notes: ['Very common Cape Town scenic/utility type.', 'Starflex rotor head; blades can be folded.'],
    source: 'Manufacturer public data \u2014 \u2248; await SME type check.'
  },
  {
    id: 'h130',
    name: 'Airbus H130 (EC130)',
    maker: 'Airbus Helicopters',
    icao: 'H130',
    family: 'H130 T2',
    role: 'Light turbine — tourism (quiet cabin, fenestron)',
    crew: 1, pax: 7,
    rotor: 10.69, blades: 3, tail: 'Fenestron (ducted)',
    gear: 'Skids',
    engines: '1 \u00D7 Turbomeca Arriel 2D turboshaft (Jet A-1)',
    fuel: { type: 'Jet A-1', l: '541 L (ICAO / Airbus GRB)' },
    mtoW: '2,500 kg (ICAO / Airbus GRB)', length: '10.68 m fuselage (ICAO) \u2014 \u224812.9 m over rotors', height: '\u22483.3 m',
    exits: 'Left front pilot door; two right cabin doors; baggage on right.',
    battery: 'Li-ion main battery on current builds.',
    hazards: ['Fenestron duct \u2014 enclosed tail rotor still a hazard zone', 'Skids \u2014 low clearance'],
    notes: ['Two right-side doors are the primary cabin access.', 'Fenestron barely protrudes \u2014 tail zone tighter than it looks.'],
    source: 'Manufacturer public data \u2014 \u2248; await SME type check.'
  },
  {
    id: 'h145',
    name: 'Airbus H145 (BK117 / EC145)',
    maker: 'Airbus Helicopters',
    icao: 'H145',
    family: 'H145 / BK117 D-2',
    role: 'Medium twin — HEMS, SAR, parapublic',
    crew: 2, pax: 9,
    rotor: 11.0, blades: 4, tail: 'tail rotor',
    gear: 'Skids',
    engines: '2 \u00D7 Turbomeca Arriel 2E turboshafts (Jet A-1)',
    fuel: { type: 'Jet A-1', l: '757 L (ICAO / Airbus GRB)' },
    mtoW: '3,585 kg (ICAO / Airbus GRB)', length: '13.0 m fuselage (ICAO) \u2014 \u224813.1 m over rotors', height: '\u22484.0 m',
    exits: 'Two front doors, sliding side doors both sides, rear clamshells.',
    battery: 'Li-ion main battery \u2014 plan for thermal runaway on fire.',
    hazards: ['Li-ion battery', 'Tall cabin on skids \u2014 ladders/step for entry', 'Composite blades'],
    notes: ['Primary South African HEMS platform \u2014 expect litter/crew configs.', 'Sliding doors give wide side access.'],
    source: 'Manufacturer public data \u2014 \u2248; await SME type check.'
  },
  {
    id: 'aw109',
    name: 'Leonardo AW109',
    maker: 'Leonardo',
    icao: 'A109',
    family: 'AW109 GrandNew / Power',
    role: 'Light twin turbine — VIP, police, EMS',
    crew: 2, pax: 6,
    rotor: 10.8, blades: 4, tail: 'tail rotor',
    gear: 'Retractable wheels',
    engines: '2 \u00D7 Pratt & Whitney PW207C turboshafts (Jet A-1)',
    fuel: { type: 'Jet A-1', l: '\u2248640 L' },
    mtoW: '\u22483175 kg', length: '\u224813.1 m (rotors)', height: '\u22483.5 m',
    exits: 'Cockpit doors both sides, large sliding cabin doors both sides.',
    battery: 'Lead-acid / Li-ion by build \u2014 check type data.',
    hazards: ['Retractable gear \u2014 collapsed or partially extended on hard landing', 'Low tail-rotor ground clearance'],
    notes: ['Sliding cabin doors are the main rescue access.', 'Wheels: chock/immobilise before working inside.'],
    source: 'Manufacturer public data \u2014 \u2248; await SME type check.'
  },
  {
    id: 'aw139',
    name: 'Leonardo AW139',
    maker: 'Leonardo',
    icao: 'A139',
    family: 'AW139',
    role: 'Medium twin — SAR/offshore, VIP, parapublic',
    crew: 2, pax: 15,
    rotor: 13.8, blades: 5, tail: 'tail rotor',
    gear: 'Retractable wheels',
    engines: '2 \u00D7 Pratt & Whitney PT6C-67C turboshafts (Jet A-1)',
    fuel: { type: 'Jet A-1', l: '2,063 L (ICAO)' },
    mtoW: '6,400 kg (ICAO)', length: '\u224816.7 m (rotors)', height: '\u22485.0 m',
    exits: 'Two cockpit doors, two sliding cabin doors, rear cabin door/clamshell.',
    battery: 'Li-ion or lead-acid by build \u2014 check type data.',
    hazards: ['Large rotor disc \u2014 generous keep-out', 'SAR fit \u2014 hoist, floats on offshore builds', 'Heavy \u2014 rollover needs stabilising'],
    notes: ['Widely used for offshore & SAR in the region.', 'Float-equipped: avoid direct water on float actuators.'],
    source: 'Manufacturer public data \u2014 \u2248; await SME type check.'
  },
  {
    id: 'b412',
    name: 'Bell 412',
    maker: 'Bell',
    icao: 'B412',
    family: '412EP',
    role: 'Medium twin — SAR, fire, utility',
    crew: 2, pax: 14,
    rotor: 14.0, blades: 4, tail: 'tail rotor',
    gear: 'Wheels',
    engines: '2 \u00D7 Pratt & Whitney PT6T-3D Twin-Pac turboshafts (Jet A-1)',
    fuel: { type: 'Jet A-1', l: '1,251 L (ICAO)' },
    mtoW: '5,398 kg (ICAO)', length: '12.74 m fuselage (ICAO) \u2014 \u224817.1 m over rotors', height: '\u22484.6 m',
    exits: 'Cockpit doors, sliding cabin doors both sides.',
    battery: 'Lead-acid (check type data).',
    hazards: ['Large disc, slow blades \u2014 keep-out discipline', 'Fire-bucket / Bambi fit on fire role \u2014 underslung gear'],
    notes: ['Common aerial firefighting support type in SA.', 'Underslung cargo/bucket: keep clear of hook area.'],
    source: 'Manufacturer public data \u2014 \u2248; await SME type check.'
  },
  {
    id: 'h225',
    name: 'Airbus H225 (AS332 / EC225 Super Puma)',
    maker: 'Airbus Helicopters',
    icao: 'H225',
    family: 'H225 / EC225LP',
    role: 'Heavy twin — offshore oil & gas, SAR',
    crew: 2, pax: 24,
    rotor: 16.2, blades: 5, tail: 'tail rotor',
    gear: 'Retractable wheels',
    engines: '2 \u00D7 Safran Makila 2A1 turboshafts (Jet A-1)',
    fuel: { type: 'Jet A-1', l: '2,539 L (ICAO)' },
    mtoW: '11,200 kg (ICAO)', length: '\u224819.6 m (rotors)', height: '\u22485.0 m',
    exits: 'Two cockpit doors, two large sliding cabin doors, rear cargo door.',
    battery: 'Battery types vary by build \u2014 check type data.',
    hazards: ['Very large rotor disc \u2014 wide keep-out', 'Offshore fits \u2014 float bags, life-rafts', 'Heavy \u2014 wreckage stabilisation and cutting plan needed'],
    notes: ['Offshore passenger transport \u2014 expect immersion-suit pax and survival gear.', 'Sliding doors + rear cargo door give multiple access points.'],
    source: 'Manufacturer public data \u2014 \u2248; await SME type check.'
  },
  {
    id: 's92',
    name: 'Sikorsky S-92',
    maker: 'Sikorsky',
    icao: 'S92',
    family: 'S-92A',
    role: 'Heavy twin — offshore, SAR, VIP',
    crew: 2, pax: 19,
    rotor: 17.1, blades: 4, tail: 'tail rotor',
    gear: 'Retractable wheels',
    engines: '2 \u00D7 GE CT7-8A turboshafts (Jet A-1)',
    fuel: { type: 'Jet A-1', l: '2,877 L (ICAO)' },
    mtoW: '12,837 kg (ICAO)', length: '\u224820.9 m (rotors)', height: '\u22485.5 m',
    exits: 'Two cockpit doors, two large sliding cabin doors, rear cargo door, overwing-type cabin windows.',
    battery: 'Li-ion auxiliary / lead-acid mix by build \u2014 check type data.',
    hazards: ['Largest rotor disc here \u2014 respect the keep-out', 'Offshore \u2014 float gear and rafts', 'High cabin \u2014 entry needs steps/ladders'],
    notes: ['Offshore/SAR heavy lifter.', 'Rotor head high \u2014 tail rotor substantial; keep clear.'],
    source: 'Manufacturer public data \u2014 \u2248; await SME type check.'
  }
];

/* ── Derived helpers ───────────────────────────────────────────────────── */

function heliById(id) {
  return HELI_AIRCRAFT.find((h) => h.id === id) || null;
}

function heliByMaker(maker) {
  return HELI_AIRCRAFT.filter((h) => h.maker === maker);
}

function heliMakers() {
  const seen = [];
  HELI_AIRCRAFT.forEach((h) => {
    if (seen.indexOf(h.maker) === -1) seen.push(h.maker);
  });
  return seen;
}