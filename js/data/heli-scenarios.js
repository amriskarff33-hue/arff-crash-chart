/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   Helicopter emergency situations — 8 helicopter-specific response cards
   -------------------------------------------------------------------------
   The fixed-wing chart has 16 situations; helicopters get their OWN set,
   because rotorcraft incidents follow different rules (disc radius, the
   downhill side, underfloor fuel cells, float bags, ADELT, running rotors).

   Doctrine is paraphrase of:
     · IFTC "FFR — Incidents involving Helicopters" (2005)   [drive: HEMS]
     · ICAO Heliport Manual context
     · General ARFF practice (IFSTA aerial-fires apparatus, ch. 12)
   Nothing here is a quotation. All cards are DRAFT until SME-checked.
   ========================================================================= */

var HELI_SCENARIOS = [
  {
    id: 'rotorstrike',
    order: 1,
    title: 'Main rotor strike',
    short: 'Main rotor strike',
    severity: 'critical',
    icon: 'rotor',
    summary: 'Blades striking the ground, a vehicle, fence line or the fuselage during a hard, running or dynamic-rollover incident. Blade fragments become high-velocity projectiles, and a mast that fails can drop the whole rotor assembly onto the cabin.',
    hazards: [
      'Rotating or wind-milling blades continue to throw debris — fragments cut through crews and hose',
      'A struck blade can curl and strike the cabin, or shed its tip into the disc path',
      'Mast or gearbox damage can shear the rotor head off the airframe',
      'A tilting fuselage may roll once the blades have gone'
    ],
    signs: [
      'Curled or shredded blade tips, or one blade lower than the others',
      'Marred ground, fence or structure at blade height',
      'Airframe leaning or rocking; reported "low rotor RPM" or tail clearance issues'
    ],
    actions: [
      'Approach only when the blades have stopped, or on the pilot\u2019s explicit rotor-control decision',
      'Approach from the downhill side, in view of the pilot, well outside the disc radius',
      'If the rotors stay armed, never pass under or within the disc — route crews around the full 360\u00b0 circle',
      'Guard against rollover movement of the leaning airframe; chock skids on the safe side'
    ],
    cautions: [
      'Crew members chasing a moving blade to "stop it with a branch"',
      'Approaching from the tail, inside the disc, or downwind of blade debris',
      'Assuming the blades are stopped because the disc "looks still" from one angle'
    ],
    source: 'Paraphrased from IFTC \u201cFFR \u2014 Incidents involving Helicopters\u201d (2005) and ICAO Heliport Manual context.'
  },
  {
    id: 'running',
    order: 2,
    title: 'Running incident (rotors turning)',
    short: 'Running incident',
    severity: 'critical',
    icon: 'rotor',
    summary: 'A live incident while the rotors are turning and the pilot is at the controls \u2014 a hot refuel, hydraulic or electrical failure, or a cabin/crew problem during running operations. Governed rotors stay at flying RPM on command, so the disc is lethal even at low throttle.',
    hazards: [
      'The disc circle is a death zone \u2014 blade path plus debris throw',
      'A rotor governor can keep the disc turning while the helicopter sits still',
      'The pilot cannot see approach sectors \u2014 body-rotated behind and low angles are blind to the crew',
      'Tools or equipment lifted into the disc become projectiles'
    ],
    signs: [
      'Rotors turning, pilot at the controls, doors shut or opening on signal',
      'Pilot using marshalling signals to pass instructions to fire crews',
      'Smoke or fuel associated with the live-running configuration'
    ],
    actions: [
      'Approach crouched, in view of the pilot, from the downhill side',
      'Let the pilot control the situation \u2014 take your direction from his or her signals',
      'If intervention is required, get the helicopter shut down, or moved clear of the 360\u00b0 axes',
      'Keep tools and hose below waist height where the disc dictates'
    ],
    cautions: [
      'Approaching inside the disc radius "because it is only idling"',
      'Signalling to the pilot from a blind sector behind the cabin',
      'Raising an aerial or hose stream into the rotor path'
    ],
    source: 'Paraphrased from IFTC \u201cFFR \u2014 Incidents involving Helicopters\u201d (2005) and ICAO Heliport Manual context.'
  },
  {
    id: 'tailrotor',
    order: 3,
    title: 'Tail rotor failure / yaw control loss',
    short: 'Tail rotor failure',
    severity: 'critical',
    icon: 'tailrotor',
    summary: 'A tail-rotor problem \u2014 belt or driveshaft failure, strike, bearing seizure \u2014 leaves the pilot with little or no yaw control. The helicopter can rotate violently on touchdown or swing the tail through the crew\u2019s positions.',
    hazards: [
      'Tail-rotor disintegration throws shrapnel into the tail cone and cabin',
      'The helicopter can yaw or spin unpredictably at touchdown',
      'The tail-rotor zone becomes an uncontrolled hazard when the pilot loses command'
    ],
    signs: [
      'Reported "tail rotor failure", "pedal control lost", or "low rotor RPM"',
      'Pilot fighting the pedals; nose swinging on the approach',
      'Tail-cone damage or a struck tail rotor'
    ],
    actions: [
      'Treat as an uncommanded-motion incident \u2014 keep every crew position clear of the tail arc',
      'Expect a hard touchdown and possible rollover; stand by on the downhill side',
      'Keep the tail zone clear until the rotors are confirmed stopped and the airframe is chocked',
      'Work with ATC/operator to close the affected area to traffic'
    ],
    cautions: [
      'Standing anywhere in the tail-rotor arc \u2014 including behind the disc circle',
      'Treating a stopped tail rotor as safe to touch before the head is also stopped',
      'Presuming the pilot can hold a stable approach'
    ],
    source: 'Paraphrased from IFTC \u201cFFR \u2014 Incidents involving Helicopters\u201d (2005) and ICAO Heliport Manual context.'
  },
  {
    id: 'hardlanding',
    order: 4,
    title: 'Hard / heavy landing',
    short: 'Hard landing',
    severity: 'high',
    icon: 'hardland',
    summary: 'A heavy touchdown after engine failure, autorotation, settling with power or pilot error. The skids and under-floor structure absorb the impact \u2014 and the fuel cells and battery sit under that same floor.',
    hazards: [
      'Ruptured fuel cells and lines under the floor and seats',
      'Collapsed skids or glass-fibre landing gear, tilting the cabin',
      'Rollover onto the cabin side, trapping occupants',
      'Occupants may be injured and unable to self-evacuate'
    ],
    signs: [
      'Bent skid cross-tubes, a tilted attitude or one skid collapsed',
      'Fuel leaking under the cabin',
      'Windows cracked; occupants not moving or calling'
    ],
    actions: [
      'Approach like a crash \u2014 in view of the pilot, downhill side, disc clear',
      'Isolate the battery and blanket any fuel spill under the cabin',
      'Extricate through exits away from the spill side',
      'Chock the skids and guard against the airframe settling or rolling'
    ],
    cautions: [
      'Rocking or jacking a rolled airframe to free an occupant',
      'Cutting through components that may still be electrically live',
      'Pinching a fuel cell with spreaders while cutting floor panels'
    ],
    source: 'Paraphrased from IFTC \u201cFFR \u2014 Incidents involving Helicopters\u201d (2005) and ICAO Heliport Manual context.'
  },
  {
    id: 'engfire',
    order: 5,
    title: 'Engine fire (shutdown or running)',
    short: 'Engine fire',
    severity: 'critical',
    icon: 'engine',
    summary: 'A turboshaft (or piston, on AvGas types) fire in the engine bay \u2014 in flight, after landing, or while the rotors are still driving the systems.',
    hazards: [
      'The burning engine heats the fuselage skin and the main gearbox above it',
      'Fuel lines feed through the same bay',
      'On piston/AvGas types, explosive vapours pool low off the spill',
      'A running-rotors configuration keeps the pilot in command of shutdown'
    ],
    signs: [
      'Smoke from the cowl area; flame at the exhaust or intake',
      'Pilot shutting down and pulling the engine',
      'Reported engine fire warning or hot-switch activation'
    ],
    actions: [
      'Get the pilot to shut down, or cut fuel to the burning engine',
      'Attack through the cowl openings and baffles \u2014 foam or clean agent into the engine bay',
      'Protect a straight line from the bay to the outside of the fuselage',
      'Cool the bay and the gearbox above it after the visible flame is out'
    ],
    cautions: [
      'Opening hot cowls unprotected',
      'Ignoring the rotor brake and the need to secure an armed helicopter',
      'Re-energising the starter or ignition while fire is present'
    ],
    source: 'Paraphrased from IFTC \u201cFFR \u2014 Incidents involving Helicopters\u201d (2005) and ICAO Heliport Manual context.'
  },
  {
    id: 'fuelfire',
    order: 6,
    title: 'Post-incident fuel fire under the cabin',
    short: 'Fuel fire under cabin',
    severity: 'critical',
    icon: 'fuel',
    summary: 'Crash-induced rupture of the underfloor fuel cells \u2014 the classic helicopter outcome, where fire works under the cabin floor while rescue is still in progress.',
    hazards: [
      'Fuel pooling beneath the floor and the occupants\u2019 seats',
      'Flashover into the cabin through floor penetrations and seat tracks',
      'Magnesium and alloy components can continue burning under the tail',
      'AvGas on piston types pools explosive vapour low off the spill'
    ],
    signs: [
      'Fuel pooling; fire showing under the fuselage',
      'Heat haze and smoke working up through the floor before visible flame',
      'Occupants moving to exits while the floor heats'
    ],
    actions: [
      'Hit the spill and the fire simultaneously \u2014 one line to the burning cell, one to the seat of the fire under the floor',
      'Control the spread before committing rescue crews',
      'Keep the turbine and tail areas protected from re-flash',
      'Use monitor-then-handline discipline \u2014 sweep the spill, then attack the seat of the fire'
    ],
    cautions: [
      'Walking through pooled fuel to reach the cabin',
      'Stopping the line feed so the floor fire rebuilds unseen',
      'Putting all capacity on visible flame while the floor fire re-flashes'
    ],
    variants: {
      r44: {
        hazards: [
          'Fuel pooling beneath the floor and the occupants\u2019 seats',
          'Flashover into the cabin through floor penetrations and seat tracks',
          'Magnesium and alloy components can continue burning under the tail',
          'AvGas \u2014 explosive vapours pool low; a wide vapour-exclusion zone is required'
        ]
      }
    },
    source: 'Paraphrased from IFTC \u201cFFR \u2014 Incidents involving Helicopters\u201d (2005) and ICAO Heliport Manual context.'
  },
  {
    id: 'battery',
    order: 7,
    title: 'Battery fire / electrical short',
    short: 'Battery fire',
    severity: 'high',
    icon: 'battery',
    summary: 'Lithium-ion main or auxiliary battery thermal runaway \u2014 increasingly common on modern types \u2014 or a lead-acid failure on older machines. The battery bay sits close to the cabin and to fuel.',
    hazards: [
      'Thermal runaway releases heat and toxic, flammable vent gas',
      'Li-ion packs can vent and reignite for tens of minutes after the outward flame is out',
      'The battery bay is close to the cabin and under-floor fuel',
      'On lead-acid types, vented hydrogen needs ventilation before the bay is opened'
    ],
    signs: [
      'Burning smell; smoke from the battery bay or avionics bay',
      'Pack bulging, hissing or venting',
      'Reported electrical smoke or battery failure warning'
    ],
    actions: [
      'Evacuate the cabin if smoke is inside',
      'Cool the pack continuously with water \u2014 a burning Li-ion pack is not "out" until it has been cooled and held',
      'Stand clear of the venting direction; tail-side crews watch the pack',
      'Ventilate the cabin after the pack is stabilised before re-entry'
    ],
    cautions: [
      'Reopening a cooled battery bay before the pack is confirmed stable',
      'Using clean agent instead of water cooling on a thermal-runaway pack',
      'Touching a bulging or hot pack'
    ],
    variants: {
      h125: {
        hazards: [
          'Li-ion main battery \u2014 thermal runaway can reignite long after the visible flame is out',
          'Vented gas is toxic and flammable \u2014 crews approach from windward',
          'The battery bay is close to the cabin and under-floor fuel'
        ]
      },
      h130: {
        hazards: [
          'Li-ion main battery \u2014 thermal runaway can reignite long after the visible flame is out',
          'Vented gas is toxic and flammable \u2014 crews approach from windward',
          'The battery bay is close to the cabin and under-floor fuel'
        ]
      },
      h145: {
        hazards: [
          'Li-ion main battery \u2014 thermal runaway can reignite long after the visible flame is out',
          'Vented gas is toxic and flammable \u2014 crews approach from windward',
          'The battery bay is close to the cabin and under-floor fuel'
        ]
      },
      aw109: {
        hazards: [
          'Battery fit varies by build \u2014 Li-ion on modern deliveries, vented lead-acid on older ones',
          'Li-ion thermal runaway can reignite long after the visible flame is out',
          'Vented gas is toxic and flammable \u2014 crews approach from windward'
        ]
      },
      b206: {
        hazards: [
          'Lead-acid battery \u2014 vented hydrogen is explosive in a confined bay',
          'Ventilate the cabin and battery bay area before opening panels',
          'Battery shorts can start an electrical fire behind the avionics panel'
        ]
      },
      r44: {
        hazards: [
          'Lead-acid battery \u2014 vented hydrogen is explosive in a confined bay',
          'Ventilate the cabin and battery bay area before opening panels',
          'Battery shorts can start an electrical fire behind the avionics panel'
        ]
      },
      b412: {
        hazards: [
          'Lead-acid battery \u2014 vented hydrogen is explosive in a confined bay',
          'Ventilate the cabin and battery bay area before opening panels',
          'Battery shorts can start an electrical fire behind the avionics panel'
        ]
      },
      s92: {
        hazards: [
          'Battery fit varies by build \u2014 Li-ion auxiliary packs coexist with lead-acid on some configurations',
          'Li-ion thermal runaway can reignite long after the visible flame is out',
          'Vented gas is toxic and flammable \u2014 crews approach from windward'
        ]
      }
    },
    source: 'Paraphrased from IFTC \u201cFFR \u2014 Incidents involving Helicopters\u201d (2005), ICAO Heliport Manual context and general Li-ion fire guidance.'
  },
  {
    id: 'ditching',
    order: 8,
    title: 'Ditching / landing on water',
    short: 'Ditching',
    severity: 'high',
    icon: 'ditch',
    summary: 'A forced landing on water, a coastal overrun, or a winch scenario on the shoreline. Float bags deploy on many types, the ADELT beacon is armed, and \u2014 unless fuel is burning on the surface \u2014 water is the evacuation route, not the hazard.',
    hazards: [
      'Float bags deploy explosively \u2014 crews standing beside a hub, or a fire stream hitting a bag, get knocked over',
      'A direct jet on an inflated bag or float actuator can deflate it',
      'Fuel burning on the water surface blocks the escape route',
      'Saltwater environment keeps ignition sources live'
    ],
    signs: [
      'Floats or float bags deployed; water over the skids',
      'ADELT locating beacon transmitting',
      'Fuel sheen or fire on the water'
    ],
    actions: [
      'Rescue from the water side; anticipate the airframe turning over',
      'Do not direct a fire stream at inflated float bags or float actuators (IFTC)',
      'If fuel burns on the water, protect the escape route downwind from the fire',
      'Account for the ADELT beacon in the rescue picture \u2014 it transmits a locating signal'
    ],
    cautions: [
      'Standing beside wheel hubs while bags deploy',
      'Directing a jet at floats to "keep them cool"',
      'Assuming ignition sources do not exist in the salt environment'
    ],
    variants: {
      aw139: {
        hazards: [
          'Float bags deploy explosively \u2014 crews standing beside a hub, or a fire stream hitting a bag, get knocked over',
          'A direct jet on an inflated bag or float actuator can deflate it',
          'Rotorcraft is offshore-configured \u2014 expect floats and life-raft equipment to be rigged',
          'Fuel burning on the water surface blocks the escape route'
        ]
      },
      h225: {
        hazards: [
          'Float bags deploy explosively \u2014 crews standing beside a hub, or a fire stream hitting a bag, get knocked over',
          'A direct jet on an inflated bag or float actuator can deflate it',
          'Rotorcraft is offshore-configured \u2014 expect floats and life-raft equipment to be rigged',
          'Fuel burning on the water surface blocks the escape route'
        ]
      },
      s92: {
        hazards: [
          'Float bags deploy explosively \u2014 crews standing beside a hub, or a fire stream hitting a bag, get knocked over',
          'A direct jet on an inflated bag or float actuator can deflate it',
          'Rotorcraft is offshore-configured \u2014 expect floats and life-raft equipment to be rigged',
          'A direct water application to a bag can also risk retraction under a loaded airframe'
        ]
      }
    },
    source: 'Paraphrased from IFTC \u201cFFR \u2014 Incidents involving Helicopters\u201d (2005) and ICAO Heliport Manual context.'
  }
];

/* ── Helpers ───────────────────────────────────────────────────────────── */

function heliScenarioById(id) {
  return HELI_SCENARIOS.find((s) => s.id === id) || null;
}

/**
 * Return a helicopter scenario with any type-specific variant merged in.
 * Array fields supplied by the variant replace the base array outright.
 */
function heliScenarioFor(scenario, heliId) {
  const variant = (scenario.variants && scenario.variants[heliId]) || {};
  const merged = Object.assign({}, scenario, variant);
  merged.variants = scenario.variants;
  merged.isVariant = Object.keys(variant).length > 0;
  return merged;
}

/** Helicopter scenarios ordered for display. */
function heliScenariosOrdered() {
  return HELI_SCENARIOS.slice().sort((a, b) => a.order - b.order);
}