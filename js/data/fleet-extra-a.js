/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   -------------------------------------------------------------------------
   Five Airbus and Boeing narrow-body types. Appends to ARFF_AIRCRAFT and
   merges into ARFF_REF. Classic script, `var` on window, no dependencies.
   ========================================================================= */

(function (global) {
  'use strict';

  var AC = global.ARFF_AIRCRAFT;
  if (!AC) return; /* loading order guard */

  /* ── A220-300 ────────────────────────────────────────────────────────── */
  AC.push({
    id: 'a220-300',
    name: 'A220-300',
    icao: 'BCS3',
    maker: 'Airbus',
    family: 'A220',
    artKey: 'narrowTwin',
    engines: { count: 2, type: 'Jet', models: 'Pratt & Whitney PW1524G' },
    specs: { paxMax: 160, paxTypical: 140, cockpitCrew: 2, cabinCrew: 4, aisles: 1 },
    fuel: { litres: 21110, usgal: 5574, note: 'Standard tank fit.' },
    dims: { lengthM: 38.71, spanM: 35.10, heightM: 11.50, widthM: 3.50, wheelbaseM: 13.5, trackM: 5.50 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 6, overwing: 2,
      notes: 'Four floor-level Type C doors (1 fwd / 1 aft per side) plus two Type III overwing exits. No overwing exits on some operators\' configs — confirm the layout.' },
    arff: { icaoCat: 7, faaIndex: 'B', icaoWhy: 'length 38.71 m (39–49 m band) — width 3.50 m fits Cat 7' },
    systems: {
      apu: 'Tail cone, right side',
      batteries: 'Main and APU batteries; lithium-ion option available — check fit',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: [
      'Airbus A220 Airport Planning Document',
      'Airbus ARFF category chart'
    ],
    caveats: ['Passenger capacity varies by exit layout (Type III vs. Type III+ overwing exits).']
  });

  /* ── A300-600 ─────────────────────────────────────────────────────────── */
  AC.push({
    id: 'a300-600',
    name: 'A300-600',
    icao: 'A306',
    maker: 'Airbus',
    family: 'A300',
    artKey: 'wideTwin',
    engines: { count: 2, type: 'Jet', models: 'General Electric CF6-80C2 or Pratt & Whitney PW4000' },
    specs: { paxMax: 361, paxTypical: 266, cockpitCrew: 2, cabinCrew: 6, aisles: 2 },
    fuel: { litres: 68150, usgal: 18000, note: 'Standard tank fit; additional trim tank in horizontal stabiliser on some models.' },
    dims: { lengthM: 54.08, spanM: 44.84, heightM: 16.50, widthM: 5.64, wheelbaseM: 21.5, trackM: 10.59 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 8, overwing: 0,
      notes: 'Eight floor-level Type A doors (two pairs forward, two pairs aft). No overwing exits. Main deck cargo door forward of wing on freighters.' },
    arff: { icaoCat: 8, faaIndex: 'D', icaoWhy: 'length 54.08 m (49–61 m band), width 5.64 m (<7 m) — Cat 8 by length' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main battery in forward avionics compartment; APU battery in tail',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: [
      'Airbus A300-600 Airport Planning Document',
      'Airbus ARFF category chart'
    ],
    caveats: ['Freighter variants have different door layout and no passenger exits on main deck.']
  });

  /* ── A340-600 ─────────────────────────────────────────────────────────── */
  AC.push({
    id: 'a340-600',
    name: 'A340-600',
    icao: 'A346',
    maker: 'Airbus',
    family: 'A340',
    artKey: 'fourEngine',
    engines: { count: 4, type: 'Jet', models: 'Rolls-Royce Trent 556' },
    specs: { paxMax: 475, paxTypical: 380, cockpitCrew: 2, cabinCrew: 8, aisles: 2 },
    fuel: { litres: 199700, usgal: 52747, note: 'Standard tank fit; centre and trim tanks included.' },
    dims: { lengthM: 75.30, spanM: 63.45, heightM: 17.30, widthM: 5.64, wheelbaseM: 30.8, trackM: 12.10 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 8, overwing: 0,
      notes: 'Eight floor-level Type A doors (four per side). No overwing exits. Two overwing escape hatches on flight deck only.' },
    arff: { icaoCat: 9, faaIndex: 'E', icaoWhy: 'length 75.30 m (61–76 m band), width 5.64 m (<7 m) — Cat 9 by length' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main battery in forward avionics bay; APU battery in tail',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: [
      'Airbus A340-600 Airport Planning Document',
      'Airbus ARFF category chart'
    ],
    caveats: ['Longest Airbus ever built; ensure ground equipment reaches forward and aft doors.']
  });

  /* ── B737-300 ─────────────────────────────────────────────────────────── */
  AC.push({
    id: 'b737-300',
    name: '737-300',
    icao: 'B733',
    maker: 'Boeing',
    family: '737 Classic',
    artKey: 'narrowTwin',
    engines: { count: 2, type: 'Jet', models: 'CFM56-3B' },
    specs: { paxMax: 149, paxTypical: 128, cockpitCrew: 2, cabinCrew: 3, aisles: 1 },
    fuel: { litres: 20110, usgal: 5313, note: 'Standard tank fit; no centre tank on most -300.' },
    dims: { lengthM: 33.40, spanM: 28.88, heightM: 11.13, widthM: 3.76, wheelbaseM: 10.7, trackM: 5.08 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 6, overwing: 2,
      notes: 'Four floor-level Type C doors (1 fwd / 1 aft per side) plus two Type III overwing exits.' },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 33.40 m (28–39 m band), width 3.76 m (<4 m) — Cat 6' },
    systems: {
      apu: 'Tail cone, aft of pressure bulkhead',
      batteries: 'Main battery in forward cargo compartment; APU battery in tail',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: [
      'Boeing 737-300 Airplane Characteristics for Airport Planning',
      'Boeing D6-7829 Rev 32 (paraphrased)'
    ],
    caveats: ['Older CFM56-3 engines; different nacelle profile from 737-800/MAX. Verify engine shut-off location with crew.']
  });

  /* ── B757-200 ─────────────────────────────────────────────────────────── */
  AC.push({
    id: 'b757-200',
    name: '757-200',
    icao: 'B752',
    maker: 'Boeing',
    family: '757',
    artKey: 'narrowTwin',
    engines: { count: 2, type: 'Jet', models: 'Rolls-Royce RB211-535 or Pratt & Whitney PW2000' },
    specs: { paxMax: 239, paxTypical: 186, cockpitCrew: 2, cabinCrew: 5, aisles: 1 },
    fuel: { litres: 43400, usgal: 11461, note: 'Standard tank fit; includes centre tank.' },
    dims: { lengthM: 47.32, spanM: 38.05, heightM: 13.56, widthM: 3.76, wheelbaseM: 16.8, trackM: 7.30 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 8, overwing: 4,
      notes: 'Six floor-level Type I doors (three per side) plus four Type III overwing exits. Some freighter configs delete overwing exits — confirm.' },
    arff: { icaoCat: 7, faaIndex: 'C', icaoWhy: 'length 47.32 m (39–49 m band), width 3.76 m (<4 m) — Cat 7' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main battery in forward cargo compartment; APU battery in tail',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: [
      'Boeing 757-200 Airplane Characteristics for Airport Planning',
      'Boeing D6-7829 Rev 32 (paraphrased)'
    ],
    caveats: ['Four-wheel main gear bogies; heavier ground loading than 737. Verify main-wheel fire approach with local SOP.']
  });

  /* ── Hazard reference merge (Airbus public ARFC charts; Boeing D6-7829) ── */
  var REF = global.ARFF_REF;
  if (REF) {
    Object.assign(REF, {
      'a220-300': {
        source: 'Airbus A220 ARFF Crash Crew Chart (public) — paraphrased',
        flammable: 'Fuel: wing tanks (approx. 10,555 L / 2,787 US gal each). Also treat as hazardous: the green and blue hydraulic reservoirs and the brake accumulators in the main wheel wells; the APU oil tank and fuel line in the tail; the engine oil tank on each engine; the crew oxygen bottle in the forward equipment bay; portable oxygen bottles throughout the cabin.',
        batteries: 'Main battery in the forward avionics compartment (below the flight deck, left side). APU battery in the tail cone. Lithium-ion main battery available on some airframes — check the type plate.',
        composite: 'Composite structure includes the radome, winglets, engine nacelles, fixed wing leading- and trailing-edge panels, flap-track fairings, aileron and spoiler skins, vertical stabiliser tip, tailcone, and floor beams in some sections.',
        controls: 'On the flight deck: battery switch (lift guard, then OFF); APU master switch OFF; APU fire switch PULL; engine fire switches PULL (push and hold the release button if not lit); fuel control switches CUTOFF; thrust levers to idle.',
        access: 'Four floor-level Type C doors (1 fwd / 1 aft per side) and two Type III overwing exits. Externally operable openings are banded with a 2 in contrasting colour. Cut-in areas are marked but require powered cutting equipment and are a last resort.',
        fireground: global.ARFF_FIREGROUND_AIRBUS
      },
      'a300-600': {
        source: 'Airbus A300-600 ARFF Crash Crew Chart (public) — paraphrased',
        flammable: 'Fuel: wing tanks (inner and outer) plus centre tank in the fuselage; total approx. 68,150 L / 18,000 US gal. Also hazardous: hydraulic reservoirs (green, blue, yellow systems) and brake accumulators in the main wheel wells; APU oil tank and fuel line in the tail; engine oil tanks; crew oxygen bottle in the forward avionics bay; portable oxygen bottles in the cabin.',
        batteries: 'Main battery in the forward avionics compartment (below flight deck). APU battery in the tail cone.',
        composite: 'Composite parts: radome, fixed wing leading- and trailing-edge panels, flap-track fairings, aileron and spoiler skins, vertical stabiliser tip and trailing edge, rudder, tailcone, and engine nacelle fairings.',
        controls: 'On the flight deck: battery switch (lift guard, then OFF); APU master switch OFF; APU fire switch PULL; engine fire switches PULL (push and hold the release button if not lit); fuel control switches CUTOFF; thrust levers to idle.',
        access: 'Eight floor-level Type A doors (two pairs forward, two pairs aft). Externally operable openings are banded with a 2 in contrasting colour. Cargo door forward of wing on freighters. Cut-in areas need powered cutting equipment.',
        fireground: global.ARFF_FIREGROUND_AIRBUS
      },
      'a340-600': {
        source: 'Airbus A340-600 ARFF Crash Crew Chart (public) — paraphrased',
        flammable: 'Fuel: inner and outer wing tanks, centre tank, and horizontal stabiliser trim tank; total approx. 199,700 L / 52,747 US gal. Also hazardous: the four hydraulic reservoirs and brake accumulators in the main wheel wells; APU oil tank and fuel line; four engine oil tanks; crew oxygen bottle in the forward avionics bay; portable oxygen bottles in the cabin and on the flight deck.',
        batteries: 'Main battery in the forward avionics compartment. APU battery in the tail cone.',
        composite: 'Composite structure: radome, fixed wing leading- and trailing-edge panels, flap-track fairings, aileron and spoiler skins, vertical stabiliser tip and trailing edge, rudder, tailcone, engine nacelle fairings, and some floor beams.',
        controls: 'On the flight deck: battery switch (lift guard, then OFF); APU master switch OFF; APU fire switch PULL; four engine fire switches PULL (push and hold the release button if not lit); fuel control switches CUTOFF; thrust levers to idle.',
        access: 'Eight floor-level Type A doors (four per side). Externally operable openings are banded with a 2 in contrasting colour. Cut-in areas marked but need powered cutting equipment.',
        fireground: global.ARFF_FIREGROUND_AIRBUS
      },
      'b737-300': {
        source: 'Boeing D6-7829 Rev 32 (30 Apr 2024) — paraphrased',
        flammable: 'Fuel: wing tank No. 1 and No. 2 (about 10,055 L / 2,657 US gal each); most -300 models have no centre tank. Also treat as hazardous: the A and B hydraulic reservoirs and brake accumulators in the main wheel wells; the APU oil tank and fuel line; the engine oil tank on the right side of each engine; the crew oxygen bottle in the forward cargo area; portable oxygen bottles in the cabin.',
        batteries: 'Main aircraft battery in the forward cargo compartment. APU battery in the tail. ELT fitted as installed.',
        composite: 'Composite parts: radome, fixed wing leading- and trailing-edge panels, flap-track fairings, aileron and tab skins, dorsal fin, vertical stabiliser tip and trailing edge, rudder, tailcone, engine nacelle fairings, thrust reversers, and nose landing-gear doors.',
        controls: 'On the flight deck: battery switch (lift guard, then OFF); APU master switch OFF; APU fire switch PULL; engine fire switches PULL (push and hold the release button if not lit); fuel control switches CUTOFF; thrust levers to idle/retard.',
        access: 'Four floor-level Type C doors (1 fwd / 1 aft per side) plus two Type III overwing exits. Externally operable openings carry a 2 in contrasting band. Cut-in areas need powered metal-cutting equipment.',
        fireground: global.ARFF_FIREGROUND_BOEING
      },
      'b757-200': {
        source: 'Boeing D6-7829 Rev 32 (30 Apr 2024) — paraphrased',
        flammable: 'Fuel: wing tanks and a centre tank; total approx. 43,400 L / 11,461 US gal. Also hazardous: the A and B hydraulic reservoirs and brake accumulators in the main wheel wells (four-wheel bogies); APU oil tank and fuel line; engine oil tanks on the right side of each engine; crew oxygen bottle in the forward cargo area; portable oxygen bottles in the cabin.',
        batteries: 'Main battery in the forward cargo compartment. APU battery in the tail. ELT fitted as installed.',
        composite: 'Composite parts: radome, fixed wing leading- and trailing-edge panels, flap-track fairings, aileron and tab skins, dorsal fin, vertical stabiliser tip and trailing edge, rudder, tailcone, engine nacelle fairings, thrust reversers, nose landing-gear doors.',
        controls: 'On the flight deck: battery switch (lift guard, then OFF); APU master switch OFF; APU fire switch PULL; engine fire switches PULL (push and hold the release button if not lit); fuel control switches CUTOFF; thrust levers to idle/retard.',
        access: 'Six floor-level Type I doors (three per side) plus four Type III overwing exits (some freighter configs delete the overwing exits — confirm). Externally operable openings banded with a 2 in contrasting colour. Cut-in areas need powered cutting equipment.',
        fireground: global.ARFF_FIREGROUND_BOEING
      }
    });
  }
})(window);