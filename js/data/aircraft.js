/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   AIRCRAFT DATA
   -------------------------------------------------------------------------
   One record per aircraft type carried by the app. Twenty types, chosen to
   cover the aircraft a busy international fire station actually sees.

   ── Where these numbers come from ─────────────────────────────────────────
   Values are taken from manufacturer airport planning documents, type
   certificate data sheets and manufacturer fact sheets, all of which are
   archived under .research/acaps in the parent project. Every record names
   its sources and carries a caveat list where a figure is derived rather
   than published, or where two official sources disagree.

   ── The draft rule ────────────────────────────────────────────────────────
   `smeChecked: false` means no subject matter expert has yet signed the
   record off. The UI renders an unmissable DRAFT banner on anything that is
   not checked, so unreviewed text can never be mistaken for an approved SOP.
   Nothing in this file should be treated as an operating instruction until
   that flag is cleared by a qualified ARFF instructor.

   ── Category rule (ICAO Annex 14 Vol I, Table 9-1) ────────────────────────
   The aerodrome / aircraft RFFS category is set by overall length AND
   maximum fuselage width, taking whichever yields the HIGHER category:

       Cat 1  L <  9 m   width 2 m      Cat 6  28 <= L < 39 m   width 5 m
       Cat 2  9 <= L < 12 m  width 2 m  Cat 7  39 <= L < 49 m   width 5 m
       Cat 3  12 <= L < 18 m width 3 m  Cat 8  49 <= L < 61 m   width 7 m
       Cat 4  18 <= L < 24 m width 4 m  Cat 9  61 <= L < 76 m   width 7 m
       Cat 5  24 <= L < 28 m width 4 m  Cat 10 76 <= L < 90 m   width 8 m

   The width limb is not decoration: the A380 is 72.72 m, which is Cat 9 by
   length, but its 7.14 m fuselage exceeds the Cat 9 limit of 7 m, so it is
   Cat 10. `arff.icaoCat` below is the resolved category; `arff.icaoWhy`
   records which limb bound it.

   FAA Part 139.315 index, by overall length:
       A  < 90 ft      B  90 to < 126 ft   C  126 to < 159 ft
       D  159 to < 200 ft                  E  >= 200 ft
   ========================================================================= */

/* Declared with `var` so the classic scripts can reach it off `window` as
   well as by its bare name. A top-level `const` would be lexically global
   but would not become a window property, which app.js relies on. */
