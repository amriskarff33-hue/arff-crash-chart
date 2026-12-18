/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   RESCUE & HAZARD REFERENCE (per type)
   -------------------------------------------------------------------------
   Location and shutdown detail that a crash crew needs before it is close
   enough to read the airframe. This is deliberately separate from the
   Specification block in aircraft.js: those numbers describe the aircraft,
   these describe where its hazards and controls physically are.

   ── Source & wording rule ────────────────────────────────────────────────
   The Boeing entries are our own paraphrase of the facts published in
   Boeing's flight-crew document "Airplane Rescue and Fire Fighting
   Information" (D6-7829, Revision 32, 30 April 2024). Boeing's figures,
   diagrams and captions are NOT reproduced here. Locations and capacities
   are facts; the sentences are ours. Each entry carries its own citation.

   Entries for other manufacturers are added in later batches and cite their
   own sources. A type with no entry simply renders without this block, so
   the section can be filled in progressively without any placeholder text.

   Classic script (no modules): declared with `var` so `window.ARFF_REF`
   exists for app.js, matching the ARFF_AIRCRAFT convention.
   ========================================================================= */

/* Hot-brake and wheel-fire tactics are common to the Boeing fleet and are
   published identically on every Boeing chart; shared here rather than
   repeated. Approaching the gear at 45 degrees keeps crews out of the plane
   of a fragmenting rim or tyre. */
var ARFF_FIREGROUND_BOEING = [
  'Hot brakes — move the aircraft to a clear area and let the brakes cool on their own; water mist from a turret or handline speeds cooling. Placing fans can put crews inside the hazard zone.',
  'Wheel fire — start with large volumes of water from turrets, then switch to handlines to keep the wheel and brake cool. Wheels have fusible plugs that melt and deflate the tyre when the temperature is excessive.',
  'Approach the landing-gear trucks from the front or rear at about 45°. Rims and tyres can fragment and fly, so never stand in line with the wheel.',
  'Do not trust structure that has been through fire or fatigue. Sound it with a pike pole or axe before crews put weight or equipment on it.'
];

/* Airbus charts add a specific landing-gear warning that Boeing does not:
   the rim and tire hazard areas are marked, and a rim burst is lethal. */
var ARFF_FIREGROUND_AIRBUS = [
  'Approach a hot or burning landing gear only from an oblique angle, toward the direction of the tire shoulder. Never enter the marked rim hazard area — a rim burst throws metal that can kill. Enter the tire hazard area only with caution; tire-explosion debris can also cause direct hits.',
  'Hot brakes — move the aircraft clear and cool with a water mist from a turret or handline, rather than standing close with fans.',
  'Wheel fire — apply large volumes of water with turrets first, then handlines to keep the wheel and brake cool.'
];

/* Generic hot-brake / wheel-fire tactics. This is standard practice rather
   than any one maker's text, so it is shared by the regional and other types
   (the manufacturer charts repeat essentially the same guidance). */
var ARFF_FIREGROUND_GENERIC = [
  'Hot brakes — move the aircraft to a suitable location and let the brakes cool on their own; a water mist from a turret or handline speeds cooling. Placing fans may put crews very close to the hazard zone.',
  'Wheel fire — apply large amounts of water initially with turrets, then transition to handlines to keep cooling. Wheels have fusible plugs designed to melt and deflate the tire when the temperature is excessive.',
  'Approach landing-gear trucks from forward or aft when fighting a wheel fire, as wheels and tires may explode.',
  'Before moving weight or equipment across structure that may have seen fire or fatigue, sound it with a pike pole, axe or similar and confirm integrity.'
];

