/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   HAZARD PHOTOGRAPHS
   -------------------------------------------------------------------------
   Representative photographs of the hazards each scenario card describes.
   They are shown on the scenario detail page and collected into a short
   strip on the Aircraft Familiarization tab.

   ── Provenance ────────────────────────────────────────────────────────────
   Every image is a public-domain work of a U.S. government body (or an
   explicitly public-domain / CC-BY release), sourced from Wikimedia Commons
   and bundled locally so the chart still works with no network. The one
   exception, the JAL 777 engine-fire photograph, is CC BY 2.0 and is credited
   in full.

   Several images are training mock-ups or maintenance scenes rather than an
   actual in-service casualty. That is deliberate and is called out in the
   caption: a live wheel-well or cargo-hold fire is rarely photographed from
   the fireground, so the closest honest illustration is used and labelled.

   Fields per entry
     src         bundled file, relative to the app root
     alt         short alternative text
     caption     one teaching sentence shown under the image
     credit      photographer / agency
     license     short licence name
     licenseUrl  licence deed (blank for public domain)
     source      Commons file page, for the lightbox credit line
   ========================================================================= */

var ARFF_PHOTOS = {

  /* ── 1 hot brakes ──────────────────────────────────────────────────── */
  hotbrakes: {
    src: "assets/photos/hotbrakes.jpg",
    alt: "Main landing-gear wheel and brake assembly during a wheel change.",
    caption: "A main-wheel brake pack and wheel being built up on a transport " +
      "aircraft. A brake this size stores the energy of a heavyweight landing " +
      "as heat — after a long taxy or a rejected take-off it can ignite and " +
      "heat-soak the tyre, wheel and the wing above it.",
    credit: "U.S. Air Force / Department of Defense",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:SGT_B.E._Stephenson_and_CPL_P.D._Hass_help_to_prepare_this_Douglas_C-117_aircraft,_No._833,_for_its_retirement_flight_by_replacing_a_wheel_with_a_new_brake_assembly_-_DPLA_-_5ba29c7510e35e77204a7cb21e7f8418.jpeg"
  },

  /* ── 2 engine / APU fire ───────────────────────────────────────────── */
  enginefire: {
    src: "assets/photos/enginefire.jpg",
    alt: "Boeing 777 in flight trailing fire and smoke from an engine.",
    caption: "A Boeing 777 climbing away with an uncontained engine fire. " +
      "A powerplant fire sits directly above a full wing tank, so the wing " +
      "and nacelle are one fire problem, not two.",
    credit: "Glenn Beltz",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Japan_Airlines_777_Engine_Failure_on_Departure_(2_of_2)_(51599589068).jpg"
  },

  /* ── 3 wheel well ──────────────────────────────────────────────────── */
  wheelwell: {
    src: "assets/photos/wheelwell.jpg",
    alt: "Worker inside an aircraft wheel well beside a landing-gear wheel.",
    caption: "Inside a wing wheel well with the landing gear and wheel " +
      "mounted. This is the confined space a hot brake or a burst tyre feeds " +
      "heat and fire into, among hydraulic lines and structure.",
    credit: "Alfred T. Palmer, U.S. Office of War Information",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:This_woman_worker_at_the_Vultee-Nashville_is_shown_making_final_adjustments_in_the_wheel_well_of_an_inner_wing_before_the_installation_of_the_landing_gear,_Nashville,_Tenn._This_(is)_one_of_LCCN2017878538.jpg"
  },

  /* ── 4 blown tyres ─────────────────────────────────────────────────── */
  blowntyres: {
    src: "assets/photos/blowntyres.jpg",
    alt: "Maintenance crew changing a tyre on a C-130 Hercules.",
    caption: "A C-130 wheel removed for a tyre change. An overheated or " +
      "under-inflated tyre can let go without warning, and the fragments are " +
      "thrown along the axis of the wheel — never stand in the wheel plane.",
    credit: "U.S. Navy",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:US_Navy_040226-N-8055R-075_Maintenance_personnel_perform_a_tire_change_on_a_C-130T_Hercules.jpg"
  },

  /* ── 5 nose gear ───────────────────────────────────────────────────── */
  nosegear: {
    src: "assets/photos/nosegear.jpg",
    alt: "Boeing 737 resting nose-down on the runway after nose-gear collapse.",
    caption: "A Boeing 737 down on its nose after the nose gear collapsed on " +
      "landing. Plan for a nose-low, jammed aircraft and a runway that may be " +
      "blocked behind it.",
    credit: "National Transportation Safety Board",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:Southwest_Flight_345_after_nose-first_crash_landing_on_RWY_4_at_LaGuardia_22_July_2013.jpg"
  },

  /* ── 6 main gear ───────────────────────────────────────────────────── */
  maingear: {
    src: "assets/photos/maingear.jpg",
    alt: "Crashed aircraft with collapsed main gear and a detached wheel beside the fuselage.",
    caption: "Collapsed main landing gear and a detached wheel lying beside " +
      "the fuselage of a crashed aircraft. A failed main leg can rupture the " +
      "wing tank directly above it.",
    credit: "U.S. Department of Defense / DPLA",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:Its_collapsed_landing_gear_lies_beside_the_fuselage_of_a_Spanish_AV-8_Harrier_aircraft_which_has_crashed_-_DPLA_-_649e3552c3e2754ef4787afef951c366.jpeg"
  },

  /* ── 7 smoke / fumes ───────────────────────────────────────────────── */
  smoke: {
    src: "assets/photos/smoke.jpg",
    alt: "Dense smoke rising from a burning aircraft during firefighting.",
    caption: "Heavy smoke from a burning aircraft. Smoke is what most often " +
      "puts firefighting crews on air and kills them — attack the seat of the " +
      "fire, not the plume, and control the ventilation path.",
    credit: "U.S. Space Force, Staff Sgt. Danielle McBride",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:Aircraft_Fire_Training_(9029968).jpg"
  },

  /* ── 8 cargo ───────────────────────────────────────────────────────── */
  cargo: {
    src: "assets/photos/cargo.jpg",
    alt: "Aircraft fire simulator with flames and black smoke venting from the fuselage.",
    caption: "Fire venting from an aircraft fire simulator. A lower-deck or " +
      "cargo fire can burn behind linings and overhead panels and reach " +
      "flashover before anyone sees flame.",
    credit: "U.S. Air Force",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:ACRTC_-_Aircraft_Fire_Simulator.jpg"
  },

  /* ── 9 fuel spill ──────────────────────────────────────────────────── */
  fuelspill: {
    src: "assets/photos/fuelspill.jpg",
    alt: "Firefighters attacking a jet-fuel pool fire with a hose line.",
    caption: "Firefighters working a running fuel fire. A fuel spill stops " +
      "being a liquid problem and becomes a three-dimensional one the moment " +
      "it lights.",
    credit: "U.S. Department of Defense",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:Firefighters_extinguishing_a_jet_fuel_fire_(2012).jpg"
  },

  /* ── 10 hydraulics ─────────────────────────────────────────────────── */
  hydraulics: {
    src: "assets/photos/hydraulics.jpg",
    alt: "Maintainers inspecting the underside of an aircraft for a hydraulic leak.",
    caption: "Maintainers inspecting an aircraft's underside systems. " +
      "Hydraulic fluid released under pressure can mist and ignite on a hot " +
      "engine or brake — treat any leak near heat as a fire risk.",
    credit: "U.S. Air Force, Senior Airman Daniel Hughes",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:U.S._Air_Force_Staff_Sgt._Steven_Lazarowitz,_on_ladder,_a_hydraulics_specialist_with_the_7th_Aircraft_Maintenance_Squadron_(AMXS),_looks_for_a_hydraulic_leak_on_a_B-1B_Lancer_aircraft_while_Airman_1st_Class_130521-F-AQ406-079.jpg"
  },

  /* ── 11 battery ────────────────────────────────────────────────────── */
  battery: {
    src: "assets/photos/battery.jpg",
    alt: "Heat-damaged lithium-ion aircraft battery after thermal runaway.",
    caption: "The APU lithium-ion battery from a Boeing 787 after a " +
      "thermal-runaway event. Li-ion fires make their own oxygen and " +
      "re-ignite; they want flooding volumes of water, not a quick knockdown.",
    credit: "National Transportation Safety Board",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:1-7-12_JAL787_APU_Battery.JPG"
  },

  /* ── 12 evacuation ─────────────────────────────────────────────────── */
  evacuation: {
    src: "assets/photos/evacuation.jpg",
    alt: "Deployed evacuation slide at an aircraft overwing exit.",
    caption: "An evacuation slide deployed at an overwing exit. Slides are " +
      "single-use and can be blown or fouled; crews need to know each type's " +
      "exit fit before they need it.",
    credit: "SmartHandle, English Wikipedia",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:Deflated_evacuation_slide_on_an_Airbus_A320.jpg"
  },

  /* ── 13 overwing exit ──────────────────────────────────────────────── */
  overwing: {
    src: "assets/photos/overwing.jpg",
    alt: "Overwing emergency exit hatch on a Boeing 737.",
    caption: "An overwing emergency-exit hatch. On many narrow-bodies the " +
      "overwing exits are inward-hinged hatches over the wing, not full doors, " +
      "which changes both entry and evacuation.",
    credit: "Wikimedia Commons contributor",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:737_emergency-exit.jpg"
  },

  /* ── 14 overrun ────────────────────────────────────────────────────── */
  overrun: {
    src: "assets/photos/overrun.jpg",
    alt: "C-130 transport aircraft off the end of a runway after a crash landing.",
    caption: "A C-130E that ran off the end of the runway after a crash " +
      "landing. A runway excursion puts the aircraft into soft ground, " +
      "terrain and obstacles beyond the paved strip.",
    credit: "U.S. Department of Defense / DPLA",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:A_37th_Tactical_Airlift_Squadron_C-130E_off_the_end_of_the_runway_at_Biebelstadt_Army_Airfield,_Germany_after_crash_landing._Buffeted_by_high_winds_on_final_approach_the_landing_gea_-_DPLA_-_e2a436f0355a09e6be978ad1ced67cb8.jpeg"
  },

  /* ── 15 structural ─────────────────────────────────────────────────── */
  structural: {
    src: "assets/photos/structural.jpg",
    alt: "Airliner wreckage broken into two sections after an accident.",
    caption: "An airliner broken in two after impact. Structural failure can " +
      "rupture tanks and a pressurised fuselage and start several fires at " +
      "once, each needing its own line.",
    credit: "National Transportation Safety Board",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:Japan_Airlines_Flight_422%EF%BC%88JA8122%EF%BC%89wreckage.jpg"
  },

  /* ── 16 ground fire ────────────────────────────────────────────────── */
  groundfire: {
    src: "assets/photos/groundfire.jpg",
    alt: "Firefighters spraying water on a burning aircraft training mock-up.",
    caption: "Firefighters attacking a burning aircraft fuselage section in " +
      "a live-fire exercise. A post-crash fuel fire around the aircraft is the " +
      "primary problem ARFF exists to solve.",
    credit: "U.S. Navy",
    license: "Public domain",
    licenseUrl: "",
    source: "https://commons.wikimedia.org/wiki/File:US_Navy_100601-N-2468S-002_Firefighters_assigned_to_Naval_Construction_Battalion_Center_Gulfport_put_out_a_fire_during_a_semi-annual_live_aircraft_fire_training_exercise.jpg"
  }

};

/* The short strip shown on the Aircraft Familiarization tab. Ordered so it
   reads as a walk around the aircraft: a powerplant, the wheels and brakes,
   the wheel well, fuel, the battery, then the exits. */
var ARFF_PHOTO_STRIP = [
  "enginefire",
  "hotbrakes",
  "wheelwell",
  "fuelspill",
  "battery",
  "evacuation"
];
