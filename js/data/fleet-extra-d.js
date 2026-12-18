/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   FLEET EXPANSION · BATCH D
   -------------------------------------------------------------------------
   E195-E2, ATR 42-600, BAe 146-300, Saab 340B, Fokker 70. Appends to
   ARFF_AIRCRAFT and merges into ARFF_REF. Classic script, `var` on window.
   ========================================================================= */

(function (global) {
  'use strict';

  var AC = global.ARFF_AIRCRAFT;
  if (!AC) return;

  /* ── E195-E2 ─────────────────────────────────────────────────────────── */
  AC.push({
    id: 'e195-e2',
    name: 'E195-E2',
    icao: 'E295',
    maker: 'Embraer',
    family: 'E-Jet E2',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'Pratt & Whitney PW1900G' },
    specs: { paxMax: 146, paxTypical: 120, cockpitCrew: 2, cabinCrew: 3, aisles: 1 },
    fuel: { litres: 16150, usgal: 4267, note: 'Standard tank fit; wing tanks only.' },
    dims: { lengthM: 41.53, spanM: 30.10, heightM: 10.59, widthM: 2.74, wheelbaseM: 16.5, trackM: 4.85 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 4, overwing: 0,
      notes: 'Three floor-level Type I doors (1 fwd left, 1 fwd right service, 1 aft left) plus a Type IV ventral tailcone exit. NO overwing exits. Aft right is a cargo door. Largest E-Jet E2.' },
    arff: { icaoCat: 7, faaIndex: 'C', icaoWhy: 'length 41.53 m (39–49 m band), width 2.74 m (<3 m) — Cat 7' },
    systems: {
      apu: 'Tail cone (Honeywell 131-9[B])',
      batteries: 'Main battery in forward baggage compartment; APU battery in tail',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire T-handles'
    },
    smeChecked: false,
    sources: [
      'Embraer E195-E2 Airport Planning Manual (APM)',
      'Embraer E2 Emergency Rescue Information (public)'
    ],
    caveats: ['No overwing exits. Tailcone exit is the aft escape route. Rear-mounted engines; T-tail. GTF engines have larger diameter nacelles than E1-E2.']
  });

  /* ── ATR 42-600 ──────────────────────────────────────────────────────── */
  AC.push({
    id: 'atr42-600',
    name: 'ATR 42-600',
    icao: 'AT46',
    maker: 'ATR',
    family: 'ATR 42',
    artKey: 'turboprop',
    engines: { count: 2, type: 'Turboprop', models: 'Pratt & Whitney Canada PW120 / PW121' },
    specs: { paxMax: 50, paxTypical: 48, cockpitCrew: 2, cabinCrew: 1, aisles: 1 },
    fuel: { litres: 3500, usgal: 925, note: 'Standard tank fit; wing tanks only.' },
    dims: { lengthM: 22.67, spanM: 24.57, heightM: 7.59, widthM: 2.50, wheelbaseM: 7.5, trackM: 4.00 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 4, overwing: 2,
      notes: 'Two floor-level Type I doors (1 fwd left passenger, 1 aft right passenger). Forward right is a service door; aft left is a cargo door. Two Type III overwing exits. High-wing — main gear retracts into engine nacelles.' },
    arff: { icaoCat: 5, faaIndex: 'B', icaoWhy: 'length 22.67 m (18–24 m band), width 2.50 m (<3 m) — Cat 5' },
    systems: {
      apu: 'Not fitted; external GPU connection only',
      batteries: 'Main battery in forward baggage compartment; no APU battery',
      engineShutoff: 'Overhead panel, engine condition levers / fuel control levers',
      fuelShutoff: 'Overhead panel fire T-handles (two)'
    },
    smeChecked: false,
    sources: [
      'ATR 42-600 Airport Planning Manual',
      'ATR Crash Crew Chart (public); FDOT ARFF Guide (2011) — paraphrased'
    ],
    caveats: ['Smaller than ATR 72. High-wing turboprop; main gear retracts into nacelles. Propeller disc hazard area is large. No APU.']
  });

  /* ── BAE 146-300 / AVRO RJ100 ───────────────────────────────────────── */
  AC.push({
    id: 'bae146-300',
    name: 'BAe 146-300',
    icao: 'B463',
    maker: 'British Aerospace',
    family: 'BAe 146 / Avro RJ',
    artKey: 'fourEngine',
    engines: { count: 4, type: 'Jet', models: 'Honeywell ALF 502R-5 (Avro RJ: LF 507-1F)' },
    specs: { paxMax: 112, paxTypical: 94, cockpitCrew: 2, cabinCrew: 3, aisles: 1 },
    fuel: { litres: 33330, usgal: 8810, note: 'Standard tank fit; wing tanks only, no centre tank.' },
    dims: { lengthM: 28.60, spanM: 26.21, heightM: 8.59, widthM: 3.15, wheelbaseM: 10.5, trackM: 5.40 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 6, overwing: 2,
      notes: 'Four floor-level Type I doors (1 fwd / 1 aft per side) plus two Type III overwing exits. High wing. T-tail. Four engines on underwing pylons.' },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 28.60 m (28–39 m band), width 3.15 m (<4 m) — Cat 6' },
    systems: {
      apu: 'Tail cone (Garrett GTCP36-150[R])',
      batteries: 'Main battery in forward baggage compartment; APU battery in tail',
      engineShutoff: 'Overhead panel, engine start switches (four)',
      fuelShutoff: 'Overhead panel fire T-handles (four)'
    },
    smeChecked: false,
    sources: [
      'BAe 146 / Avro RJ Airport Planning Manual',
      'FAA TCDS A29EU (BAe 146 series)'
    ],
    caveats: ['High wing (not shown in schematic — fourEngine family draws low wing). T-tail. Four engines. Very quiet engines (high bypass).']
  });

  /* ── SAAB 340B ───────────────────────────────────────────────────────── */
  AC.push({
    id: 'saab340b',
    name: 'Saab 340B',
    icao: 'SF34',
    maker: 'Saab',
    family: 'Saab 340',
    artKey: 'turboprop',
    engines: { count: 2, type: 'Turboprop', models: 'General Electric CT7-9B' },
    specs: { paxMax: 37, paxTypical: 34, cockpitCrew: 2, cabinCrew: 1, aisles: 1 },
    fuel: { litres: 2280, usgal: 602, note: 'Standard tank fit; wing tanks only.' },
    dims: { lengthM: 19.73, spanM: 21.44, heightM: 6.97, widthM: 2.20, wheelbaseM: 6.0, trackM: 3.80 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 3, overwing: 2,
      notes: 'One floor-level Type I passenger door (forward left). One Type I service/cargo door (aft right). Two Type III overwing exits. High wing — main gear retracts into engine nacelles.' },
    arff: { icaoCat: 4, faaIndex: 'B', icaoWhy: 'length 19.73 m (18–24 m band), width 2.20 m (<3 m) — Cat 4' },
    systems: {
      apu: 'Not fitted; external GPU connection only',
      batteries: 'Main battery in forward baggage compartment; no APU battery',
      engineShutoff: 'Overhead panel, engine condition levers / fuel control levers',
      fuelShutoff: 'Overhead panel fire T-handles (two)'
    },
    smeChecked: false,
    sources: [
      'Saab 340 Airport Planning Manual',
      'FAA TCDS A44EU (Saab 340 series)'
    ],
    caveats: ['Small regional turboprop. High wing; main gear retracts into nacelles. Only one passenger door. No APU. Propeller disc hazard area is large.']
  });

  /* ── FOKKER 70 ───────────────────────────────────────────────────────── */
  AC.push({
    id: 'f70',
    name: 'Fokker 70',
    icao: 'F70',
    maker: 'Fokker',
    family: 'Fokker 70/100',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'Rolls-Royce Tay 620-15' },
    specs: { paxMax: 80, paxTypical: 72, cockpitCrew: 2, cabinCrew: 2, aisles: 1 },
    fuel: { litres: 11300, usgal: 2985, note: 'Standard tank fit; wing tanks only.' },
    dims: { lengthM: 30.91, spanM: 28.08, heightM: 8.50, widthM: 3.15, wheelbaseM: 11.5, trackM: 5.20 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 4, overwing: 2,
      notes: 'Two floor-level Type I doors (1 fwd left, 1 aft left) plus two Type III overwing exits. Forward right is a service door; aft right is a cargo door. Rear-mounted engines; T-tail.' },
    arff: { icaoCat: 6, faaIndex: 'B', icaoWhy: 'length 30.91 m (28–39 m band), width 3.15 m (<4 m) — Cat 6' },
    systems: {
      apu: 'Tail cone (Garrett GTCP36-150[R])',
      batteries: 'Main battery in forward baggage compartment; APU battery in tail',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire T-handles'
    },
    smeChecked: false,
    sources: [
      'Fokker 70/100 Airport Planning Manual',
      'FAA TCDS A64EU (Fokker 70/100 series)'
    ],
    caveats: ['Shorter than Fokker 100. Rear-mounted engines; T-tail. Two overwing exits. No public ARFF hazard-location chart located.']
  });

  /* ── Hazard reference merge (Embraer public, ATR public, others limited) ── */
  var REF = global.ARFF_REF;
  if (REF) {
    Object.assign(REF, {
      'e195-e2': {
        source: 'Embraer E195-E2 Airport Planning Manual; Embraer E2 Emergency Rescue Information (public) — paraphrased',
        flammable: 'Fuel: wing tanks only (approx. 8,075 L / 2,134 US gal each). Also hazardous: hydraulic reservoirs and brake accumulators in the main wheel wells; engine oil tanks on the right side of each engine; APU oil tank and fuel line in the tail; crew oxygen bottle in the forward baggage compartment; portable oxygen bottles in the cabin.',
        batteries: 'Main battery in the forward baggage compartment. APU battery in the tail cone.',
        composite: 'Composite: radome, engine nacelle fairings, fixed wing leading- and trailing-edge panels, flap-track fairings, aileron and spoiler skins, vertical stabiliser tip and trailing edge, rudder, tailcone, horizontal stabiliser leading edge, winglets.',
        controls: 'On the flight deck: battery switch OFF; APU master switch OFF; APU fire switch PULL; engine fire switches PULL (push and hold release button if not lit); fuel control switches CUTOFF; thrust levers to idle.',
        access: 'Three floor-level Type I doors (forward left passenger, forward right service, aft left passenger) plus a Type IV ventral tailcone exit. NO overwing exits. Aft right is a cargo door. Externally operable openings banded with a 2 in contrasting colour.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      },
      'atr42-600': {
        source: 'ATR 42-600 Airport Planning Manual; ATR Crash Crew Chart (public); FDOT ARFF Guide (2011) — paraphrased',
        flammable: 'Fuel: wing tanks only (approx. 1,750 L / 462 US gal each). Also hazardous: hydraulic reservoirs and brake accumulators in the main wheel wells (gear retracts into nacelles); engine oil tanks in the nacelles; portable oxygen bottles in the cabin. No APU oil system.',
        batteries: 'Main battery in the forward baggage compartment (below flight deck). No APU battery.',
        composite: 'Composite parts: radome, propeller spinners, engine nacelle fairings, wing leading-edge panels, horizontal and vertical stabiliser tips, control surface skins.',
        controls: 'On the flight deck: battery switch OFF; engine condition levers / fuel control levers to FUEL OFF; fire T-handles PULL (two). No APU to secure.',
        access: 'Two floor-level Type I doors (forward left passenger, aft right passenger). Forward right is a service door; aft left is a cargo door. Two Type III overwing exits. High wing — ground access to doors is low; overwing exits are at wing level.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      },
      'bae146-300': {
        source: 'BAe 146 / Avro RJ Airport Planning Manual — no public ARFF hazard-location chart located',
        pending: 'Awaiting source / SME — no manufacturer ARFF crash-crew chart located for BAe 146 / Avro RJ. High wing and four engines are unique hazards. T-tail.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      },
      'saab340b': {
        source: 'Saab 340 Airport Planning Manual; FAA TCDS A44EU — no public ARFF hazard-location chart located',
        pending: 'Awaiting source / SME — no manufacturer ARFF crash-crew chart located for Saab 340. High wing, small turboprop, single passenger door. Propeller disc hazard.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      },
      'f70': {
        source: 'Fokker 70/100 Airport Planning Manual — no public ARFF hazard-location chart located',
        pending: 'Awaiting source / SME — no manufacturer ARFF crash-crew chart located for Fokker 70. FDOT guide covers Fokker 100 but not 70 in detail. Rear-mounted engines; T-tail.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      }
    });
  }
})(window);