var ARFF_REF = {

  /* ── BOEING · 737-800 / 737-900ER family ───────────────────────────── */
  'b737-800': {
    source: 'Boeing D6-7829 Rev 32 (30 Apr 2024), "Airplane Rescue and Fire Fighting Information" — paraphrased',
    flammable: 'Fuel: wing tank No. 1 and No. 2 (about 1,288 US gal / 4,876 L each) with the centre tank in the fuselage (about 4,299 US gal / 16,273 L); a vent surge tank sits at each wingtip. Also treat as hazardous: the A, B and standby hydraulic reservoirs and the brake accumulators in the main wheel wells; the APU oil tank and APU fuel line in the tail; the engine oil tank on the right side of each engine; the crew oxygen bottle in the forward cargo area and the portable bottle behind the first officer; and portable oxygen bottles stowed at varying points through the cabin. The APU emergency control panel is in the right main wheel well.',
    batteries: 'Main aircraft battery is reached from the forward cargo compartment. Emergency locator transmitter (ELT) fitted as installed.',
    composite: 'Composite parts include the radome, winglets (when fitted), the fixed upper and lower wing leading- and trailing-edge panels, flap-track fairings, aileron and tab skins, the dorsal fin, vertical-stabiliser tip and trailing edge, rudder, tailcone assembly, elevator tab structure and upper/lower elevator skins, nacelle strut fairings, thrust reversers and nose landing-gear doors.',
    controls: 'On the flight deck: battery switch (lift the guard, then OFF); APU master switch OFF; APU fire switch PULL; engine fire switches PULL (if not lit, push and hold the button under the switch to release); fuel control switches CUTOFF; thrust levers to idle/retard.',
    access: 'Doors and the four overwing exits are the primary route. Externally operable doors, hatches and windows are marked with a 2 in contrasting band. Cut-in areas are marked but need powered metal-cutting equipment and are a last resort behind doors and hatches.',
    fireground: ARFF_FIREGROUND_BOEING
  },

  /* ── BOEING · 737 MAX 8 ────────────────────────────────────────────── */
  'b737max8': {
    source: 'Boeing D6-7829 Rev 32 (30 Apr 2024), "Airplane Rescue and Fire Fighting Information" — paraphrased',
    flammable: 'The 737 MAX repeats the 737 layout: wing tank No. 1 and No. 2 (about 1,288 US gal / 4,876 L each) and a centre tank of about 4,299 US gal / 16,273 L, with wingtip vent surge tanks. Also hazardous: the A, B and standby hydraulic reservoirs and brake accumulators in the main wheel wells; the APU oil tank and APU fuel line; the engine oil tank on the right side of each engine; the crew oxygen bottle in the forward cargo area; the portable bottle behind the first officer; and cabin portable oxygen bottles. The APU emergency control panel is in the right main wheel well.',
    batteries: 'Main aircraft battery is reached from the forward cargo compartment. ELT fitted as installed.',
    composite: 'Same composite map as the 737-800: radome, winglets, fixed wing leading- and trailing-edge panels, flap-track fairings, aileron and tab skins, dorsal fin, vertical-stabiliser tip and trailing edge, rudder, tailcone, elevator tab structure and skins, nacelle strut fairings, thrust reversers and nose landing-gear doors.',
    controls: 'On the flight deck: battery switch (lift the guard, then OFF); APU master switch OFF; APU fire switch PULL; engine fire switches PULL (push and hold the button under the switch if it is not lit); fuel control switches CUTOFF; thrust levers to idle/retard.',
    access: 'Doors and four overwing exits; externally operable openings carry a 2 in contrasting band. Cut-in areas need powered cutting equipment and rank behind doors and hatches.',
    fireground: ARFF_FIREGROUND_BOEING
  },

  /* ── BOEING · 747-400 / 400 Combi ──────────────────────────────────── */
  'b747-400': {
    source: 'Boeing D6-7829 Rev 32 (30 Apr 2024), "Airplane Rescue and Fire Fighting Information" — paraphrased',
    flammable: 'Fuel is carried in the wing tanks and a fuselage centre tank, with a horizontal-stabiliser fuel tank on passenger models; vent/overflow outlets are beneath the wings and there are vent surge tanks. Hydraulic accumulators sit in the right body wheel well, with hydraulic reservoirs at four points on the engine struts. Each engine has an oil tank on its forward right or rear left side. Oxygen: crew system bottle in the forward cargo compartment; passenger system bottles on the forward cargo-compartment wall immediately aft of the door; portable bottles under outboard seats forward of the door (8 places in a passenger cabin, otherwise 6), on the upper deck outboard left and right, and two places aft on each closet wall where a closet is used as passenger space. APU and its fuel line are in the tail.',
    batteries: 'Main battery and APU battery are both in the nose landing-gear compartment behind an access door. ELT fitted as installed.',
    controls: 'On the flight deck: engine fire T-handles PULL (if not lit, push and hold the release button under the switch); APU selector rotated to OFF; battery switch pressed; fuel control switches CUTOFF; thrust levers retarded. Four engines, so confirm which handle matches the burning engine before pulling.',
    access: 'Passenger and service doors and the upper-deck exits are the primary route; externally operable openings are banded with a 2 in contrasting stripe. The Combi has a large side cargo door. Cut-in areas need powered metal-cutting equipment.',
    fireground: ARFF_FIREGROUND_BOEING
  },

  /* ── BOEING · 747-8 ────────────────────────────────────────────────── */
  'b747-8': {
    source: 'Boeing D6-7829 Rev 32 (30 Apr 2024), "Airplane Rescue and Fire Fighting Information" — paraphrased',
    flammable: 'Fuel is held in the wing tanks and a fuselage centre tank with wing vent/overflow outlets; wingtip vent surge tanks. Hydraulic accumulators are in the right body wheel well and hydraulic reservoirs at four points on the engine struts. Each engine carries its oil tank on the forward right or rear left side. Oxygen: crew system bottle in the forward cargo compartment and a flight-deck portable bottle. APU and its fuel line are in the tail.',
    batteries: 'Main battery and APU battery are both in the nose landing-gear compartment behind an access door. ELT fitted as installed.',
    controls: 'On the flight deck: engine fire T-handles PULL; APU selector rotated OFF; battery switch pressed; fuel control switches CUTOFF; thrust levers retarded.',
    access: 'Main-deck doors and the upper-deck exits are the primary route; externally operable openings are marked with a 2 in contrasting band. Cut-in areas need powered cutting equipment. Check crew-rest compartments, which may be occupied.',
    composite: 'Composite parts include the radome, tip fairings, rudder, vertical-stabiliser trailing-edge panels and forward torque box, elevators, upper and lower wing leading- and trailing-edge structure, ailerons, spoilers, engine pylons, inlet/fan/reverser cowls, wing-to-body fairing and flap-track fairings.',
    fireground: ARFF_FIREGROUND_BOEING
  },

  /* ── BOEING · 767-300ER ────────────────────────────────────────────── */
  'b767': {
    source: 'Boeing D6-7829 Rev 32 (30 Apr 2024), "Airplane Rescue and Fire Fighting Information" — paraphrased',
    flammable: 'Fuel: wing tanks of about 6,070 US gal / 22,977 L each plus a fuselage centre tank (the -300ER centre tank is about 12,000 US gal / 45,425 L). A surge tank feeds each wing and the APU fuel line runs to the tail. Hydraulic accumulator and hydraulic reservoir are in the right main wheel well; the engine oil tank is on the forward right or rear left of each engine. Oxygen: crew oxygen bottle on the right side of the E&E compartment, optional portable bottles on the forward side of the bulkhead, and optional portable bottles through the cabin. The APU emergency control panel is on the nose gear.',
    batteries: 'Main battery and APU battery, both behind the equipment access door near the nose gear. ELT fitted as installed.',
    composite: 'Composite parts include the radome, vertical-stabiliser tip and forward torque-box panels, rudder, horizontal-stabiliser tip/skins/trailing-edge panels, elevators and tabs, inboard and outboard aileron panels, leading-edge slats and fixed panels, inboard/outboard spoilers and flaps, nacelle strut fairing, pylon fairing panels, inlet/fan/thrust-reverser cowl, wing-to-body fairing, nose and main landing-gear doors, tail-skid fairing and flap-track fairings. The rigid cargo barrier is composite on the -300F/-400.',
    controls: 'On the flight deck: battery switch pressed; APU control switch OFF; APU fire switches PULL; engine fire switches PULL (if not lit, push and hold the release button); fuel control switches CUTOFF; thrust levers retarded.',
    access: 'Passenger doors and service doors are the primary route; externally operable openings are marked with a 2 in contrasting band. Cut-in areas need powered metal-cutting equipment.',
    fireground: ARFF_FIREGROUND_BOEING
  },

  /* ── BOEING · 777-200ER ────────────────────────────────────────────── */
  'b777-200er': {
    source: 'Boeing D6-7829 Rev 32 (30 Apr 2024), "Airplane Rescue and Fire Fighting Information" — paraphrased',
    flammable: 'Fuel: No. 1 and No. 3 main wing tanks of about 9,560 US gal / 36,200 L each and a centre tank of about 26,100 US gal / 98,790 L; vent surge tanks at the wingtips. Hydraulic reservoir in the right wheel well and reservoirs in the left and right engine struts; hydraulic accumulator in the left wheel well. Engine oil tank on the forward right of each engine. Oxygen: crew bottle in the E&E compartment on the left side of the wheel well, optional passenger oxygen bottles, portable bottles, and optional bottles on the forward bulkhead forward of the right galley. APU and its fuel line are in the tail.',
    batteries: 'Main battery and APU battery behind the equipment access door. ELT fitted as installed.',
    composite: 'Composite parts include the vertical stabiliser, rudder, outboard aileron, torque-box skin, stringers and spars, rudder tab, elevators, upper and lower wing leading-edge structure, spoilers, flaperon, horizontal-stabiliser torque box, forward and aft strut fairings, engine cowl inlet/fan/thrust reverser, inboard and outboard flaps, fan-cowl support-beam fairing, wing trailing edge, flap-support fairings, nose and main landing-gear doors, wing-to-body fairing and aft-fuselage skin panels.',
    controls: 'On the flight deck: battery switch pressed; APU selector OFF; APU fire switch PULL; engine fire switches PULL (push and hold the release button if not lit); fuel control switches CUTOFF; thrust levers retarded.',
    access: 'Passenger and service doors are the primary route; externally operable openings carry a 2 in contrasting band. Floor level to ground is about 8 ft 3 in (2.5 m) with the gear retracted and 16 ft 6 in (5.0 m) with the gear extended. Overhead and lower crew-rest areas, entered at doors 3R/4R/5L, may be occupied and must be checked.',
    fireground: ARFF_FIREGROUND_BOEING
  },

  /* ── BOEING · 777-300ER ────────────────────────────────────────────── */
  'b777-300er': {
    source: 'Boeing D6-7829 Rev 32 (30 Apr 2024), "Airplane Rescue and Fire Fighting Information" — paraphrased',
    flammable: 'Fuel: No. 1 and No. 3 main wing tanks of about 10,300 US gal / 38,990 L each and a centre tank of about 27,290 US gal / 103,290 L; wingtip vent surge tanks. Hydraulic reservoir in the right wheel well and reservoirs in the left and right engine struts; hydraulic accumulator in the left wheel well. Engine oil tank on the forward right of each engine. Oxygen: crew bottle in the E&E compartment left of the wheel well, optional passenger oxygen bottles, portable bottles and optional bottles on the forward bulkhead forward of the right galley. APU and its fuel line are in the tail.',
    batteries: 'Main battery and APU battery behind the equipment access door. ELT fitted as installed.',
    composite: 'Composite parts include the vertical stabiliser, rudder, outboard aileron, torque-box skin, stringers and spars, rudder tab, elevators, upper and lower wing leading-edge structure, spoilers, flaperon, horizontal-stabiliser torque box, forward and aft strut fairings, engine cowl inlet/fan/thrust reverser, inboard and outboard flaps, fan-cowl support-beam fairing, wing trailing edge, flap-support fairings, nose and main landing-gear doors, wing-to-body fairing and aft-fuselage skin panels.',
    controls: 'On the flight deck: battery switch pressed; APU selector OFF; APU fire switch PULL; engine fire switches PULL (push and hold the release button if not lit); fuel control switches CUTOFF; thrust levers retarded.',
    access: 'Passenger and service doors are the primary route; a 2 in contrasting band marks externally operable openings. Floor level to ground is about 8 ft 3 in (2.5 m) gear-retracted and 16 ft 6 in (5.0 m) gear-extended. Overhead and lower crew-rest areas (doors 3R/4R/5L) may be occupied and must be checked.',
    fireground: ARFF_FIREGROUND_BOEING
  },

  /* ── BOEING · 787-9 ────────────────────────────────────────────────── */
  'b787-9': {
    source: 'Boeing D6-7829 Rev 32 (30 Apr 2024), "Airplane Rescue and Fire Fighting Information" — paraphrased',
    flammable: 'Fuel: wing tanks of about 5,520 US gal / 20,895 L each and a centre tank of about 22,340 US gal / 84,566 L (figures as published for the 787-9), with wingtip vent surge tanks. Hydraulic reservoirs in the left and right engine struts and in the left wing-to-body fairing; hydraulic accumulator in the left wheel well. Engine oil tank on the forward right of each engine. Oxygen: crew bottle in the E&E compartment right of the wheel well; passenger oxygen units at each PSU station; portable oxygen bottles; and up to eleven cargo and engine fire bottles. APU and its fuel line are in the tail.',
    batteries: 'LITHIUM-ION main battery in the forward E&E bay and lithium-ion APU battery in the aft E&E bay, each inside a reinforced stainless-steel enclosure designed to contain a battery event. Overboard vents are on the belly under the forward and aft E&E bays — venting vapour may be visible there. Stay clear of any vapour while a battery is venting, and make NO attempt to disconnect the battery pack through the quick-disconnect or by cutting the cables.',
    composite: 'The 787 is the most composite-intensive Boeing: the manual groups its structure as carbon laminate, carbon sandwich and other composites rather than listing individual panels, because carbon-fibre composite is used across the fuselage barrels, wings and most primary structure.',
    controls: 'On the flight deck: battery switch pressed; APU selector OFF; APU fire switch PULL; engine fire switches PULL (push and hold the release button if not lit); fuel control switches CUTOFF; thrust levers retarded.',
    access: 'Passenger and service doors, plus two crew overhead escape hatches. Externally operable openings are marked with a 2 in contrasting band. Floor level to ground is about 7 ft 6 in (2.3 m) with the gear retracted and 13 ft 6 in (4.1 m) with the gear extended. Overhead crew and flight-attendant rest areas, entered from doors 1L and 4L, may be occupied and must be checked. Cut-in needs powered cutting equipment.',
    fireground: ARFF_FIREGROUND_BOEING
  },

  /* ── BOEING · 787-10 ───────────────────────────────────────────────── */
  'b787-10': {
    source: 'Boeing D6-7829 Rev 32 (30 Apr 2024), "Airplane Rescue and Fire Fighting Information" — paraphrased; tank figures are the published 787-9 columns',
    flammable: 'Fuel: wing tanks and a centre tank (the manual publishes the 787-9 columns at about 5,520 US gal / 20,895 L per wing and 22,340 US gal / 84,566 L centre), with wingtip vent surge tanks. Hydraulic reservoirs in the left and right engine struts and in the left wing-to-body fairing; hydraulic accumulator in the left wheel well. Engine oil tank on the forward right of each engine. Oxygen: crew bottle in the E&E compartment right of the wheel well; passenger oxygen units at each PSU station; portable bottles; and up to eleven cargo and engine fire bottles. APU and its fuel line are in the tail.',
    batteries: 'LITHIUM-ION main battery in the forward E&E bay and lithium-ion APU battery in the aft E&E bay, each in a reinforced stainless-steel containment enclosure. Overboard vents on the belly under the forward and aft E&E bays may show venting vapour. Keep clear of vapour and make NO attempt to disconnect the battery pack through the quick-disconnect or by cutting the cables.',
    composite: 'Like the 787-9, primarily carbon laminate, carbon sandwich and other composites: carbon-fibre composite forms the fuselage barrels, wings and most primary structure.',
    controls: 'On the flight deck: battery switch pressed; APU selector OFF; APU fire switch PULL; engine fire switches PULL (push and hold the release button if not lit); fuel control switches CUTOFF; thrust levers retarded.',
    access: 'Passenger and service doors plus two crew overhead escape hatches. Externally operable openings carry a 2 in contrasting band. Floor level to ground is about 7 ft 6 in (2.3 m) gear-retracted and 13 ft 6 in (4.1 m) gear-extended. Overhead rest areas entered from doors 1L and 4L may be occupied and must be checked. Cut-in needs powered cutting equipment.',
    fireground: ARFF_FIREGROUND_BOEING
  },

  /* ── AIRBUS · A319-100 ─────────────────────────────────────────────── */
  'a319': {
    source: 'Airbus A319 / A319neo Aircraft Rescue and Fire Fighting Chart (ARFC), Mar 2019 — paraphrased',
    flammable: 'Fuel: a fuselage centre tank plus inner and outer wing tanks, feeding through a fuel LP valve, with a wing vent surge tank. Also hazardous: the APU oil tank and APU fuel line in the tail; hydraulic reservoirs; the IDG oil tank and the engine oil tank; passenger and crew oxygen bottles; portable fire-extinguisher bottles; and nitrogen bottles. The A319 is a shortened A320, so the hazard layout follows the A320 family.',
    batteries: 'Battery 1 and battery 2, in the avionics compartment, reached through its access door. ELT antenna.',
    controls: 'Flight-deck overhead panel: engine master switches and the engine/APU fire handles (pull); APU master OFF; battery 1 and 2 pushbuttons. The ARFC Control Panels panel shows the exact switch layout.',
    access: 'Passenger/crew doors with exterior control handles and overwing emergency exits. Break-in points are marked on the chart — cut only at the marked points.',
    fireground: ARFF_FIREGROUND_AIRBUS
  },

  /* ── AIRBUS · A320neo ──────────────────────────────────────────────── */
  'a320neo': {
    source: 'Airbus A320 / A320neo Aircraft Rescue and Fire Fighting Chart (ARFC), Mar 2019 — paraphrased',
    flammable: 'Fuel: a fuselage centre tank plus inner and outer wing tanks, feeding through a fuel LP valve, with a wing vent surge tank. Also hazardous: the APU oil tank and APU fuel line; hydraulic reservoirs; the IDG oil tank and engine oil tank; passenger and crew oxygen bottles; portable fire-extinguisher bottles; nitrogen bottles; and cargo fire bottles.',
    batteries: 'Battery 1 and battery 2 in the avionics compartment behind its access door. ELT antenna.',
    controls: 'Flight-deck overhead panel: engine master switches and engine/APU fire handles (pull); APU master OFF; battery 1 and 2 pushbuttons. The ARFC Control Panels panel shows the exact switch layout.',
    access: 'Passenger/crew doors with exterior control handles and overwing emergency exits. Break-in points are marked on the chart — cut only at the marked points.',
    fireground: ARFF_FIREGROUND_AIRBUS
  },

  /* ── AIRBUS · A321neo ──────────────────────────────────────────────── */
  'a321neo': {
    source: 'Airbus A321neo / A321XLR Aircraft Rescue and Fire Fighting Chart (ARFC), Mar 2022 — paraphrased',
    flammable: 'Fuel: a fuselage centre tank plus inner and outer wing tanks, with a wing vent surge tank and fuel LP valve. Also hazardous: the APU oil tank and APU fuel line (APU access door in the tail); hydraulic reservoirs; the IDG oil tank and engine oil tank; passenger and crew oxygen bottles; portable fire-extinguisher bottles; nitrogen bottles; and cargo fire bottles.',
    batteries: 'Battery 1 and battery 2 in the avionics compartment behind its access door.',
    controls: 'Flight-deck overhead panel: engine master switches and engine/APU fire handles (pull); APU master OFF; battery 1 and 2 pushbuttons. The ARFC Control Panels panel shows the exact switch layout.',
    access: 'Passenger/crew doors, overwing emergency doors and the small hatches marked on the chart. Break-in points are marked — cut only at the marked points.',
    fireground: ARFF_FIREGROUND_AIRBUS
  },

  /* ── AIRBUS · A330-300 ─────────────────────────────────────────────── */
  'a330': {
    source: 'Airbus A330-200 / A330-300 Aircraft Rescue and Fire Fighting Chart (ARFC), Jul 2018 — paraphrased',
    flammable: 'Fuel: a fuselage centre tank, inner tanks and outer wing tanks, plus a horizontal-stabiliser trim tank; fuel LP valve and a wing vent surge tank. Also hazardous: the APU oil tank and APU fuel line (APU access door); hydraulic reservoirs; the IDG oil tank and engine oil tank; passenger and crew oxygen bottles; portable fire-extinguisher bottles; nitrogen bottles; and cargo fire bottles.',
    batteries: 'Battery 1 and battery 2 in the avionics compartment behind its access door, plus a separate APU battery (BAT-APU). ELT antenna.',
    controls: 'Flight-deck overhead panel: engine master switches and engine/APU fire handles (pull); APU master OFF; battery pushbuttons. The ARFC Control Panels panel shows the exact switch layout.',
    access: 'Passenger/crew doors and emergency exits, plus main-deck and lower-deck (bulk) cargo doors. Break-in points are marked on the chart. Crew-rest compartments may be occupied and must be checked.',
    fireground: ARFF_FIREGROUND_AIRBUS
  },

  /* ── AIRBUS · A350-900 ─────────────────────────────────────────────── */
  'a350': {
    source: 'Airbus A350-900 Aircraft Rescue and Fire Fighting Chart (ARFC) — paraphrased',
    flammable: 'Fuel: wing tanks and a centre tank (the chart gives the centre-tank fuel quantity separately), with a vent tank and fuel LP valve. Also hazardous: the APU oil tank and APU fuel line (APU access doors); hydraulic reservoirs; the VFG/starter oil tank and engine oil tank; crew oxygen bottles; portable fire-extinguisher bottles; nitrogen bottles; and cargo fire bottles.',
    batteries: 'Main batteries behind access doors in the avionics/equipment bay. ELT antenna.',
    composite: 'The chart carries a Composite Materials — Location panel. The A350 is a composite-primary design, with carbon-fibre fuselage and wings, so treat large areas of the airframe as composite.',
    controls: 'Flight-deck overhead panel: engine master switches and engine/APU fire handles (pull); APU master OFF; battery pushbuttons. The ARFC Control Panels panel shows the exact switch layout.',
    access: 'Passenger/crew doors and emergency exits, cargo doors, and a cockpit overhead escape hatch (the cockpit emergency exit). Break-in points are marked on the chart. Crew-rest compartments may be occupied and must be checked.',
    fireground: ARFF_FIREGROUND_AIRBUS
  },

  /* ── AIRBUS · A380-800 ─────────────────────────────────────────────── */
  'a380': {
    source: 'Airbus A380-800 Aircraft Rescue and Fire Fighting Chart (ARFC), Dec 2015 — paraphrased',
    flammable: 'Fuel: inner, mid and feed tanks plus a surge/vent tank on each side, feeding through a fuel LP valve. Also hazardous: the APU oil tank and APU fuel line (APU access door); hydraulic reservoirs; the VFG oil tank and four engine oil tanks; passenger and crew oxygen bottles; portable fire-extinguisher bottles; nitrogen bottles; and cargo fire bottles.',
    batteries: 'Battery 1 and a separate APU battery (BAT-APU). ELT antenna.',
    composite: 'The chart carries a Composite Materials — Location panel. Composite forms major A380 primary structure (for example the central wing box and tail), so the marked areas should be treated as composite.',
    controls: 'Flight-deck overhead panel: engine master switches and engine/APU fire handles (pull); APU master OFF; battery pushbuttons. The ARFC Control Panels panel shows the exact switch layout.',
    access: 'Main-deck and upper-deck passenger/crew doors and emergency exits, cargo doors and marked break-in points. Both passenger decks and the crew-rest compartments must be searched.',
    fireground: ARFF_FIREGROUND_AIRBUS
  },

  /* ── ATR · 72-500 / 72-600 ─────────────────────────────────────────── */
  'atr72': {
    source: 'ATR 72-500 / 72-600 "Crash Crew Chart" (ATR Product Support), reproduced in the FDOT Aviation Emergency Response Aircraft Guidebook (2011) — paraphrased',
    flammable: 'Fuel is carried in the wing tanks, with fuel vents on the wing; jet fuel. Also marked on the crash crew chart as hazardous: the hydraulic accumulators; the oxygen cylinder in the flight compartment; the battery; and the cargo-door area.',
    batteries: 'Battery, marked on the crash crew chart (forward fuselage / nose area), with its control on the flight deck.',
    controls: 'Flight deck: engine 1 and engine 2 fire handles; battery switch. The crash crew chart shows the exact control layout.',
    access: 'Passenger/crew door and service door, plus an emergency exit; a cargo door. Break-in / cut-in points are marked on the chart.',
    fireground: ARFF_FIREGROUND_GENERIC
  },

  /* ── EMBRAER · E190-E2 (ERJ 170-190 family) ────────────────────────── */
  'e190e2': {
    source: 'Embraer ERJ 170-190 "Flammable Materials Locations" and related charts (Embraer), reproduced in the FDOT Aviation Emergency Response Aircraft Guidebook (2011) — paraphrased; the E190-E2 is the re-engined E190, so the family layout applies',
    flammable: 'Fuel is Jet A-1 / JP-8 in left and right wing tanks (about 12,100 L / 3,196 US gal for the E190); there is no centre tank. Also marked as hazardous: the APU in the tail; the hydraulic reservoir and hydraulic accumulator; the flight-crew oxygen cylinder; and the electronic compartment, which holds the batteries.',
    batteries: 'Batteries are in the electronic compartment (forward equipment bay).',
    controls: 'Flight deck: engine fire handles (pull to shut off the engine, rotate to discharge the extinguishing system); guarded buttons to discharge the APU and cargo-compartment fire bottles. The APU is in the tail.',
    access: 'Forward and aft passenger doors and forward and aft service doors, each with an escape slide that is automatically disarmed when the door is opened from outside. Cut-out areas are marked "CUT HERE FOR RESCUE" on the Embraer chart.',
    fireground: ['Approach wheels from the front or rear only, and do not open an engine compartment before the fire is extinguished.'].concat(ARFF_FIREGROUND_GENERIC)
  },

  /* ── BOMBARDIER · CRJ-900 ──────────────────────────────────────────── */
  'crj900': {
    source: 'Bombardier CRJ900 Airport Planning Manual (CSP C-020, Rev 11, 17 Dec 2015) — paraphrased; exit and door detail only',
    access: 'Main passenger door opens outward and down and has integral stairs; it can be operated from inside and outside. The overwing emergency exits are plug-type and can be opened from inside or outside. The galley service door is a Type 1 emergency exit. Cargo doors are semi-plug type, opened from outside with an external handle, and are not emergency exits. Sill-to-ground heights: passenger and service doors about 5 ft 8 in (1.73 m); forward overwing exit about 8 ft 1 in (2.46 m); aft overwing exit about 8 ft 2 in (2.48 m); aft equipment compartment door about 6 ft 5 in (1.98 m).',
    pending: 'The CRJ airport planning manual does not publish the flammable/hazardous-material, battery or composite location charts. Those locations are awaiting an operator or SME source.',
    fireground: ARFF_FIREGROUND_GENERIC
  },

  /* ── BOMBARDIER · CRJ-1000 ─────────────────────────────────────────── */
  'crj1000': {
    source: 'Bombardier CRJ1000 Airport Planning Manual (CSP D-020, Rev 8, 17 Dec 2015) — paraphrased; exit and door detail only',
    access: 'Same door arrangement as the CRJ900: the main passenger door opens outward and down with integral stairs and can be worked from inside or outside; the overwing emergency exits are plug-type, openable from inside or outside; the galley service door is a Type 1 emergency exit; cargo doors are semi-plug type opened from outside and are not emergency exits. Sill-to-ground heights: passenger and service doors about 5 ft 8 in (1.73 m); forward overwing exit about 8 ft 1 in (2.48 m); aft overwing exit about 8 ft 2 in (2.50 m); aft equipment compartment door about 6 ft 5 in (1.96 m).',
    pending: 'The CRJ airport planning manual does not publish the flammable/hazardous-material, battery or composite location charts. Those locations are awaiting an operator or SME source.',
    fireground: ARFF_FIREGROUND_GENERIC
  },

  /* ── FOKKER · 100 ──────────────────────────────────────────────────── */
  'f100': {
    pending: 'No public Fokker 100 aircraft rescue and fire fighting chart could be located. The general systems information on this tab is retained, but the hazard-location rows (flammable materials, batteries, composite, break-in points) are awaiting an operator or SME source.',
    fireground: ARFF_FIREGROUND_GENERIC
  }

};