var ARFF_AIRCRAFT = [

  /* ── AIRBUS ─────────────────────────────────────────────────────────── */
  {
    id: 'a319',
    name: 'A319-100',
    icao: 'A319',
    maker: 'Airbus',
    family: 'A320 family',
    artKey: 'narrowTwin',
    engines: { count: 2, type: 'Jet', models: 'CFM56-5B or IAE V2500-A5' },
    specs: { paxMax: 156, paxTypical: 124, cockpitCrew: 2, cabinCrew: 3, aisles: 1 },
    fuel: {
      litres: 24210, usgal: 6396,
      note: 'Standard tank fit. Additional centre tanks raise this on some airframes.'
    },
    dims: { lengthM: 33.84, spanM: 35.80, heightM: 11.76, widthM: 3.95, wheelbaseM: 11.04, trackM: 7.59 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: {
      total: 8, overwing: 4,
      notes: 'Four floor-level Type C doors (1 fwd / 1 aft per side) plus four Type III overwing exits. Overwing exits are the practical route for a wheel well or wing area fire.'
    },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 33.84 m (28–39 m band)' },
    systems: {
      apu: 'Tail cone, aft of pressure bulkhead',
      batteries: 'Main and APU lead-acid / Ni-Cd (fit dependent)',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire handles, one per engine'
    },
    smeChecked: false,
    sources: [
      'Airbus A319 Airport Planning Document',
      'Airbus ARFF category chart, ICAO & FAA airfield categories'
    ],
    caveats: []
  },
  {
    id: 'a320neo',
    name: 'A320neo',
    icao: 'A20N',
    maker: 'Airbus',
    family: 'A320 family',
    artKey: 'narrowTwin',
    engines: { count: 2, type: 'Jet', models: 'CFM LEAP-1A or Pratt & Whitney PW1100G' },
    specs: { paxMax: 194, paxTypical: 165, cockpitCrew: 2, cabinCrew: 4, aisles: 1 },
    fuel: { litres: 26730, usgal: 7061, note: 'Standard tank fit.' },
    dims: { lengthM: 37.57, spanM: 35.80, heightM: 11.76, widthM: 3.95, wheelbaseM: 12.64, trackM: 7.59 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: {
      total: 8, overwing: 4,
      notes: 'Same door / overwing pattern as the A319 but on a longer fuselage. Overwing exits sit close to the engine nacelles — approach upwind of the affected side.'
    },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 37.57 m (28–39 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Dual main batteries; check fit for lithium type',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Airbus A320 Family Airport Planning Document', 'Airbus ARFF category chart'],
    caveats: []
  },
  {
    id: 'a321neo',
    name: 'A321neo',
    icao: 'A21N',
    maker: 'Airbus',
    family: 'A320 family',
    artKey: 'narrowTwin',
    engines: { count: 2, type: 'Jet', models: 'CFM LEAP-1A or Pratt & Whitney PW1100G' },
    specs: { paxMax: 244, paxTypical: 200, cockpitCrew: 2, cabinCrew: 5, aisles: 1 },
    fuel: { litres: 32940, usgal: 8700, note: 'Standard tank fit; the long fuselage carries large tanks.' },
    dims: { lengthM: 44.51, spanM: 35.80, heightM: 11.76, widthM: 3.95, wheelbaseM: 16.90, trackM: 7.59 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: {
      total: 8, overwing: 4,
      notes: 'Two certified layouts. Classic: eight Type C doors. ACF / LR: six Type C doors plus four Type III+ overwing exits. Confirm which layout you are facing — it changes the evacuation and access route.'
    },
    arff: { icaoCat: 7, faaIndex: 'C', icaoWhy: 'length 44.51 m (39–49 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Dual main batteries; check fit for lithium type',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Airbus A321 Airport Planning Document', 'Airbus ARFF category chart'],
    caveats: ['Two door configurations exist; always confirm the aircraft layout before committing crews.']
  },
  {
    id: 'a330',
    name: 'A330-300',
    icao: 'A333',
    maker: 'Airbus',
    family: 'A330 / A340',
    artKey: 'wideTwin',
    engines: { count: 2, type: 'Jet', models: 'Rolls-Royce Trent 700 / GE CF6 / PW4000' },
    specs: { paxMax: 440, paxTypical: 277, cockpitCrew: 2, cabinCrew: 8, aisles: 2 },
    fuel: { litres: 97530, usgal: 25765, note: 'Standard tank fit.' },
    dims: { lengthM: 63.69, spanM: 60.30, heightM: 16.83, widthM: 5.64, wheelbaseM: 25.36, trackM: 10.69 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable, 8 main wheels' },
    exits: {
      total: 8, overwing: 0,
      notes: 'Four Type A doors per side, no overwing exits. Cabin divides into three zones, so an evacuation will use the full door set.'
    },
    arff: { icaoCat: 9, faaIndex: 'E', icaoWhy: 'length 63.69 m (61–76 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU batteries; verify lithium fit',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Airbus A330 Airport Planning Document', 'Airbus ARFF category chart'],
    caveats: []
  },
  {
    id: 'a350',
    name: 'A350-900',
    icao: 'A359',
    maker: 'Airbus',
    family: 'A350',
    artKey: 'wideTwin',
    engines: { count: 2, type: 'Jet', models: 'Rolls-Royce Trent XWB' },
    specs: { paxMax: 350, paxTypical: 300, cockpitCrew: 2, cabinCrew: 8, aisles: 2 },
    fuel: { litres: 156000, usgal: 41200, note: 'Standard tank fit.' },
    dims: { lengthM: 66.80, spanM: 64.75, heightM: 17.05, widthM: 5.96, wheelbaseM: 28.11, trackM: 10.60 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable, 8 main wheels' },
    exits: {
      total: 8, overwing: 0,
      notes: 'Four Type A doors per side, no overwing exits. Composite primary structure — treat as a burn-through and structural-collapse hazard until the fire is controlled.'
    },
    arff: { icaoCat: 9, faaIndex: 'E', icaoWhy: 'length 66.80 m (61–76 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU batteries; lithium-capable',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Airbus A350 Airport Planning Document', 'Airbus ARFF category chart'],
    caveats: ['Composite fuselage changes fire behaviour; do not assume metal-airframe timelines.']
  },
  {
    id: 'a380',
    name: 'A380-800',
    icao: 'A388',
    maker: 'Airbus',
    family: 'A380',
    artKey: 'doubleDeck',
    engines: { count: 4, type: 'Jet', models: 'Engine Alliance GP7200 or Rolls-Royce Trent 900' },
    specs: { paxMax: 853, paxTypical: 555, cockpitCrew: 2, cabinCrew: 18, aisles: 2 },
    fuel: { litres: 320000, usgal: 84535, note: 'Very large tanks spread across wing, centre and trim tanks.' },
    dims: { lengthM: 72.72, spanM: 79.75, heightM: 24.09, widthM: 7.14, wheelbaseM: 30.40, trackM: 12.60 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable, body gear plus wing gear' },
    exits: {
      total: 16, overwing: 0,
      notes: 'Sixteen doors across two decks. Upper-deck exits are OUT OF REACH of standard ground ladders — an upper-deck evacuation requires the airport high-reach platform. Confirm its availability at the outset.'
    },
    arff: {
      icaoCat: 10, faaIndex: 'E',
      icaoWhy: 'width 7.14 m exceeds the Cat 9 limit of 7 m; length alone would be Cat 9'
    },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU batteries; verify lithium fit',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Airbus A380 Airport Planning Document', 'Airbus ARFF category chart', 'ICAO Annex 14 Vol I Table 9-1'],
    caveats: ['Two decks and 16 exits; an upper-deck escape needs equipment most stations do not hold. This is a mutual-aid and pre-planning item.']
  },

  /* ── BOEING ─────────────────────────────────────────────────────────── */
  {
    id: 'b737-800',
    name: '737-800',
    icao: 'B738',
    maker: 'Boeing',
    family: '737 NG',
    artKey: 'narrowTwin',
    engines: { count: 2, type: 'Jet', models: 'CFM56-7B' },
    specs: { paxMax: 189, paxTypical: 162, cockpitCrew: 2, cabinCrew: 4, aisles: 1 },
    fuel: { litres: 26020, usgal: 6875, note: 'Boeing published usable fuel.' },
    dims: { lengthM: 39.47, spanM: 35.79, heightM: 12.55, widthM: 3.76, wheelbaseM: 15.60, trackM: 5.72 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: {
      total: 8, overwing: 4,
      notes: 'Four floor-level doors plus four Type III overwing exits. The overwing exits open directly over the wing-to-body fairing and the engine is right there — approach from upwind and ahead of the wing.'
    },
    arff: { icaoCat: 7, faaIndex: 'C', icaoWhy: 'length 39.47 m (39–49 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU Ni-Cd',
      engineShutoff: 'Overhead panel engine start levers / masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Boeing 737 Airplane Characteristics for Airport Planning', 'Boeing ARFF category chart'],
    caveats: []
  },
  {
    id: 'b737max8',
    name: '737 MAX 8',
    icao: 'B38M',
    maker: 'Boeing',
    family: '737 MAX',
    artKey: 'narrowTwin',
    engines: { count: 2, type: 'Jet', models: 'CFM LEAP-1B' },
    specs: { paxMax: 210, paxTypical: 178, cockpitCrew: 2, cabinCrew: 4, aisles: 1 },
    fuel: { litres: 25816, usgal: 6820, note: 'Boeing published usable fuel.' },
    dims: { lengthM: 39.52, spanM: 35.92, heightM: 12.30, widthM: 3.76, wheelbaseM: 15.60, trackM: 5.72 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: {
      total: 8, overwing: 4,
      notes: 'Same door / overwing pattern as the 737-800. Larger LEAP nacelles sit closer to the ground than the NG — allow more room when working under the wing.'
    },
    arff: { icaoCat: 7, faaIndex: 'C', icaoWhy: 'length 39.52 m (39–49 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU Ni-Cd',
      engineShutoff: 'Overhead panel engine start levers / masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Boeing 737 MAX Airplane Characteristics for Airport Planning', 'Boeing ARFF category chart'],
    caveats: []
  },
  {
    id: 'b747-400',
    name: '747-400',
    icao: 'B744',
    maker: 'Boeing',
    family: '747',
    artKey: 'fourEngine',
    engines: { count: 4, type: 'Jet', models: 'PW4000 / GE CF6 / Rolls-Royce RB211' },
    specs: { paxMax: 524, paxTypical: 416, cockpitCrew: 2, cabinCrew: 12, aisles: 2 },
    fuel: { litres: 216840, usgal: 57285, note: 'Boeing published usable fuel.' },
    dims: { lengthM: 70.66, spanM: 64.44, heightM: 19.41, widthM: 6.50, wheelbaseM: 25.60, trackM: 11.00 },
    gear: { mainLegs: 4, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable, four main gear legs, 16 main wheels' },
    exits: {
      total: 10, overwing: 0,
      notes: 'Ten main-deck doors (five per side, Type A) and NO overwing exits. The upper deck has its own pair of emergency exits, reached by an internal stair — an upper-deck escape needs high-reach access, so plan for it separately.'
    },
    arff: { icaoCat: 9, faaIndex: 'E', icaoWhy: 'length 70.66 m (61–76 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU Ni-Cd',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Boeing 747 Airplane Characteristics for Airport Planning', 'Boeing ARFF category chart'],
    caveats: []
  },
  {
    id: 'b747-8',
    name: '747-8',
    icao: 'B748',
    maker: 'Boeing',
    family: '747',
    artKey: 'fourEngine',
    engines: { count: 4, type: 'Jet', models: 'GEnx-2B67' },
    specs: { paxMax: 467, paxTypical: 410, cockpitCrew: 2, cabinCrew: 12, aisles: 2 },
    fuel: { litres: 243120, usgal: 64225, note: 'Boeing published usable fuel.' },
    dims: { lengthM: 76.30, spanM: 68.45, heightM: 19.35, widthM: 6.50, wheelbaseM: 27.60, trackM: 11.00 },
    gear: { mainLegs: 4, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable, four main gear legs, 16 main wheels' },
    exits: {
      total: 10, overwing: 0,
      notes: 'Ten main-deck doors (five per side) and NO overwing exits, plus a pair of upper-deck emergency exits needing high-reach access. GEnx engines are large and run hot.'
    },
    arff: { icaoCat: 10, faaIndex: 'E', icaoWhy: 'length 76.30 m (76–90 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU; verify lithium fit',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Boeing 747-8 Airplane Characteristics for Airport Planning', 'Boeing ARFF category chart'],
    caveats: []
  },
  {
    id: 'b767',
    name: '767-300ER',
    icao: 'B763',
    maker: 'Boeing',
    family: '767',
    artKey: 'wideTwin',
    engines: { count: 2, type: 'Jet', models: 'PW4000 / GE CF6 / Rolls-Royce RB211' },
    specs: { paxMax: 290, paxTypical: 269, cockpitCrew: 2, cabinCrew: 6, aisles: 2 },
    fuel: { litres: 91379, usgal: 24140, note: 'Boeing ACAP published usable fuel.' },
    dims: { lengthM: 54.94, spanM: 47.57, heightM: 16.03, widthM: 5.03, wheelbaseM: 22.00, trackM: 9.30 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable, 8 main wheels' },
    exits: {
      total: 8, overwing: 0,
      notes: 'Four Type A doors per side, no overwing exits. FAA exit limit is 290 (299 with the second overwing door fit). Treat the sill height as high — 767 doors need a vehicle or a long ladder.'
    },
    arff: { icaoCat: 8, faaIndex: 'D', icaoWhy: 'length 54.94 m (49–61 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU Ni-Cd',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Boeing 767 Airplane Characteristics for Airport Planning, Rev K (Dec 2024)', 'Boeing ARFF category chart'],
    caveats: ['Tail height stated as the maximum of the published range, per ARFF ladder-planning practice.']
  },
  {
    id: 'b777-200er',
    name: '777-200ER',
    icao: 'B772',
    maker: 'Boeing',
    family: '777',
    artKey: 'wideTwin',
    engines: { count: 2, type: 'Jet', models: 'PW4000 / GE90 / Rolls-Royce Trent 800' },
    specs: { paxMax: 440, paxTypical: 314, cockpitCrew: 2, cabinCrew: 8, aisles: 2 },
    fuel: { litres: 171200, usgal: 45220, note: 'Litres DERIVED from the published 45,220 US gal figure — Boeing\u2019s ACAP litres cell is transposed. Treat the litre value as computed.' },
    dims: { lengthM: 63.73, spanM: 60.93, heightM: 18.51, widthM: 6.20, wheelbaseM: 25.90, trackM: 11.00 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 6, noseWheels: 2, config: 'Tricycle, retractable, 12 main wheels — the signature 777 bogie' },
    exits: {
      total: 8, overwing: 0,
      doors: [
        { n: 1, side: 'L/R', stationM: 5.03 },
        { n: 2, side: 'L/R', stationM: 17.70 },
        { n: 3, side: 'L/R', stationM: 37.60 },
        { n: 4, side: 'L/R', stationM: 50.30 }
      ],
      notes: 'EIGHT doors on the -200ER and NO overwing exits — a commonly misunderstood layout. Do not send crews looking for overwing exits.'
    },
    arff: { icaoCat: 9, faaIndex: 'E', icaoWhy: 'length 63.73 m (61–76 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU Ni-Cd',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Boeing 777-200/200ER/300 Airplane Characteristics for Airport Planning, Rev E', 'Boeing ARFF category chart'],
    caveats: [
      'No overwing exits on any 777. Eight doors on the -200ER.',
      'Fuel litres derived, not published; Boeing ACAP litre cell is in error.'
    ]
  },
  {
    id: 'b777-300er',
    name: '777-300ER',
    icao: 'B77W',
    maker: 'Boeing',
    family: '777',
    artKey: 'wideTwin',
    engines: { count: 2, type: 'Jet', models: 'GE90-115B' },
    specs: { paxMax: 550, paxTypical: 396, cockpitCrew: 2, cabinCrew: 10, aisles: 2 },
    fuel: { litres: 181283, usgal: 47890, note: 'Boeing ACAP published usable fuel.' },
    dims: { lengthM: 73.86, spanM: 64.80, heightM: 18.85, widthM: 6.20, wheelbaseM: 31.20, trackM: 11.00 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 6, noseWheels: 2, config: 'Tricycle, retractable, 12 main wheels; longer fuselage adds a semi-levered tail skid' },
    exits: {
      total: 10, overwing: 0,
      notes: 'TEN doors on the -300ER and NO overwing exits. Two extra doors versus the -200ER, on a much longer cabin. Plan for a long, multi-zone evacuation.'
    },
    arff: { icaoCat: 9, faaIndex: 'E', icaoWhy: 'length 73.86 m (61–76 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU Ni-Cd',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Boeing 777-200LR/300ER/F Airplane Characteristics for Airport Planning, Rev G', 'Boeing ARFF category chart'],
    caveats: ['No overwing exits. Ten doors on the -300ER.']
  },
  {
    id: 'b787-9',
    name: '787-9',
    icao: 'B789',
    maker: 'Boeing',
    family: '787',
    artKey: 'wideTwin',
    engines: { count: 2, type: 'Jet', models: 'GEnx-1B or Rolls-Royce Trent 1000' },
    specs: { paxMax: 420, paxTypical: 296, cockpitCrew: 2, cabinCrew: 8, aisles: 2 },
    fuel: { litres: 126429, usgal: 33399, note: 'Boeing ACAP published usable fuel.' },
    dims: { lengthM: 62.81, spanM: 60.12, heightM: 17.09, widthM: 5.75, wheelbaseM: 25.30, trackM: 10.90 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable, 8 main wheels' },
    exits: {
      total: 8, overwing: 0,
      doors: [
        { n: 1, side: 'L/R', stationM: 6.30 },
        { n: 2, side: 'L/R', stationM: 18.36 },
        { n: 3, side: 'L/R', stationM: 35.43 },
        { n: 4, side: 'L/R', stationM: 49.66 }
      ],
      notes: 'Eight doors, no overwing exits. Door stations above are distances aft of the nose from the Boeing ACAP.'
    },
    arff: { icaoCat: 9, faaIndex: 'E', icaoWhy: 'length 62.81 m (61–76 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Two large lithium-ion main batteries plus APU battery — a serious thermal-runaway hazard in its own right',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Boeing 787 Airplane Characteristics for Airport Planning, Rev Q', 'Boeing ARFF category chart'],
    caveats: [
      'Lithium-ion main batteries require a dedicated agent and a watch after knockdown.',
      'Composite airframe; do not assume metal-airframe burn-through times.'
    ]
  },
  {
    id: 'b787-10',
    name: '787-10',
    icao: 'B78X',
    maker: 'Boeing',
    family: '787',
    artKey: 'wideTwin',
    engines: { count: 2, type: 'Jet', models: 'GEnx-1B or Rolls-Royce Trent 1000' },
    specs: { paxMax: 440, paxTypical: 330, cockpitCrew: 2, cabinCrew: 8, aisles: 2 },
    fuel: { litres: 126429, usgal: 33399, note: 'Boeing ACAP published usable fuel.' },
    dims: { lengthM: 68.28, spanM: 60.12, heightM: 17.09, widthM: 5.75, wheelbaseM: 27.60, trackM: 10.90 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable, 8 main wheels' },
    exits: {
      total: 8, overwing: 0,
      doors: [
        { n: 1, side: 'L/R', stationM: 6.30 },
        { n: 2, side: 'L/R', stationM: 21.41 },
        { n: 3, side: 'L/R', stationM: 38.48 },
        { n: 4, side: 'L/R', stationM: 55.14 }
      ],
      notes: 'Eight doors, no overwing exits. Door stations are further apart than the 787-9 — a longer cabin to sweep.'
    },
    arff: { icaoCat: 9, faaIndex: 'E', icaoWhy: 'length 68.28 m (61–76 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Two large lithium-ion main batteries plus APU battery',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Boeing 787 Airplane Characteristics for Airport Planning, Rev Q', 'Boeing ARFF category chart'],
    caveats: [
      'Lithium-ion main batteries require a dedicated agent and a watch after knockdown.',
      'Composite airframe; do not assume metal-airframe burn-through times.'
    ]
  },

  /* ── BOMBARDIER ─────────────────────────────────────────────────────── */
  {
    id: 'crj900',
    name: 'CRJ900',
    icao: 'CRJ9',
    maker: 'Bombardier',
    family: 'CRJ',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'GE CF34-8C5' },
    specs: { paxMax: 90, paxTypical: 76, cockpitCrew: 2, cabinCrew: 2, aisles: 1 },
    fuel: {
      litres: 10861, usgal: 2869,
      note: 'USABLE figure: 2,903 US gal maximum tank capacity less 33.8 US gal unusable, from the Bombardier APM.'
    },
    dims: { lengthM: 36.24, spanM: 24.85, heightM: 7.35, widthM: 2.69, wheelbaseM: 17.30, trackM: 6.22 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: {
      total: 6, overwing: 4,
      notes: 'Forward door and forward service door, plus FOUR Type III overwing exits (two per side). Six exits total. Max certified seating 86; some operators certificate 90.'
    },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 36.24 m (28–39 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU Ni-Cd',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Bombardier CRJ900 Airport Planning Manual', 'Bombardier CRJ900 Crash Crew Chart'],
    caveats: ['Maximum seating is certified at 86; the 90-seat figure is a high-density operator fit.']
  },
  {
    id: 'crj1000',
    name: 'CRJ1000',
    icao: 'CRJX',
    maker: 'Bombardier',
    family: 'CRJ',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'GE CF34-8C5A1' },
    specs: { paxMax: 104, paxTypical: 97, cockpitCrew: 2, cabinCrew: 2, aisles: 1 },
    fuel: {
      litres: 10861, usgal: 2869,
      note: 'Same wing and tankage as the CRJ900: 2,903 US gal max less 33.8 US gal unusable.'
    },
    dims: { lengthM: 39.13, spanM: 26.17, heightM: 7.47, widthM: 2.69, wheelbaseM: 18.80, trackM: 6.22 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: {
      total: 6, overwing: 4,
      notes: 'Forward door and forward service door plus four Type III overwing exits. Maximum seating 104 — the longest CRJ, but the same exit count as the smaller models.'
    },
    arff: { icaoCat: 7, faaIndex: 'C', icaoWhy: 'length 39.13 m (39–49 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU Ni-Cd',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Bombardier CRJ1000 Airport Planning Manual', 'Bombardier CRJ1000 Crash Crew Chart'],
    caveats: []
  },

  /* ── EMBRAER ────────────────────────────────────────────────────────── */
  {
    id: 'e190e2',
    name: 'E190-E2',
    icao: 'E290',
    maker: 'Embraer',
    family: 'E-Jet E2',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'Pratt & Whitney PW1919G' },
    specs: { paxMax: 114, paxTypical: 106, cockpitCrew: 2, cabinCrew: 3, aisles: 1 },
    fuel: {
      litres: 16800, usgal: 4440,
      note: 'Embraer APM maximum usable fuel: 13,500 kg / 16,800 L at 0.803 kg/L.'
    },
    dims: { lengthM: 36.24, spanM: 33.72, heightM: 10.95, widthM: 3.01, wheelbaseM: 15.00, trackM: 7.60 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: {
      total: 6, overwing: 4,
      notes: 'Forward door, forward service door and four overwing exits across the cabin. Confirm door arrangements against the operator fit.'
    },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 36.24 m (28–39 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU; verify type at the operator',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['Embraer E-Jets E2 Airport Planning Manual', 'Embraer E190-E2 spec sheet'],
    caveats: [
      'Embraer\u2019s own documents give length 36.24 vs 36.33 m and height 10.95 vs 10.72 m. Both are shown here as the higher figure; confirm against the specific airframe.'
    ]
  },

  /* ── ATR ────────────────────────────────────────────────────────────── */
  {
    id: 'atr72',
    name: 'ATR 72-600',
    icao: 'AT76',
    maker: 'ATR',
    family: 'ATR 72',
    artKey: 'turboprop',
    engines: { count: 2, type: 'Turboprop', models: 'Pratt & Whitney PW127M, Hamilton Standard 568F propellers' },
    specs: { paxMax: 78, paxTypical: 72, cockpitCrew: 2, cabinCrew: 2, aisles: 1 },
    fuel: {
      litres: 6360, usgal: 1680,
      note: 'EASA TCDS A.084: 5,050 kg usable at high-level refuelling, 6,360 L.'
    },
    dims: { lengthM: 27.17, spanM: 27.05, heightM: 7.65, widthM: 2.87, wheelbaseM: 9.07, trackM: 4.10 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 1, noseWheels: 2, config: 'Fixed tricycle, NOT retractable — one wheel per main leg, always down' },
    exits: {
      total: 6, overwing: 2,
      notes: 'Forward passenger door, rear passenger door, two overwing exits and a rear service door. Seating certified to 74 in some fits; 78 is the high-density figure.'
    },
    arff: { icaoCat: 5, faaIndex: 'A', icaoWhy: 'length 27.17 m (24–28 m band)' },
    systems: {
      apu: 'No APU. Hotel services from an engine-driven generator on the ground.',
      batteries: 'Main Ni-Cd',
      engineShutoff: 'Overhead / centre pedestal; propeller feather via the engine controls',
      fuelShutoff: 'Fire handles'
    },
    smeChecked: false,
    sources: ['EASA TCDS EASA.A.084 (ATR 42 / ATR 72), Issue 03', 'ATR 72-600 fact sheet'],
    caveats: [
      'Fixed gear: a wheels-up landing is not a scenario for this type — but a gear-leg fire from a brake or bearing seizure is.',
      'No APU, so the usual "APU fire" scenario does not apply.',
      'The published seat count varies 74–78 by fit.'
    ]
  },

  /* ── FOKKER ─────────────────────────────────────────────────────────── */
  {
    id: 'f100',
    name: 'Fokker 100',
    icao: 'F100',
    maker: 'Fokker',
    family: 'Fokker 100',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'Rolls-Royce Tay 620-15 / 650-15' },
    specs: { paxMax: 122, paxTypical: 100, cockpitCrew: 2, cabinCrew: 3, aisles: 1 },
    fuel: { litres: 13365, usgal: 3531, note: 'EASA TCDS A.037 published usable fuel.' },
    dims: { lengthM: 35.53, spanM: 28.08, heightM: 8.50, widthM: 3.30, wheelbaseM: 14.40, trackM: 6.30 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: {
      total: 6, overwing: 4,
      notes: 'Two forward floor-level exits and FOUR overwing exits. Critically: there are NO exits aft of the wing. Anyone in the rear cabin must move forward to an overwing exit — this shapes the whole evacuation plan.'
    },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 35.53 m (28–39 m band)' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main and APU Ni-Cd',
      engineShutoff: 'Overhead panel engine masters',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: ['EASA TCDS A.037 (Fokker F28 / Fokker 100)', 'Fokker 100 information booklet'],
    caveats: [
      'No exits aft of the wing — the defining feature of this type for ARFF.',
      'Cabin crew 2 up to 100 pax, 3 for the 109–122 certification.'
    ]
  }
];

/* ── Derived helpers ───────────────────────────────────────────────────── */

/** Fold a manufacturer id string to a display-ready maker order. */
const ARFF_MAKERS = ['Airbus', 'Boeing', 'Bombardier', 'Embraer', 'ATR', 'Fokker'];

function aircraftById(id) {
  return ARFF_AIRCRAFT.find((a) => a.id === id) || null;
}

function aircraftByMaker(maker) {
  return ARFF_AIRCRAFT.filter((a) => a.maker === maker);
}

/** Makers that actually have types, in first-appearance order, with counts.
    (Derived from the data so new manufacturers added by the fleet-extra
    files show up automatically.) */
function makerIndex() {
  const seen = [];
  ARFF_AIRCRAFT.forEach((a) => {
    if (seen.indexOf(a.maker) === -1) seen.push(a.maker);
  });
  return seen.map((m) => ({ maker: m, types: aircraftByMaker(m) }));
}
