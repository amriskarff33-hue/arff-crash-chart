/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   AIRCRAFT-SPECIFIC DETAIL PHOTOGRAPHS
   --------------------------------------------------------------------------
   Photographs showing specific aircraft systems (landing gear, brakes,
   wheels, etc.) for individual aircraft types, used on the scenario detail
   page and in the Familiarization walk-around strip.

   ── Provenance ────────────────────────────────────────────────────────────
   These images come from the AM RISK & TRAINING training image library and
   are bundled locally so the chart still works with no network. They are
   illustrative hazard photographs for internal training use only — each card
   still says it is not an approved SOP.

   ── Structure ─────────────────────────────────────────────────────────────
   AIRCRAFT_DETAIL_PHOTOS[scenarioId][aircraftId] = photoObject
   Each photoObject: src, alt, caption, credit, license, licenseUrl, source

   Systems are grouped into families (an A320 and an A321 share brakes and
   gear; a 737 and a 737 MAX do too), so each family shows a distinct image
   instead of every type on the fleet showing the same one.

   To change a family's picture, edit HOTBRAKE_FAMILY / another _FAMILY map
   below and point it at a key in the relevant photo pool.
   ========================================================================= */

/* ── Hot brakes / wheel fire ────────────────────────────────────────────── */

var HOTBRAKE_PHOTOS = {

  /* Real wheel-and-brake fire on an airliner at OR Tambo International.
     Eight different frames of the same incident. */
  'wheel-fire-02': {
    src: 'assets/photos/detail/hb-wheel-fire-02.jpg',
    alt: 'Wheel and brake fire on an airliner at OR Tambo International.',
    caption: 'The same wheel and brake fire seen from a different angle. The ' +
      'tyre can let go without warning — never stand in the wheel plane.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },

  /* Airline main-wheel brake and tyre in ground service. */
  'brake-01': {
    src: 'assets/photos/detail/hb-brake-001.jpg',
    alt: 'Main-wheel brake and tyre on an airliner in ground service.',
    caption: 'A main-wheel brake and tyre on an airliner in ground service. ' +
      'This is the heat sink a hot-brake event centres on.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'brake-02': {
    src: 'assets/photos/detail/hb-brake-002.jpg',
    alt: 'Main-wheel brake and tyre on an airliner in ground service.',
    caption: 'A main-wheel brake and tyre in ground service. A brake this size ' +
      'stores the energy of a heavyweight landing as heat.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'brake-03': {
    src: 'assets/photos/detail/hb-brake-003.jpg',
    alt: 'Main-wheel brake and tyre on an airliner in ground service.',
    caption: 'An airliner main-wheel brake and tyre. After a rejected take-off ' +
      'the pack can heat-soak long after the aircraft stops.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'brake-04': {
    src: 'assets/photos/detail/hb-brake-004.jpg',
    alt: 'Main-wheel brake and tyre on an airliner in ground service.',
    caption: 'A main-wheel brake and tyre on the ground. Cooling the heat sink ' +
      'takes far longer than knocking the flame down.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'brake-05': {
    src: 'assets/photos/detail/hb-brake-005.jpg',
    alt: 'Main-wheel brake and tyre on an airliner in ground service.',
    caption: 'An airliner main gear wheel and brake. A seized or dragging ' +
      'brake is a fire risk from taxy speed upward.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'brake-06': {
    src: 'assets/photos/detail/hb-brake-006.jpg',
    alt: 'Main-wheel brake and tyre on an airliner in ground service.',
    caption: 'A main-wheel brake and tyre during a ground inspection. Check ' +
      'for heat and smoke at both the wheel and the bay above it.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'brake-07': {
    src: 'assets/photos/detail/hb-brake-007.jpg',
    alt: 'Main-wheel brake and tyre on an airliner in ground service.',
    caption: 'An airliner wheel and brake on the ground. A hot brake can ignite ' +
      'the tyre minutes after the aircraft has parked.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'brake-08': {
    src: 'assets/photos/detail/hb-brake-008.jpg',
    alt: 'Main-wheel brake and tyre on an airliner in ground service.',
    caption: 'A main-wheel brake and tyre in ground service. Fusible plugs in ' +
      'the wheel release tyre pressure before it bursts.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'brake-09': {
    src: 'assets/photos/detail/hb-brake-009.jpg',
    alt: 'Main-wheel brake and tyre on an airliner in ground service.',
    caption: 'An airliner main-wheel brake and tyre. The wheel plane is the ' +
      'danger axis if the tyre lets go.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'brake-10': {
    src: 'assets/photos/detail/hb-brake-010.jpg',
    alt: 'Main-wheel brake and tyre on an airliner in ground service.',
    caption: 'A main-wheel brake and tyre on the ground. Treat any leak near a ' +
      'hot brake as a fire risk.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },

  /* Boeing 747 main gear failure. */
  '747-gear': {
    src: 'assets/photos/detail/hb-747-gear.jpg',
    alt: 'Boeing 747 main landing gear after a gear failure.',
    caption: 'A Boeing 747 main landing gear after a gear failure. A collapsed ' +
      'main leg sits directly under the wing tank it can rupture.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },

  /* Outsize Airbus transport (A300-family) main gear. */
  'beluga-gear': {
    src: 'assets/photos/detail/hb-beluga-gear.jpg',
    alt: 'Outsize Airbus transport main landing gear.',
    caption: 'Main landing gear on an outsize Airbus transport (A300 family). ' +
      'Bogies this size concentrate a lot of brake heat in a small area.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },

  /* Turboprop on a collapsed main gear. */
  'saab-gear': {
    src: 'assets/photos/detail/hb-saab-gear.jpg',
    alt: 'A regional turboprop resting on a collapsed main landing gear.',
    caption: 'A regional turboprop resting on a collapsed main landing gear. ' +
      'Light aircraft still carry a full fuel load in the wing above the gear.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },

  /* A380 nose landing gear. */
  'a380-nose-gear': {
    src: 'assets/photos/detail/hb-a380-nose-gear.jpg',
    alt: 'Airbus A380 nose landing gear.',
    caption: 'Airbus A380 nose landing gear. The nose-gear bay is a confined ' +
      'space packed with hydraulics and electrics.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },

  /* Main wheel and tyre of a regional airliner, shop view. */
  'wheel-01': {
    src: 'assets/photos/detail/hb-wheel-01.jpg',
    alt: 'Main wheel and tyre of a regional airliner.',
    caption: 'A main wheel and tyre off the aircraft. The wheel and brake are ' +
      'worked as one unit; heat damage shows on the tyre, wheel and fusible plugs.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'wheel-02': {
    src: 'assets/photos/detail/hb-wheel-02.jpg',
    alt: 'Main wheel and tyre of a regional airliner.',
    caption: 'A main wheel and tyre from a regional airliner. An overheated or ' +
      'under-inflated tyre can let go without warning.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'wheel-03': {
    src: 'assets/photos/detail/hb-wheel-03.jpg',
    alt: 'Main wheel and tyre of a regional airliner.',
    caption: 'A main wheel and tyre in the tyre shop. Never put the wheel ' +
      'between yourself and the heat — a burst tyre throws fragments along the axle.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'wheel-04': {
    src: 'assets/photos/detail/hb-wheel-04.jpg',
    alt: 'Main wheel and tyre of a regional airliner.',
    caption: 'A main wheel and tyre of a regional airliner. Fusible plugs in ' +
      'the wheel release tyre pressure before it bursts.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },

  /* Main landing-gear bogie (multi-wheel truck). */
  'bogie': {
    src: 'assets/photos/detail/hb-bogie.jpg',
    alt: 'Main landing-gear bogie with multiple wheels.',
    caption: 'A main landing-gear bogie — several wheels and brakes on one ' +
      'strut. When a bogie brakes hot, cool every wheel on the truck as a group.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },

  /* Wheel-area incident after a brake failure. */
  'brakefail-01': {
    src: 'assets/photos/detail/hb-brakefail-01.jpg',
    alt: 'Wheel and brake damage after a brake failure.',
    caption: 'The result of a brake failure — surplus brake energy burned ' +
      'through the wheel area. A dragging or failed brake is a fire from ' +
      'taxy speed upward.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'brakefail-02': {
    src: 'assets/photos/detail/hb-brakefail-02.jpg',
    alt: 'Wheel and brake damage after a brake failure.',
    caption: 'Wheel-area damage after a brake failure. Check for heat and ' +
      'smoke at the wheel and the bay above it after any hard stop.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};

/* Which image each aircraft type uses for hot brakes / wheel fire. Types in
   the same family share a design, so they share the picture. */
var HOTBRAKE_FAMILY = {
  /* Airbus */
  'a319': 'brake-01', 'a320neo': 'brake-01', 'a321neo': 'brake-01',
  'a330': 'brake-02', 'a340-600': 'brake-02',
  'a350': 'brake-03',
  'a380': 'a380-nose-gear',
  'a220-300': 'brake-04',
  'a300-600': 'beluga-gear',
  /* Boeing */
  'b737-800': 'brake-05', 'b737max8': 'brake-05', 'b737-300': 'brake-05',
  'b747-400': '747-gear', 'b747-8': '747-gear',
  'b757-200': 'brake-06',
  'b767': 'brake-07',
  'b777-200er': 'brake-08', 'b777-300er': 'brake-08', 'b777f': 'brake-08',
  'b787-9': 'brake-09', 'b787-10': 'brake-09',
  /* Bombardier */
  'crj900': 'wheel-01', 'crj1000': 'wheel-01',
  'crj-700': 'wheel-01', 'crj-200': 'wheel-01',
  'dash8-q400': 'wheel-fire-02',
  /* Embraer */
  'e190e2': 'wheel-02', 'e175': 'wheel-02', 'e195-e2': 'wheel-02',
  /* ATR */
  'atr72': 'wheel-03', 'atr42-600': 'wheel-03',
  /* Fokker */
  'f100': 'bogie', 'f70': 'bogie',
  /* British Aerospace */
  'bae146-300': 'wheel-04',
  /* McDonnell Douglas wide/narrow */
  'md-83': 'brake-10', 'md-90': 'brake-10',
  'md-11': 'brakefail-01', 'dc-10-30': 'brakefail-01',
  'dc-9-30': 'brakefail-02',
  /* Saab */
  'saab340b': 'saab-gear'
};

/* ── Blown tyres / wheel failure ────────────────────────────────────────
   Reuses the approved wheel-and-brake photography with tyre-focused
   captions: a blown tyre is the same wheel and heat-sink system the hot
   brakes card talks about. */

var BLOWNTYRE_PHOTOS = {
  'tyre-01': {
    src: 'assets/photos/detail/hb-brake-001.jpg',
    alt: 'Main-wheel brake and tyre in ground service.',
    caption: 'A main-wheel tyre and the brake behind it. A tyre fails when ' +
      'heat or under-inflation lets the casing split — fragments leave along ' +
      'the wheel plane, so nobody stands there.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-02': {
    src: 'assets/photos/detail/hb-brake-002.jpg',
    alt: 'Main-wheel brake and tyre in ground service.',
    caption: 'Main-wheel tyre in ground service. Overheated tyres let go ' +
      'without warning; the wheel plane is the danger axis.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-03': {
    src: 'assets/photos/detail/hb-brake-003.jpg',
    alt: 'Main-wheel brake and tyre in ground service.',
    caption: 'A main-wheel tyre and wheel. Fusible plugs vent the tyre before ' +
      'it bursts from heat.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-04': {
    src: 'assets/photos/detail/hb-brake-004.jpg',
    alt: 'Main-wheel brake and tyre in ground service.',
    caption: 'A main-wheel tyre in ground service. A blowout at speed can shed ' +
      'rubber that seizes a brake or litters the runway.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-05': {
    src: 'assets/photos/detail/hb-brake-005.jpg',
    alt: 'Main-wheel brake and tyre in ground service.',
    caption: 'Main-wheel tyre and brake unit. Check every tyre after an ' +
      'aborted take-off — heat is what makes them burst.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-06': {
    src: 'assets/photos/detail/hb-brake-006.jpg',
    alt: 'Main-wheel brake and tyre in ground service.',
    caption: 'A main-wheel tyre during a ground inspection. A cut or scuff ' +
      'down to the cords means the tyre is grounded.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-07': {
    src: 'assets/photos/detail/hb-brake-007.jpg',
    alt: 'Main-wheel brake and tyre in ground service.',
    caption: 'Main-wheel tyre on the ground. Tyre failures often show on ' +
      'landing, when the wheel is suddenly loaded.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-08': {
    src: 'assets/photos/detail/hb-brake-008.jpg',
    alt: 'Main-wheel brake and tyre in ground service.',
    caption: 'A main-wheel tyre and wheel in ground service. Low pressure ' +
      'wears a tyre out fast — and makes it overheat.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-09': {
    src: 'assets/photos/detail/hb-brake-009.jpg',
    alt: 'Main-wheel brake and tyre in ground service.',
    caption: 'Main-wheel tyre and brake. The fragments of a burst tyre are ' +
      'thrown along the axle line — approach from ahead or aft.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-10': {
    src: 'assets/photos/detail/hb-brake-010.jpg',
    alt: 'Main-wheel brake and tyre in ground service.',
    caption: 'A main-wheel tyre on the ground. A deflated tyre changes how the ' +
      'aircraft sits and steers — move it with care.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-wheel-01': {
    src: 'assets/photos/detail/hb-wheel-01.jpg',
    alt: 'Main wheel and tyre of a regional airliner.',
    caption: 'A regional main wheel and tyre off the aircraft. The casing ' +
      'carries the whole landing load.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-wheel-02': {
    src: 'assets/photos/detail/hb-wheel-02.jpg',
    alt: 'Main wheel and tyre of a regional airliner.',
    caption: 'A main wheel and tyre from a regional airliner. The tyre can let ' +
      'go without warning when it overheats.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-wheel-03': {
    src: 'assets/photos/detail/hb-wheel-03.jpg',
    alt: 'Main wheel and tyre of a regional airliner.',
    caption: 'A main wheel and tyre in the tyre shop. Cording or cuts mean ' +
      'discard — a re-used casing is a gamble.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-wheel-04': {
    src: 'assets/photos/detail/hb-wheel-04.jpg',
    alt: 'Main wheel and tyre of a regional airliner.',
    caption: 'A main wheel and tyre of a regional airliner. Fusible plugs ' +
      'release pressure before the tyre bursts.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-bogie': {
    src: 'assets/photos/detail/hb-bogie.jpg',
    alt: 'Main landing-gear bogie with multiple wheels.',
    caption: 'A multi-wheel main-gear bogie. A blowout on one tyre of a bogie ' +
      'can throw the whole truck out of line.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-brakefail-01': {
    src: 'assets/photos/detail/hb-brakefail-01.jpg',
    alt: 'Wheel-area damage after a brake failure.',
    caption: 'A wheel area damaged by a failed brake — the tyre ran through ' +
      'the heat. Schedules inspections catch dragging brakes.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-brakefail-02': {
    src: 'assets/photos/detail/hb-brakefail-02.jpg',
    alt: 'Wheel-area damage after a brake failure.',
    caption: 'Wheel-area damage after a brake failure. Drag and heat show on ' +
      'the tyre long before the flames do.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-fire-02': {
    src: 'assets/photos/detail/hb-wheel-fire-02.jpg',
    alt: 'Wheel and brake fire on an airliner at OR Tambo International.',
    caption: 'The tyre and brake fire at OR Tambo seen from another angle — ' +
      'the tyre can let go at any moment.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'tyre-saab': {
    src: 'assets/photos/detail/hb-saab-gear.jpg',
    alt: 'A regional turboprop resting on a collapsed main landing gear.',
    caption: 'A regional turboprop after a gear collapse. The tyres still ' +
      'carried the impact of the hard landing.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};

/* Which image each type uses for blown tyres / wheel failure. */
var BLOWNTYRE_FAMILY = {
  /* Airbus */
  'a319': 'tyre-01', 'a320neo': 'tyre-01', 'a321neo': 'tyre-01',
  'a330': 'tyre-02', 'a340-600': 'tyre-02',
  'a350': 'tyre-03',
  'a380': 'tyre-bogie',
  'a220-300': 'tyre-04',
  'a300-600': 'tyre-brakefail-01',
  /* Boeing */
  'b737-800': 'tyre-05', 'b737max8': 'tyre-05', 'b737-300': 'tyre-05',
  'b747-400': 'tyre-06', 'b747-8': 'tyre-06',
  'b757-200': 'tyre-07',
  'b767': 'tyre-08',
  'b777-200er': 'tyre-09', 'b777-300er': 'tyre-09', 'b777f': 'tyre-09',
  'b787-9': 'tyre-10', 'b787-10': 'tyre-10',
  /* Bombardier */
  'crj900': 'tyre-wheel-03', 'crj1000': 'tyre-wheel-03',
  'crj-700': 'tyre-wheel-03', 'crj-200': 'tyre-wheel-03',
  'dash8-q400': 'tyre-fire-02',
  /* Embraer */
  'e190e2': 'tyre-wheel-04', 'e175': 'tyre-wheel-04', 'e195-e2': 'tyre-wheel-04',
  /* ATR */
  'atr72': 'tyre-saab', 'atr42-600': 'tyre-saab',
  /* Fokker */
  'f100': 'tyre-saab', 'f70': 'tyre-saab',
  /* British Aerospace */
  'bae146-300': 'tyre-04',
  /* McDonnell Douglas */
  'md-83': 'tyre-wheel-01', 'md-90': 'tyre-wheel-01',
  'md-11': 'tyre-brakefail-02', 'dc-10-30': 'tyre-brakefail-02',
  'dc-9-30': 'tyre-wheel-02',
  /* Saab */
  'saab340b': 'tyre-saab'
};

/* ── Main gear / gear collapse ───────────────────────────────────────── */

var MAINGEAR_PHOTOS = {
  'mg-747': {
    src: 'assets/photos/detail/hb-747-gear.jpg',
    alt: 'Boeing 747 main landing gear after a gear failure.',
    caption: 'Boeing 747 main landing gear after a gear failure. A collapsed ' +
      'main leg sits directly under the wing tank it can rupture.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'mg-beluga': {
    src: 'assets/photos/detail/hb-beluga-gear.jpg',
    alt: 'Outsize Airbus transport main landing gear.',
    caption: 'Main landing gear on an outsize Airbus transport (A300 family). ' +
      'Bogies spread the landing load over many wheels.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'mg-saab': {
    src: 'assets/photos/detail/hb-saab-gear.jpg',
    alt: 'A regional turboprop resting on a collapsed main landing gear.',
    caption: 'A regional turboprop resting on a collapsed main landing gear. ' +
      'Small gear still sits under a full wing tank.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  },
  'mg-bogie': {
    src: 'assets/photos/detail/hb-bogie.jpg',
    alt: 'Main landing-gear bogie with multiple wheels.',
    caption: 'A multi-wheel main-gear bogie. The truck spreads load and brake ' +
      'heat across several wheels and brakes.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};

var MAINGEAR_FAMILY = {
  'b747-400': 'mg-747', 'b747-8': 'mg-747',
  'a300-600': 'mg-beluga',
  'a380': 'mg-bogie',
  'b777-200er': 'mg-bogie', 'b777-300er': 'mg-bogie', 'b777f': 'mg-bogie',
  'b787-9': 'mg-bogie', 'b787-10': 'mg-bogie',
  'md-11': 'mg-bogie', 'dc-10-30': 'mg-bogie',
  'saab340b': 'mg-saab'
};

/* ── Nose gear ───────────────────────────────────────────────────────── */

var NOSEGEAR_PHOTOS = {
  'ng-a380': {
    src: 'assets/photos/detail/hb-a380-nose-gear.jpg',
    alt: 'Airbus A380 nose landing gear.',
    caption: 'Airbus A380 nose landing gear — the twin-wheel nose gear and its ' +
      'bay, packed with hydraulics, electrics and structure. On the ground the ' +
      'A380\'s nose gear carries one of the heaviest nose loads of any airliner.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};

var NOSEGEAR_FAMILY = { 'a380': 'ng-a380' };

/* ── Wheel well ──────────────────────────────────────────────────────── */

var WHEELWELL_PHOTOS = {
  'ww-a380': {
    src: 'assets/photos/detail/hb-a380-nose-gear.jpg',
    alt: 'Airbus A380 nose-gear bay.',
    caption: 'An Airbus A380 nose-gear bay — a wheel well packed with ' +
      'hydraulics, electrics and structure, exactly where a hot brake feeds ' +
      'its fire.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};

var WHEELWELL_FAMILY = { 'a380': 'ww-a380' };

/* ── Phase 2 — system & hazard photographs (provenance verified 2026-10) ───
   One picture per scenario: the hazard is the same on every aircraft type, so
   every type shares the image (the caption stays position-neutral). Provenance
   was checked against public records: United 328 engine fire (2021), UPS DC-8
   cargo fire (Philadelphia 2006), TAM 3054 overrun (2007), Turkish 1951
   structural (2009), US Airways 1549 ditching (2009). The "Engine lost over
   Michigan" and "Fire photo 4/6" frames were NOT wired in — their provenance
   could not be confirmed, so they stay out of the build. */

/* Every fleet type appears in HOTBRAKE_FAMILY; use it as the type list so the
   uniform hazard maps below can never drift from the fleet definition. */
var FLEET_IDS = Object.keys(HOTBRAKE_FAMILY);
function uniformFamily(photoKey) {
  var m = {};
  FLEET_IDS.forEach(function (id) { m[id] = photoKey; });
  return m;
}

var ENGINE_FIRE_PHOTOS = {
  'ef-01': {
    src: 'assets/photos/detail/sf-ef-01.jpg',
    alt: 'Engine fire on a wing-mounted turbofan after an uncontained failure.',
    caption: 'An engine fire after an uncontained failure (United 328, Denver ' +
      '2021 — a fan blade failed and the engine burned). On wing-mounted types ' +
      'the nacelle, pylon and wing tank are one fire package; on rear-fuselage ' +
      'types (MD-80, CRJ, Fokker) the fire sits right beside the tail.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};
var ENGINE_FIRE_FAMILY = uniformFamily('ef-01');

var CARGO_PHOTOS = {
  'cg-010': {
    src: 'assets/photos/detail/sf-cg-010.jpg',
    alt: 'Freighter destroyed by a cargo-hold fire.',
    caption: 'A freighter destroyed by a cargo-hold fire (UPS DC-8, ' +
      'Philadelphia 2006). The smoke built inside the hold long before the ' +
      'fire became visible — cargo fires want sustained water offensives, ' +
      'not a quick knockdown.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};
var CARGO_FAMILY = uniformFamily('cg-010');

var OVERRUN_PHOTOS = {
  'or-01': {
    src: 'assets/photos/detail/sf-or-01.jpg',
    alt: 'Airliner overrun scene with severe fire damage.',
    caption: 'A runway overrun that ended in fire (TAM 3054, São Paulo 2007 — ' +
      'an A320 left a wet runway and hit a building). An overrun is a rescue ' +
      'inside a fire ground: protect the escape paths first.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};
var OVERRUN_FAMILY = uniformFamily('or-01');

var FUELSPILL_PHOTOS = {
  'fl-01': {
    src: 'assets/photos/detail/sf-fl-01.jpg',
    alt: 'Fuel-spill fire around an aircraft and fuelling truck.',
    caption: 'A fuel-spill fire at the stand: truck and aircraft ablaze. Spill ' +
      'fires spread with the puddle and flash back — foam the pool, then work ' +
      'the seat of the fire.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};
var FUELSPILL_FAMILY = uniformFamily('fl-01');

var STRUCTURAL_PHOTOS = {
  'st-03': {
    src: 'assets/photos/detail/sf-st-03.jpg',
    alt: 'Airliner wreckage broken apart on the ground.',
    caption: 'Structural wreckage without fire (Turkish 1951, Amsterdam 2009 — ' +
      'a 737 hit the ground short of the runway and broke into three pieces). ' +
      'Crush damage can look catastrophic before any fire has started; size ' +
      'the threat to fuel and ignition sources.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};
var STRUCTURAL_FAMILY = uniformFamily('st-03');

var SMOKE_PHOTOS = {
  'sm-01': {
    src: 'assets/photos/detail/sf-gf-03.jpg',
    alt: 'Aircraft burnt out on the ground, smoke-stained and gutted.',
    caption: 'An aircraft burnt out on the ground — what a fire leaves after ' +
      'it has run the cabin and structure. Heavy smoke is the first cue; the ' +
      'fire seat can be anywhere beneath it.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};
var SMOKE_FAMILY = uniformFamily('sm-01');

var GROUNDFIRE_PHOTOS = {
  'gf-01': {
    src: 'assets/photos/detail/sf-gf-03.jpg',
    alt: 'Aircraft destroyed by a ground fire.',
    caption: 'The aftermath of a ground fire that reached the airframe. ' +
      'Fuel-fed fires burn hot and re-ignite in hidden pockets — expect a ' +
      'long, cool, probe-and-watch attack.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};
var GROUNDFIRE_FAMILY = uniformFamily('gf-01');

var EVACUATION_PHOTOS = {
  'ev-01': {
    src: 'assets/photos/detail/sf-ev-03.jpg',
    alt: 'Passengers standing on an aircraft wing after a ditching.',
    caption: 'Passengers on the wing waiting for rescue craft after a ditching ' +
      '(US Airways 1549, Hudson River 2009). The evacuation orders are what ' +
      'turn a survivable landing into a survivable outcome.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};
var EVACUATION_FAMILY = uniformFamily('ev-01');

var OVERWING_PHOTOS = {
  'ow-01': {
    src: 'assets/photos/detail/sf-ex-03.jpg',
    alt: 'Evacuation slides deployed at an overwing exit.',
    caption: 'Slides deployed at an overwing exit — the escape route every ' +
      'crew member can find by memory. Keep the escape path to the overwing ' +
      'exits clear of equipment.',
    credit: 'AM RISK & TRAINING image library',
    license: 'Internal training use', licenseUrl: '', source: ''
  }
};
var OVERWING_FAMILY = uniformFamily('ow-01');

/* Assemble the scenario -> aircraft -> photo map that the app reads. */
var PHOTO_FAMILY_MAPS = {
  hotbrakes: HOTBRAKE_FAMILY,
  blowntyres: BLOWNTYRE_FAMILY,
  maingear: MAINGEAR_FAMILY,
  nosegear: NOSEGEAR_FAMILY,
  wheelwell: WHEELWELL_FAMILY,
  enginefire: ENGINE_FIRE_FAMILY,
  cargo: CARGO_FAMILY,
  overrun: OVERRUN_FAMILY,
  fuelspill: FUELSPILL_FAMILY,
  structural: STRUCTURAL_FAMILY,
  smoke: SMOKE_FAMILY,
  groundfire: GROUNDFIRE_FAMILY,
  evacuation: EVACUATION_FAMILY,
  overwing: OVERWING_FAMILY
};
var PHOTO_POOLS = {
  hotbrakes: HOTBRAKE_PHOTOS,
  blowntyres: BLOWNTYRE_PHOTOS,
  maingear: MAINGEAR_PHOTOS,
  nosegear: NOSEGEAR_PHOTOS,
  wheelwell: WHEELWELL_PHOTOS,
  enginefire: ENGINE_FIRE_PHOTOS,
  cargo: CARGO_PHOTOS,
  overrun: OVERRUN_PHOTOS,
  fuelspill: FUELSPILL_PHOTOS,
  structural: STRUCTURAL_PHOTOS,
  smoke: SMOKE_PHOTOS,
  groundfire: GROUNDFIRE_PHOTOS,
  evacuation: EVACUATION_PHOTOS,
  overwing: OVERWING_PHOTOS
};

var AIRCRAFT_DETAIL_PHOTOS = {};
Object.keys(PHOTO_FAMILY_MAPS).forEach(function (scn) {
  AIRCRAFT_DETAIL_PHOTOS[scn] = {};
  Object.keys(PHOTO_FAMILY_MAPS[scn]).forEach(function (id) {
    var key = PHOTO_FAMILY_MAPS[scn][id];
    if (PHOTO_POOLS[scn][key]) AIRCRAFT_DETAIL_PHOTOS[scn][id] = PHOTO_POOLS[scn][key];
  });
});

/* Helper: an aircraft-specific detail photo, falling back to the generic
   scenario photo (ARFF_PHOTOS) when no type-specific one is held yet. */
function getDetailPhoto(scenarioId, aircraftId) {
  if (AIRCRAFT_DETAIL_PHOTOS[scenarioId] &&
      AIRCRAFT_DETAIL_PHOTOS[scenarioId][aircraftId]) {
    return AIRCRAFT_DETAIL_PHOTOS[scenarioId][aircraftId];
  }
  return (typeof ARFF_PHOTOS !== 'undefined') ? ARFF_PHOTOS[scenarioId] : undefined;
}
