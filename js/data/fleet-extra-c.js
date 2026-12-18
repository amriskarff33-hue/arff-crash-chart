/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   FLEET EXPANSION · BATCH C
   -------------------------------------------------------------------------
   DC-9-30, Dash 8-Q400, CRJ-700, CRJ-200, E175. Appends to ARFF_AIRCRAFT
   and merges into ARFF_REF. Classic script, `var` on window, no dependencies.
   ========================================================================= */

(function (global) {
  'use strict';

  var AC = global.ARFF_AIRCRAFT;
  if (!AC) return;

  /* ── DC-9-30 ─────────────────────────────────────────────────────────── */
  AC.push({
    id: 'dc-9-30',
    name: 'DC-9-30',
    icao: 'DC93',
    maker: 'McDonnell Douglas',
    family: 'DC-9',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'Pratt & Whitney JT8D-9 or -11' },
    specs: { paxMax: 115, paxTypical: 100, cockpitCrew: 2, cabinCrew: 3, aisles: 1 },
    fuel: { litres: 13630, usgal: 3600, note: 'Standard tank fit.' },
    dims: { lengthM: 36.36, spanM: 28.44, heightM: 8.51, widthM: 3.28, wheelbaseM: 14.0, trackM: 5.60 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 6, overwing: 2,
      notes: 'Four floor-level Type I doors (1 fwd / 1 aft per side) plus two Type III overwing exits. Aft ventral airstair is standard.' },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 36.36 m (28–39 m band), width 3.28 m (<4 m) — Cat 6' },
    systems: {
      apu: 'Tail cone (optional; many airframes lack APU)',
      batteries: 'Main battery in forward cargo compartment; APU battery in tail if fitted',
      engineShutoff: 'Overhead panel, engine start levers',
      fuelShutoff: 'Overhead panel fire T-handles'
    },
    smeChecked: false,
    sources: [
      'McDonnell Douglas DC-9 Airplane Characteristics for Airport Planning',
      'FAA TCDS A6WE (DC-9 series)'
    ],
    caveats: ['Aft-mounted engines; T-tail. Ventral airstair at tail. Smaller than MD-80 series.']
  });

  /* ── DASH 8-Q400 ─────────────────────────────────────────────────────── */
  AC.push({
    id: 'dash8-q400',
    name: 'Dash 8-Q400',
    icao: 'DH8D',
    maker: 'Bombardier',
    family: 'Dash 8 / Q Series',
    artKey: 'turboprop',
    engines: { count: 2, type: 'Turboprop', models: 'Pratt & Whitney Canada PW150A' },
    specs: { paxMax: 90, paxTypical: 78, cockpitCrew: 2, cabinCrew: 2, aisles: 1 },
    fuel: { litres: 5700, usgal: 1505, note: 'Standard tank fit; no centre tank.' },
    dims: { lengthM: 32.81, spanM: 28.40, heightM: 8.30, widthM: 2.70, wheelbaseM: 10.5, trackM: 4.30 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 4, overwing: 2,
      notes: 'Two floor-level Type I doors (1 fwd left, 1 aft right) plus two Type III overwing exits. Forward right is a service door; aft left is a cargo door. High-wing — main gear retracts into engine nacelles.' },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 32.81 m (28–39 m band), width 2.70 m (<3 m) — Cat 6' },
    systems: {
      apu: 'Not fitted on most airframes; some have an external GPU connection only',
      batteries: 'Main battery in forward baggage compartment; no APU battery',
      engineShutoff: 'Overhead panel, engine condition levers / fuel control levers',
      fuelShutoff: 'Overhead panel fire T-handles (two)'
    },
    smeChecked: false,
    sources: [
      'Bombardier Dash 8-Q400 Airport Planning Manual',
      'FDOT Aircraft Rescue and Fire Fighting Guide (2011) — ATR/Dash 8 section'
    ],
    caveats: ['High-wing turboprop; main gear retracts into nacelles. Propeller disc hazard area is large — approach only when stopped. No APU on most.']
  });

  /* ── CRJ-700 ─────────────────────────────────────────────────────────── */
  AC.push({
    id: 'crj-700',
    name: 'CRJ-700',
    icao: 'CRJ7',
    maker: 'Bombardier',
    family: 'CRJ Series',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'General Electric CF34-8C5' },
    specs: { paxMax: 78, paxTypical: 70, cockpitCrew: 2, cabinCrew: 2, aisles: 1 },
    fuel: { litres: 11130, usgal: 2941, note: 'Standard tank fit; wing tanks only.' },
    dims: { lengthM: 32.51, spanM: 23.24, heightM: 7.40, widthM: 2.64, wheelbaseM: 12.0, trackM: 4.80 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 4, overwing: 0,
      notes: 'Three floor-level Type I doors (1 fwd left, 1 fwd right service, 1 aft left) plus a Type IV ventral tailcone exit. NO overwing exits. Aft right is a cargo door.' },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 32.51 m (28–39 m band), width 2.64 m (<3 m) — Cat 6' },
    systems: {
      apu: 'Tail cone (optional; Honeywell RE220(G) when fitted)',
      batteries: 'Main battery in tail cone; APU battery in tail if fitted',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire T-handles'
    },
    smeChecked: false,
    sources: [
      'Bombardier CRJ700 Airport Planning Manual (APM)',
      'FDOT Aircraft Rescue and Fire Fighting Guide (2011) — CRJ section'
    ],
    caveats: ['No overwing exits. Tailcone exit is the aft escape route. Rear-mounted engines; T-tail. Main battery in tail cone is unique.']
  });

  /* ── CRJ-200 ─────────────────────────────────────────────────────────── */
  AC.push({
    id: 'crj-200',
    name: 'CRJ-200',
    icao: 'CRJ2',
    maker: 'Bombardier',
    family: 'CRJ Series',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'General Electric CF34-3B1' },
    specs: { paxMax: 50, paxTypical: 50, cockpitCrew: 2, cabinCrew: 1, aisles: 1 },
    fuel: { litres: 9100, usgal: 2404, note: 'Standard tank fit; wing tanks only.' },
    dims: { lengthM: 26.77, spanM: 21.21, heightM: 6.22, widthM: 2.64, wheelbaseM: 10.0, trackM: 4.80 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 4, overwing: 0,
      notes: 'Three floor-level Type I doors (1 fwd left, 1 fwd right service, 1 aft left) plus a Type IV ventral tailcone exit. NO overwing exits. Aft right is a cargo door.' },
    arff: { icaoCat: 5, faaIndex: 'B', icaoWhy: 'length 26.77 m (24–28 m band), width 2.64 m (<3 m) — Cat 5' },
    systems: {
      apu: 'Tail cone (optional; Honeywell RE220(G) when fitted)',
      batteries: 'Main battery in tail cone; APU battery in tail if fitted',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire T-handles'
    },
    smeChecked: false,
    sources: [
      'Bombardier CRJ200 Airport Planning Manual (APM)',
      'FDOT Aircraft Rescue and Fire Fighting Guide (2011) — CRJ section'
    ],
    caveats: ['No overwing exits. Tailcone exit is the aft escape route. Rear-mounted engines; T-tail. Main battery in tail cone is unique. Smaller than CRJ-700/900/1000.']
  });

  /* ── E175 ────────────────────────────────────────────────────────────── */
  AC.push({
    id: 'e175',
    name: 'E175',
    icao: 'E75L',
    maker: 'Embraer',
    family: 'E-Jet',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'General Electric CF34-8E' },
    specs: { paxMax: 88, paxTypical: 76, cockpitCrew: 2, cabinCrew: 2, aisles: 1 },
    fuel: { litres: 12480, usgal: 3297, note: 'Standard tank fit; wing tanks only.' },
    dims: { lengthM: 31.68, spanM: 26.00, heightM: 9.86, widthM: 2.74, wheelbaseM: 11.8, trackM: 4.85 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 4, overwing: 0,
      notes: 'Three floor-level Type I doors (1 fwd left, 1 fwd right service, 1 aft left) plus a Type IV ventral tailcone exit. NO overwing exits. Aft right is a cargo door.' },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 31.68 m (28–39 m band), width 2.74 m (<3 m) — Cat 6' },
    systems: {
      apu: 'Tail cone (Honeywell 131-9[B])',
      batteries: 'Main battery in forward baggage compartment; APU battery in tail',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire T-handles'
    },
    smeChecked: false,
    sources: [
      'Embraer E175 Airport Planning Manual (APM)',
      'Embraer ERJ 170/190 Emergency Rescue Information (public)'
    ],
    caveats: ['No overwing exits. Tailcone exit is the aft escape route. Rear-mounted engines; T-tail. Very similar to E190-E2 but shorter.']
  });

  /* ── Hazard reference merge (FDOT guide, Embraer public, Bombardier APMs) ── */
  var REF = global.ARFF_REF;
  if (REF) {
    Object.assign(REF, {
      'dc-9-30': {
        source: 'McDonnell Douglas DC-9 Airport Planning Document; FDOT ARFF Guide (2011) — no detailed ARFF hazard-location chart located',
        pending: 'Awaiting source / SME — per-item hazard locations not yet transcribed to text. The DC-9 crash-crew chart pages (Boeing D6-7829) are bundled with this app; see the "Crash chart" section on this page.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      },
      'dash8-q400': {
        source: 'Bombardier Dash 8-Q400 Airport Planning Manual; FDOT ARFF Guide (2011) — paraphrased',
        flammable: 'Fuel: wing tanks only (approx. 2,850 L / 753 US gal each). Also hazardous: hydraulic reservoirs and brake accumulators in the main wheel wells (gear retracts into nacelles); engine oil tanks in the nacelles; portable oxygen bottles in the cabin. No APU oil system on most airframes.',
        batteries: 'Main battery in the forward baggage compartment (below flight deck). No APU battery on most airframes.',
        composite: 'Composite parts: radome, propeller spinners, engine nacelle fairings, wing leading-edge panels, horizontal and vertical stabiliser tips, control surface skins.',
        controls: 'On the flight deck: battery switch OFF; engine condition levers / fuel control levers to FUEL OFF; fire T-handles PULL (two). No APU to secure on most airframes.',
        access: 'Two floor-level Type I doors (forward left passenger, aft right passenger). Forward right is a service door; aft left is a cargo door. Two Type III overwing exits. High wing — ground access to doors is low; overwing exits are at wing level.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      },
      'crj-700': {
        source: 'Bombardier CRJ700 Airport Planning Manual (exits/doors/ground clearances only); FDOT ARFF Guide (2011) — no hazard-location chart',
        pending: 'Awaiting source / SME — no full ARFF hazard-location diagram was published for the CRJ family. The bundled FDOT CRJ data page is in the "Crash chart" section on this page; hazard-location text still awaiting manufacturer chart / SME.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      },
      'crj-200': {
        source: 'Bombardier CRJ200 Airport Planning Manual (exits/doors/ground clearances only); FDOT ARFF Guide (2011) — no hazard-location chart',
        pending: 'Awaiting source / SME — no full ARFF hazard-location diagram was published for the CRJ family. The bundled FDOT CRJ data page is in the "Crash chart" section on this page; hazard-location text still awaiting manufacturer chart / SME.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      },
      'e175': {
        source: 'Embraer E175 Airport Planning Manual; Embraer ERJ 170/190 Emergency Rescue Information (public) — paraphrased',
        flammable: 'Fuel: wing tanks only (approx. 6,240 L / 1,648 US gal each). Also hazardous: hydraulic reservoirs and brake accumulators in the main wheel wells; engine oil tanks on the right side of each engine; APU oil tank and fuel line in the tail; crew oxygen bottle in the forward baggage compartment; portable oxygen bottles in the cabin.',
        batteries: 'Main battery in the forward baggage compartment. APU battery in the tail cone.',
        composite: 'Composite: radome, engine nacelle fairings, fixed wing leading- and trailing-edge panels, flap-track fairings, aileron and spoiler skins, vertical stabiliser tip and trailing edge, rudder, tailcone, horizontal stabiliser leading edge.',
        controls: 'On the flight deck: battery switch OFF; APU master switch OFF; APU fire switch PULL; engine fire switches PULL (push and hold release button if not lit); fuel control switches CUTOFF; thrust levers to idle.',
        access: 'Three floor-level Type I doors (forward left passenger, forward right service, aft left passenger) plus a Type IV ventral tailcone exit. NO overwing exits. Aft right is a cargo door. Externally operable openings banded with a 2 in contrasting colour.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      }
    });
  }
})(window);