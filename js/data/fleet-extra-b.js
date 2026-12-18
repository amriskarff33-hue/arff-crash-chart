/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   FLEET EXPANSION · BATCH B
   -------------------------------------------------------------------------
   Boeing 777F, MD-83, MD-90, MD-11, DC-10-30. Appends to ARFF_AIRCRAFT and
   merges into ARFF_REF. Classic script, `var` on window, no dependencies.
   ========================================================================= */

(function (global) {
  'use strict';

  var AC = global.ARFF_AIRCRAFT;
  if (!AC) return;

  /* ── B777F ───────────────────────────────────────────────────────────── */
  AC.push({
    id: 'b777f',
    name: '777F',
    icao: 'B77F',
    maker: 'Boeing',
    family: '777',
    artKey: 'wideTwin',
    engines: { count: 2, type: 'Jet', models: 'General Electric GE90-110B1' },
    specs: { paxMax: 0, paxTypical: 0, cockpitCrew: 2, cabinCrew: 0, aisles: 1 },
    fuel: { litres: 181280, usgal: 47894, note: 'Standard tank fit; cargo freighter.' },
    dims: { lengthM: 63.73, spanM: 64.80, heightM: 18.50, widthM: 6.19, wheelbaseM: 25.9, trackM: 12.10 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 6, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 4, overwing: 0,
      notes: 'Two floor-level Type A main deck cargo doors (forward and aft, left side). Two floor-level Type I crew entry doors (left side, forward and aft). No overwing exits. Large main deck cargo door (3.4 m × 2.7 m) forward of wing.' },
    arff: { icaoCat: 9, faaIndex: 'E', icaoWhy: 'length 63.73 m (61–76 m band), width 6.19 m (<7 m) — Cat 9' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main battery in forward cargo compartment; APU battery in tail',
      engineShutoff: 'Overhead panel, engine master switches',
      fuelShutoff: 'Overhead panel fire handles'
    },
    smeChecked: false,
    sources: [
      'Boeing 777F Airplane Characteristics for Airport Planning',
      'Boeing D6-7829 Rev 32 (paraphrased)'
    ],
    caveats: ['Freighter only; no passenger cabin. Main deck cargo door is the primary access. Six-wheel main gear bogies — heavier ground loading.']
  });

  /* ── MD-83 ───────────────────────────────────────────────────────────── */
  AC.push({
    id: 'md-83',
    name: 'MD-83',
    icao: 'MD83',
    maker: 'McDonnell Douglas',
    family: 'MD-80',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'Pratt & Whitney JT8D-219' },
    specs: { paxMax: 172, paxTypical: 155, cockpitCrew: 2, cabinCrew: 4, aisles: 1 },
    fuel: { litres: 21760, usgal: 5748, note: 'Standard tank fit; aux tanks optional.' },
    dims: { lengthM: 45.07, spanM: 32.89, heightM: 9.14, widthM: 3.28, wheelbaseM: 18.3, trackM: 6.35 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 6, overwing: 2,
      notes: 'Four floor-level Type I doors (1 fwd / 1 aft per side) plus two Type III overwing exits. Aft ventral airstair is standard.' },
    arff: { icaoCat: 7, faaIndex: 'C', icaoWhy: 'length 45.07 m (39–49 m band), width 3.28 m (<4 m) — Cat 7' },
    systems: {
      apu: 'Tail cone (optional; many airframes lack APU)',
      batteries: 'Main battery in forward cargo compartment; APU battery in tail if fitted',
      engineShutoff: 'Overhead panel, engine start levers',
      fuelShutoff: 'Overhead panel fire T-handles'
    },
    smeChecked: false,
    sources: [
      'McDonnell Douglas MD-80 Airplane Characteristics for Airport Planning',
      'FAA TCDS A6WE (MD-80 series)'
    ],
    caveats: ['Aft-mounted engines; T-tail. Ventral airstair at tail. No APU on many airframes — verify with crew.']
  });

  /* ── MD-90 ───────────────────────────────────────────────────────────── */
  AC.push({
    id: 'md-90',
    name: 'MD-90',
    icao: 'MD90',
    maker: 'McDonnell Douglas',
    family: 'MD-90',
    artKey: 'regionalJet',
    engines: { count: 2, type: 'Jet', models: 'IAE V2525-D5 or V2528-D5' },
    specs: { paxMax: 172, paxTypical: 155, cockpitCrew: 2, cabinCrew: 4, aisles: 1 },
    fuel: { litres: 21760, usgal: 5748, note: 'Standard tank fit.' },
    dims: { lengthM: 46.51, spanM: 32.89, heightM: 9.14, widthM: 3.28, wheelbaseM: 19.3, trackM: 6.35 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 2, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 6, overwing: 2,
      notes: 'Four floor-level Type I doors (1 fwd / 1 aft per side) plus two Type III overwing exits. Aft ventral airstair is standard.' },
    arff: { icaoCat: 7, faaIndex: 'C', icaoWhy: 'length 46.51 m (39–49 m band), width 3.28 m (<4 m) — Cat 7' },
    systems: {
      apu: 'Tail cone (optional)',
      batteries: 'Main battery in forward cargo compartment; APU battery in tail if fitted',
      engineShutoff: 'Overhead panel, engine start levers',
      fuelShutoff: 'Overhead panel fire T-handles'
    },
    smeChecked: false,
    sources: [
      'McDonnell Douglas MD-90 Airplane Characteristics for Airport Planning',
      'FAA TCDS A6WE (MD-90 series)'
    ],
    caveats: ['Longer fuselage than MD-83; IAE V2500 engines are larger diameter. Aft-mounted engines; T-tail. Ventral airstair.']
  });

  /* ── MD-11 ───────────────────────────────────────────────────────────── */
  AC.push({
    id: 'md-11',
    name: 'MD-11',
    icao: 'MD11',
    maker: 'McDonnell Douglas',
    family: 'MD-11',
    artKey: 'wideTwin',
    engines: { count: 3, type: 'Jet', models: 'General Electric CF6-80C2 or Pratt & Whitney PW4000' },
    specs: { paxMax: 410, paxTypical: 298, cockpitCrew: 2, cabinCrew: 8, aisles: 2 },
    fuel: { litres: 136350, usgal: 36026, note: 'Standard tank fit; includes centre and tail tanks.' },
    dims: { lengthM: 61.61, spanM: 51.77, heightM: 17.82, widthM: 5.84, wheelbaseM: 24.4, trackM: 11.00 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 8, overwing: 0,
      notes: 'Eight floor-level Type A doors (four per side). No overwing exits. Tail-mounted engine #2 intake at base of vertical stabiliser.' },
    arff: { icaoCat: 9, faaIndex: 'E', icaoWhy: 'length 61.61 m (61–76 m band), width 5.84 m (<7 m) — Cat 9' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main battery in forward avionics bay; APU battery in tail',
      engineShutoff: 'Overhead panel, engine start levers (three)',
      fuelShutoff: 'Overhead panel fire T-handles (three)'
    },
    smeChecked: false,
    sources: [
      'McDonnell Douglas MD-11 Airplane Characteristics for Airport Planning',
      'FAA TCDS A6WE (MD-11 series)'
    ],
    caveats: ['Three engines: two underwing, one tail-mounted (intake at base of vertical fin). The schematic (wideTwin) shows only underwing engines — tail engine not drawn. Verify engine #2 shutdown with crew.']
  });

  /* ── DC-10-30 ────────────────────────────────────────────────────────── */
  AC.push({
    id: 'dc-10-30',
    name: 'DC-10-30',
    icao: 'DC10',
    maker: 'McDonnell Douglas',
    family: 'DC-10',
    artKey: 'wideTwin',
    engines: { count: 3, type: 'Jet', models: 'General Electric CF6-50C2' },
    specs: { paxMax: 380, paxTypical: 270, cockpitCrew: 3, cabinCrew: 8, aisles: 2 },
    fuel: { litres: 138560, usgal: 36604, note: 'Standard tank fit; includes centre and tail tanks.' },
    dims: { lengthM: 55.35, spanM: 50.39, heightM: 17.60, widthM: 5.84, wheelbaseM: 22.5, trackM: 11.00 },
    gear: { mainLegs: 2, mainWheelsPerLeg: 4, noseWheels: 2, config: 'Tricycle, retractable' },
    exits: { total: 8, overwing: 0,
      notes: 'Eight floor-level Type A doors (four per side). No overwing exits. Tail-mounted engine #2 intake at base of vertical stabiliser. Three-person flight crew standard.' },
    arff: { icaoCat: 8, faaIndex: 'D', icaoWhy: 'length 55.35 m (49–61 m band), width 5.84 m (<7 m) — Cat 8' },
    systems: {
      apu: 'Tail cone',
      batteries: 'Main battery in forward avionics bay; APU battery in tail',
      engineShutoff: 'Overhead panel, engine start levers (three)',
      fuelShutoff: 'Overhead panel fire T-handles (three)'
    },
    smeChecked: false,
    sources: [
      'McDonnell Douglas DC-10 Airplane Characteristics for Airport Planning',
      'FAA TCDS A22WE (DC-10 series)'
    ],
    caveats: ['Three engines: two underwing, one tail-mounted (intake at base of vertical fin). The schematic (wideTwin) shows only underwing engines — tail engine not drawn. Three-person crew. Verify engine #2 shutdown with crew.']
  });

  /* ── Hazard reference merge (Boeing D6-7829; MD/Dc limited public ARFF) ── */
  var REF = global.ARFF_REF;
  if (REF) {
    Object.assign(REF, {
      'b777f': {
        source: 'Boeing D6-7829 Rev 32 (30 Apr 2024), "Airplane Rescue and Fire Fighting Information" — paraphrased',
        flammable: 'Fuel: wing tanks and centre tank; total approx. 181,280 L / 47,894 US gal. Also hazardous: the A, B and C hydraulic reservoirs and brake accumulators in the main wheel wells; APU oil tank and fuel line; engine oil tanks; crew oxygen bottle in forward cargo area; portable oxygen bottles in crew rest area.',
        batteries: 'Main battery in forward cargo compartment. APU battery in tail. ELT fitted as installed.',
        composite: 'Composite: radome, fixed wing leading- and trailing-edge panels, flap-track fairings, aileron and spoiler skins, vertical stabiliser tip and trailing edge, rudder, tailcone, engine nacelles, thrust reversers, nose landing-gear doors.',
        controls: 'On the flight deck: battery switch (lift guard, then OFF); APU master switch OFF; APU fire switch PULL; two engine fire switches PULL (push and hold release button if not lit); fuel control switches CUTOFF; thrust levers to idle.',
        access: 'Two main deck cargo doors (forward and aft, left side) and two crew entry doors (left side, forward and aft). Externally operable openings banded with a 2 in contrasting colour. Cut-in areas need powered cutting equipment.',
        fireground: global.ARFF_FIREGROUND_BOEING
      },
      'md-83': {
        source: 'McDonnell Douglas MD-80 Airport Planning Document; FAA TCDS A6WE — no public ARFF hazard-location chart located',
        pending: 'Awaiting source / SME — per-item hazard locations not yet transcribed to text. The MD-80/90 crash-crew chart pages are bundled with this app; see the "Crash chart" section on this page.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      },
      'md-90': {
        source: 'McDonnell Douglas MD-90 Airport Planning Document; FAA TCDS A6WE — no public ARFF hazard-location chart located',
        pending: 'Awaiting source / SME — per-item hazard locations not yet transcribed to text. The MD-80/90 crash-crew chart pages are bundled with this app; see the "Crash chart" section on this page.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      },
      'md-11': {
        source: 'McDonnell Douglas MD-11 Airport Planning Document — no public ARFF hazard-location chart located',
        pending: 'Awaiting source / SME — per-item hazard locations not yet transcribed to text. The MD-11 crash-crew chart pages (Boeing D6-7829) are bundled with this app; see the "Crash chart" section on this page. Tail engine intake at vertical fin base is a unique hazard.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      },
      'dc-10-30': {
        source: 'McDonnell Douglas DC-10 Airport Planning Document — no public ARFF hazard-location chart located',
        pending: 'Awaiting source / SME — per-item hazard locations not yet transcribed to text. The DC-10 crash-crew chart pages (Boeing D6-7829) are bundled with this app; see the "Crash chart" section on this page. Tail engine intake at vertical fin base is a unique hazard. Three-person crew.',
        fireground: global.ARFF_FIREGROUND_GENERIC
      }
    });
  }
})(window);