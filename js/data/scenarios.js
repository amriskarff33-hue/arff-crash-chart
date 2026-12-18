/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   EMERGENCY SCENARIOS
   -------------------------------------------------------------------------
   Sixteen scenarios, every one of which a busy station can actually draw.
   Each scenario is authored once and then carries `variants`: overrides that
   apply to a particular aircraft because its hardware makes the generic text
   wrong. Variants are merged field-by-field by the renderer, so a variant can
   replace just one action line without restating the whole scenario.

   ── Anatomy of a scenario ─────────────────────────────────────────────────
     summary   One sentence a watch commander can read aloud on the way out.
     hazards   What is trying to hurt your crews.
     signs     What the aircraft will show you as you arrive.
     actions   The immediate tasks, in the order they matter.
     cautions  The traps. The things that have killed people.
     variants  Per-aircraft overrides, keyed by aircraft id.

   ── Draft rule ────────────────────────────────────────────────────────────
   None of this is an approved SOP. It is training content awaiting review by
   a qualified ARFF subject matter expert. The app shows a DRAFT banner on
   every scenario until `smeChecked` is set true by that reviewer. Do not
   teach from an un-checked card, and never treat it as authority on the
   fireground.
   ========================================================================= */

/* `var`, not `const`, for the same reason as the aircraft array: app.js reads
   it off `window`. */
var ARFF_SCENARIOS = [

  /* ── 1 ─────────────────────────────────────────────────────────────── */
  {
    id: 'hotbrakes',
    order: 1,
    title: 'Hot Brakes / Brake Fire',
    short: 'Hot brakes',
    icon: 'brake',
    severity: 'high',
    smeChecked: false,
    summary: 'A brake has absorbed more energy than it can shed. It will either cool, or it will ignite and threaten the wheel and the fuel tank above it.',
    hazards: [
      'Intense localised heat at the wheel, radiating into the tyre and rim.',
      'A tyre that has been cooked can let go without warning, throwing a bead of rubber and metal at lethal speed.',
      'Heat conducts into the wheel well, where hydraulic lines and fuel tanks live.',
      'The brake can reignite after it appears out.'
    ],
    signs: [
      'Smoke or scorching from one wheel position, often after a heavyweight landing or a long taxy.',
      'Blistered or melting paint on the wheel, or a grease fire at the hub.',
      'A glowing brake pack visible through the wheel.',
      'The flight crew reporting a hot brake indication or a brake temperature warning.'
    ],
    actions: [
      'Hold everyone well clear of the wheel plane — a burst tyre fires its fragments sideways, in line with the axle.',
      'Cool from the safest angle you can: approach from fore or aft of the wheel, never straight abeam.',
      'Apply water or foam to the brake pack and the wheel; keep a watching brief after knockdown.',
      'Watch the wheel well and the fuel tank above for heat carry-over.',
      'Keep the aircraft parked with the affected wheel area clear until the crew confirm the brake has cooled.'
    ],
    cautions: [
      'Never put water into the wheel from directly abeam. A tyre can burst minutes after the fire looks out.',
      'A hot brake does not always smoke. Check brake temperature indications from the crew.',
      'Do not let the aircraft taxy or be towed until the wheel is cooled and inspected.',
      'Wheel-area fires often involve hydraulic fluid too — Skydrol decomposes at high temperature into toxic vapour. Full BA at every wheel fire.'
    ],
    variants: {
      atr72: {
        summary: 'A brake or bearing on a fixed main gear has overheated. With no retraction the heat has nowhere to hide, and the tyre is close to the fuselage.',
        cautions: [
          'The ATR main gear is FIXED — there is no wheel well, so heat goes straight into the surrounding structure and the tyre.',
          'One wheel per leg, so a single failed brake removes a large share of the aircraft\u2019s stopping power.',
          'The propeller disc is close to the gear; keep clear of the prop arc when approaching from the front.'
        ]
      },
      e190e2: {
        cautions: ['Carbon brakes hold heat for a long time. Expect re-ignition and keep a cooling watch after knockdown.']
      },
      crj900: {
        cautions: ['Regional jet wheels are low to the ground. Approach from the fore/aft arc, not abeam, and mind the low wing tip and the engine inlet.']
      }
    }
  },

  /* ── 2 ─────────────────────────────────────────────────────────────── */
  {
    id: 'enginefire',
    order: 2,
    title: 'Engine Fire / APU Fire',
    short: 'Engine / APU fire',
    icon: 'engine',
    severity: 'critical',
    smeChecked: false,
    summary: 'Fire in a powerplant, a nacelle, or the auxiliary power unit in the tail. The nacelle contains fuel, oil, hydraulics and hot metal.',
    hazards: [
      'Fuel-fed fire under a pressurised cowling — opening it too early adds air and can flash back.',
      'Flames over the wing, directly above the fuel tank.',
      'A running engine is an ingestion and blast hazard across a wide arc ahead of and behind it.',
      'Bleed-air and hydraulic lines that can fail and spray.'
    ],
    signs: [
      'Flame or black smoke from a nacelle or the tail cone.',
      'The crew reporting an engine or APU fire warning.',
      'Paint burning off the cowl, or a glow at the exhaust.',
      'An engine that has been shut down but continues to smoke.'
    ],
    actions: [
      'Confirm the crew have shut the engine down and pulled the fire handle before you commit crews.',
      'Attack from ahead of the wing and upwind, aimed at the nacelle openings and the lower cowl.',
      'Cool the wing and the tank area above the fire to stop it spreading into the wet wing.',
      'Rise to the tail if the APU is the source, and cool the tail cone and rear fuselage.',
      'Keep a caution every few minutes — a nacelle fire can reflash for a long time.'
    ],
    cautions: [
      'Never open a cowling until the fire is knocked down AND the engine/APU is confirmed shut down and cooled.',
      'Do not cross the engine intake or the exhaust line at any time while the engine may still turn.',
      'A fire in one engine on a wing tank can spread along the wing — protect the adjacent engine and the tank.',
      'Water or foam down the air inlet may not reach the seat of the fire — the accessory section sits around the core. A clean agent, or a piercing attack into the accessory area, is the reliable complement.'
    ],
    variants: {
      "b747-400": {
        actions: [
          'Identify which of the FOUR engines is involved before you commit. The inner engines are over the wing-to-body fairing; the outer are well outboard.',
          'Confirm the crew have shut that engine down and pulled the fire handle.',
          'Attack from ahead of the wing, upwind, aimed at the nacelle openings.',
          'Cool the wing and tank above the fire, and protect the adjacent engine.'
        ],
        cautions: ['With four engines, be certain of the affected nacelle. Wrong-engine foam wastes the pass you may not get again.']
      },
      "b747-8": {
        cautions: ['GEnx nacelles run very hot. Allow more cooling time and expect the cowl to remain a reflash risk.']
      },
      a380: {
        cautions: ['Four engines under a very large wing. The wing contains a big tank volume; protect it early. Upper-deck doors are not your route to an engine fire.']
      },
      atr72: {
        summary: 'Fire in a turboprop nacelle or the engine accessory bay. The propeller adds a large, invisible danger arc.',
        hazards: [
          'A windmilling propeller — the engine may not be shut down even if the crew have selected it off.',
          'Propeller blades and the reduction gearbox close to the nacelle you are trying to reach.',
          'Turbine heat soak that keeps the nacelle hot long after shutdown.'
        ],
        signs: ['Flame or smoke from a nacelle; the crew reporting an engine fire; a propeller that will not stop turning.'],
        actions: [
          'Do not approach the propeller disc from any angle until the prop is confirmed stopped and, where possible, feathered.',
          'Attack the nacelle from ahead of or behind the wing, never through the prop arc.',
          'Cool the nacelle and the wing root; watch the fuel tank.',
          'Keep a reflash watch on the turbine casing.'
        ],
        cautions: [
          'A windmilling prop is a guillotine. Treat the whole disc plane as a kill zone until told otherwise.',
          'There is no APU on the ATR, so an \u201cAPU fire\u201d here is always an engine nacelle fire.'
        ]
      }
    }
  },

  /* ── 3 ─────────────────────────────────────────────────────────────── */
  {
    id: 'wheelwell',
    order: 3,
    title: 'Wheel Well Fire',
    short: 'Wheel well fire',
    icon: 'wheelwell',
    severity: 'critical',
    smeChecked: false,
    summary: 'Fire inside a wheel bay. It is enclosed, packed with hydraulics, tyres and wiring, and it sits directly beneath the fuel tank.',
    hazards: [
      'An enclosed space: water and foam must be directed into the bay openings, not just at the outside.',
      'Hydraulic fluid under pressure spraying onto hot brakes or metal.',
      'Tyres in the bay adding fuel load to a fire that is already hard to reach.',
      'Conduction up into the wing tank above.'
    ],
    signs: [
      'Smoke from a wheel bay or from the wing root.',
      'The crew reporting a wheel well fire warning.',
      'Heat visible at the bay doors or the wing-to-body fairing.',
      'Paint or sealant burning on the belly.'
    ],
    actions: [
      'Confirm the crew have stopped the aircraft and, if fitted, shut down and pulled the handles.',
      'Attack into the bay openings with a straight or narrow pattern so the agent reaches the fire seat.',
      'Cool the wing underside and the tank above the bay.',
      'Stand off the wheels — a tyre cooked in a closed bay can burst outward.',
      'Hold the area and keep checking; a bay fire hides in corners.'
    ],
    cautions: [
      'You usually cannot see the fire itself. Work by indication, heat and smoke, and keep applying agent to the openings.',
      'A wheel well fire and a hot brake fire present almost identically from outside. Treat an uncertain case as a bay fire until proven otherwise.'
    ],
    variants: {
      atr72: {
        summary: 'No wheel well exists — a bay fire on the ATR is not a scenario. Read this as a gear-leg, brake or bearing fire instead.',
        actions: [
          'Treat as a gear-leg fire: the fixed main gear and its associated structure are the fire location.',
          'Cool the gear leg, brake and wheel from fore/aft, never abeam.',
          'Protect the fuselage side and the wing root above the leg.'
        ],
        cautions: ['Fixed gear means no bay. Do not waste a pass trying to inject agent into a wheel well that is not there.']
      }
    }
  },

  /* ── 4 ─────────────────────────────────────────────────────────────── */
  {
    id: 'blowntyres',
    order: 4,
    title: 'Blown Tyres / Tyre Burst',
    short: 'Blown tyres',
    icon: 'tyre',
    severity: 'high',
    smeChecked: false,
    summary: 'One or more tyres have failed on landing or taxy. The aircraft may be sitting on rims, and the failed tyre is a fragmentation hazard.',
    hazards: [
      'A burst tyre throws tread, bead and rim fragments sideways, in line with the axle.',
      'An adjacent tyre, heated by the failure, can burst minutes later.',
      'The aircraft may list and drop a wingtip, engine nacelle or propeller toward the ground.',
      'Debris and rubber on the runway create a secondary hazard for responding vehicles.'
    ],
    signs: [
      'Aircraft sitting low on one side, or on the rim.',
      'Tyre debris on the runway or taxyway behind the aircraft.',
      'Smoke or heat from the failed wheel position.',
      'The crew reporting a tyre failure or an asymmetric handling problem.'
    ],
    actions: [
      'Approach and work from fore or aft of the wheel plane, never abeam.',
      'Cool any adjacent tyre that took heat from the failure.',
      'Check the aircraft attitude — a dropped wing tip, nacelle or prop may need support or an evacuation threat assessed.',
      'Clear debris from the runway approach path before it reaches a responding vehicle.',
      'Confirm with the crew whether the aircraft can be moved or must be evacuated in place.'
    ],
    cautions: [
      'The wheel plane is the danger plane. Passengers who jump from an overwing exit over a failed main gear can land in it.',
      'A tyre that has been overheated can let go with no smoke and no warning.'
    ],
    variants: {
      "b777-200er": {
        actions: [
          'Remember the 777 bogie: SIX wheels per main leg. A single failure sits in a bogie of six, so the aircraft may still sit nearly level.',
          'Cool the failed wheel AND its neighbours in the bogie before anyone goes near.',
          'Do not assume a 777 with one failed tyre is immobile — it may still be able to taxy clear.'
        ],
        cautions: ['A 777 bogie holds a lot of stored energy. Treat every wheel in the failed bogie as suspect.']
      },
      "b777-300er": {
        cautions: ['Six wheels per leg on the bogie. One failure may leave the aircraft able to move; confirm with the crew before committing to an in-place evacuation.']
      },
      a380: {
        actions: [
          'The A380 has body gear as well as wing gear — establish WHICH leg failed before you position.',
          'Cool the failed wheel and the adjacent wheels in that leg.',
          'Check both sides: a body-gear failure affects the fuselage more than a wing-gear failure.'
        ],
        cautions: ['Multiple gear legs mean a clear identification problem. Do not cool the wrong leg.']
      },
      atr72: {
        actions: [
          'One wheel per main leg. A single failure leaves the ATR resting on a rim or on the leg structure.',
          'Cool the failed wheel from fore/aft and check the adjacent structure.',
          'Expect a significant list; watch the propeller tip clearance on the low side.'
        ],
        cautions: ['With one wheel per leg there is no redundancy — a failure means the aircraft is going nowhere until it is lifted.']
      }
    }
  },

  /* ── 5 ─────────────────────────────────────────────────────────────── */
  {
    id: 'nosegear',
    order: 5,
    title: 'Nose Gear Misalignment / Collapse',
    short: 'Nose gear',
    icon: 'nosegear',
    severity: 'high',
    smeChecked: false,
    summary: 'The nose gear is not tracking straight, is cocked, or has failed. Every metre the aircraft rolls on that gear grinds tyre and metal and risks the nose dropping.',
    hazards: [
      'The nose gear will smoke and then the tyres will burst as they are dragged sideways.',
      'The gear can fail and the nose can drop, pitching the aircraft forward.',
      'The forward fuselage can strike the ground and halt the aircraft abruptly.',
      'The cockpit crew are directly above the failure — a collapse puts them at risk.'
    ],
    signs: [
      'The aircraft tracking a curve on the runway or taxyway, or a visible list to one side at the nose.',
      'Smoke and sparks from the nose gear as it drags.',
      'A long landing, or a crew report of steering failure or a gear indication.',
      'The nose lowering toward the ground.'
    ],
    actions: [
      'Get the aircraft stopped as soon as it is safe — every metre on a misaligned nose gear makes it worse.',
      'Position a stair truck or access to the forward doors on standby for an evacuation.',
      'Cool the nose gear and tyres; expect tyres to smoke and then blow.',
      'Keep everyone out of the nose gear’s plane of travel and out from under the forward fuselage.',
      'Be ready for the nose to drop; the cockpit crew may need evacuation via the side windows or a forward door.'
    ],
    cautions: [
      'Never stand in front of or beside a misaligned nose gear. If it lets go it will move suddenly.',
      'The gear will spark. On a fuel spill that is an ignition source. Check for fuel before you assume you only have a gear problem.',
      'A cockpit crew cannot readily abandon an aircraft whose nose is on the ground — you will be their exit.'
    ],
    variants: {
      "b737-800": {
        summary: 'A 737 nose gear is cocked or collapsed. The low nose sits close to the ground and the forward doors are within reach of a stair truck.',
        actions: [
          'Get the aircraft stopped; the 737 nose gear can fold if it rolls on a cocked assembly.',
          'Bring a stair truck to the forward LEFT door — that is the standard passenger exit at the nose.',
          'Cool the nose gear and tyres from the side, staying out of the gear\u2019s plane.',
          'Prepare to evacuate the cockpit crew through the forward doors or the sliding cockpit windows.'
        ],
        cautions: [
          'The 737 sits low forward. A collapsed nose can pin the forward door sill close to the ground — check the door can still be reached.',
          'Mind the engine nacelles on both sides; the 737 sits low and the nacelles are close to the ground.'
        ]
      },
      a380: {
        summary: 'Nose gear problem on this very large aircraft. Door sills are far above the ground and a standard ladder will not reach them.',
        actions: [
          'Stop the aircraft immediately; a mass this heavy on a cocked nose gear risks a much bigger structural failure.',
          'Request the airport high-reach platform; a standard ground ladder will not reach an A380 main-deck door sill.',
          'Cool the nose gear and tyres; keep all crews clear of the gear plane.',
          'Plan the forward-door evacuation with the flight crew; the flight deck sits on the main deck, well above the ground.'
        ],
        cautions: [
          'A380 door sills are high. Standard ground escapes do not apply — this is a high-reach job.',
          'The aircraft carries enormous momentum even at taxy speeds. Get it stopped early.'
        ]
      },
      "b747-400": {
        cautions: ['The 747 nose is high and the cockpit is on the upper deck. A collapsed nose strands the crew above the ground — plan high-reach access.']
      },
      "b787-9": {
        cautions: ['Composite nose gear bay structure; a hard nose drop can shear gear fittings rather than bend them. Treat the indication as a possible impending collapse.']
      },
      atr72: {
        actions: [
          'The ATR nose gear is fixed like the main gear — a misalignment is a steering or bearing fault, not a retraction fault.',
          'Stop the aircraft; a fixed nose gear that is cocked will grind the same tyre continuously.',
          'Cool the nose wheels and check the steering collar.'
        ],
        cautions: ['Do not expect the nose to \u201cretract\u201d — but it can still collapse. Treat a cocked fixed gear as a collapse risk.']
      }
    }
  },

  /* ── 6 ─────────────────────────────────────────────────────────────── */
  {
    id: 'maingear',
    order: 6,
    title: 'Main Gear Collapse / Gear-Up Landing',
    short: 'Main gear',
    icon: 'maingear',
    severity: 'critical',
    smeChecked: false,
    summary: 'A main gear leg has failed, is not down, or collapses on contact. The aircraft can drop a wing, drag a nacelle, and spill fuel.',
    hazards: [
      'A wingtip, engine nacelle or propeller grinding on the runway — a spark and fuel-ignition source.',
      'The aircraft can swing or veer, threatening to leave the runway.',
      'Fuel tanks in the wing and fuselage can rupture and pool.',
      'A collapsed gear can trap or block a door, closing an evacuation route.'
    ],
    signs: [
      'A wing low with a nacelle or wingtip scraping.',
      'Sparks from the runway contact point.',
      'Aircraft veering or unable to hold a straight line.',
      'The crew reporting a gear-unsafe indication or a gear failure.'
    ],
    actions: [
      'Anticipate an evacuation as the aircraft stops and position crews at the doors.',
      'Foam the runway path ahead and the pooling fuel if the wing or belly is scraping.',
      'Cool any grinding metal and the contacted structure.',
      'Check which exits remain usable; a collapsed gear can jam a door or drop a sill below reach.',
      'Control fuel spill first — it is the ignition source for everything else.'
    ],
    cautions: [
      'A scraping nacelle or wingtip is throwing sparks through a fuel film. Suppress the fuel, do not just chase the fire.',
      'Do not assume the aircraft is level. Work out which side is down before you send crews under a wing.'
    ],
    variants: {
      "b777-200er": {
        summary: 'A 777 main gear has failed. The six-wheel bogie is heavy and a collapse can drop the whole wing and nacelle.',
        actions: [
          'Identify which of the two 12-wheel main legs has failed.',
          'Foam the contact path and any fuel under the lowered wing or nacelle.',
          'Check the overwing area — but remember there are NO overwing exits on a 777.',
          'Position at the eight doors; a collapsed gear may make one door unusable.'
        ],
        cautions: ['The 777 has no overwing exits. If a main gear failure traps a door, the remaining exits are all you have — count them early.']
      },
      a380: {
        actions: [
          'Establish whether the wing gear or the body gear has failed; on the A380 they behave differently.',
          'A body-gear failure drops the centre fuselage; a wing-gear failure drops the wing and outer engine.',
          'Foam the contact path and fuel; the A380 carries enormous fuel volume.',
          'Plan a two-deck evacuation; the upper deck may need the high-reach platform.'
        ],
        cautions: ['A collapsed A380 body gear is a mass-casualty aircraft on the ground. Set up for many walking wounded as well as entrapment.']
      },
      "b747-400": {
        actions: [
          'The 747 has FOUR main gear legs — establish which one failed.',
          'A wing-gear failure drops the wing and the two engines on that side; a body-gear failure drops the centre.',
          'Foam the contact path and fuel, and protect the upper deck for evacuation.'
        ],
        cautions: ['Four legs make identification harder. Confirm before you commit.']
      },
      atr72: {
        summary: 'The ATR has FIXED main gear, so a gear-up landing is not a scenario. This card is for a structural collapse or a leg failure.',
        actions: [
          'Treat as a structural gear failure: the leg has failed in place.',
          'Cool the failed leg and check the wing root structure.',
          'Control any fuel spill from the wing.',
          'Watch the propeller tip clearance on the low side.'
        ],
        cautions: ['No retraction means a \u201cgear-up\u201d landing cannot happen — but a leg can still collapse.']
      }
    }
  },

  /* ── 7 ─────────────────────────────────────────────────────────────── */
  {
    id: 'smoke',
    order: 7,
    title: 'Smoke in Cockpit / Cabin',
    short: 'Smoke in cockpit / cabin',
    icon: 'smoke',
    severity: 'critical',
    smeChecked: false,
    summary: 'Smoke inside the pressure hull. The source is usually electrical, and the tactic is to find it before the crew have to evacuate into your foam.',
    hazards: [
      'Smoke on a passenger aircraft is toxic combustion product — cyanide and carbon monoxide from seat foam and composites.',
      'The source is often hidden behind panels, in the avionics bay, or in a cargo hold.',
      'An evacuation can follow at any moment, with the whole cabin at the doors at once.',
      'The crew may be incapacitated if the flight deck is involved.'
    ],
    signs: [
      'Smoke from a door, an outflow valve, or the avionics bay vents.',
      'The crew reporting a smoke warning or declaring an emergency.',
      'Passengers already at the doors as you arrive.',
      'A smell of burning insulation or hot plastic around the airframe.'
    ],
    actions: [
      'Establish the source if you can: flight deck, cabin, avionics bay, cargo or APU/bleed.',
      'Stand by at all usable doors for an evacuation, with boards and lighting.',
      'If the source is electrical, shut down the relevant ground power and coordinate with the crew.',
      'Do not put agent into the cabin unless there is visible fire — the crew own the interior until they evacuate.',
      'Be ready for a rapid, full-cabin evacuation the moment a door opens.'
    ],
    cautions: [
      'Smoke without visible fire is still an emergency. Treat a full cabin of walking passengers as the likely outcome and set up for it.',
      'Do not open a cargo door to investigate unless the crew confirm the hold and you are prepared for a flashover of the cargo itself.'
    ],
    variants: {
      "b787-9": {
        summary: 'Smoke in a composite-bodied aircraft, possibly from the lithium-ion main batteries. The battery is in its own right a fire and thermal-runaway hazard.',
        actions: [
          'The 787\u2019s main batteries are LITHIUM-ION and sit in the lower fuselage. Treat a battery smoke report as a thermal-runaway incident, not a wiring fault.',
          'Expect very hot, aggressive smoke and possible re-ignition inside the battery enclosure.',
          'Stand by all eight doors for an evacuation; do not attempt to open the battery enclosure with standard equipment.',
          'Coordinate with the crew for battery shutdown and cabin smoke procedures.'
        ],
        cautions: [
          'A lithium battery in thermal runaway can reignite hours later. Do not stand down on the battery indication going quiet.',
          'Composite smoke is more toxic than metal-airframe smoke. Full BA when working near the aircraft.'
        ]
      },
      "b787-10": {
        cautions: ['Lithium-ion main batteries; treat any smoke report as possible thermal runaway and keep a long cooling watch.']
      },
      a350: {
        cautions: ['Composite airframe. The smoke is likely more toxic and the structure behaves differently under heat than a metal fuselage. Full BA and a long watch.']
      }
    }
  },

  /* ── 8 ─────────────────────────────────────────────────────────────── */
  {
    id: 'cargo',
    order: 8,
    title: 'Cargo Compartment Fire',
    short: 'Cargo fire',
    icon: 'cargo',
    severity: 'critical',
    smeChecked: false,
    summary: 'Fire in a cargo hold, below the cabin floor or in the belly. It is enclosed, and you usually cannot reach the seat of the fire.',
    hazards: [
      'An enclosed hold with a heavy fuel load: cartons, mail, lithium batteries in freight, sometimes dangerous goods.',
      'The cabin floor above the hold is the passengers\u2019 footing — a floor burn-through drops them into the fire.',
      'The hold may be class D (sealed) on older freighters or class C (suppression) on passengers.',
      'Flames can vent from the hold at the door or through the skin.'
    ],
    signs: [
      'Smoke from a cargo door, the belly, or through the skin.',
      'The crew reporting a cargo fire warning.',
      'Heat blisters or burning paint on the lower fuselage.',
      'Passengers showing smoke irritation before any visible fire.'
    ],
    actions: [
      'Cool the hold from outside: the belly skin, the cargo door, and the floor structure.',
      'Do not open a cargo door on a suspected hold fire — you will feed it air and it can flash.',
      'Protect the cabin floor above the hold; passengers may need to evacuate before it weakens.',
      'Coordinate with the crew on the built-in hold suppression before you commit an external attack.',
      'Set up for a cabin evacuation; a hold fire often ends as one.',
      'Plan for a sustained attack. The UPS 1307 DC-8 hold fire (Philadelphia, 2006) was brought under control only after more than four hours.'
    ],
    cautions: [
      'Never open a cargo door to a suspected fire. The inrush of air can kill you and everyone on the ramp.',
      'Lithium batteries in freight are the classic cause of an unfightable hold fire. Assume the worst and protect the cabin.',
      'Every hatch you open is oxygen. In the UPS 1307 fire the first visible flame appeared as hatches were opened for attack — cool the skin and probe rather than open early.'
    ],
    variants: {
      "b747-400": {
        cautions: ['The 747 has large main-deck and lower-deck holds. Confirm WHICH hold before you position; an upper hold fire needs a different approach to the belly.']
      },
      a380: {
        cautions: ['Huge cargo volume across two decks. A belly hold fire can run for a long time beneath the lower cabin floor. Protect the floor early.']
      }
    }
  },

  /* ── 9 ─────────────────────────────────────────────────────────────── */
  {
    id: 'fuelspill',
    order: 9,
    title: 'Fuel Spill / Fuel Fire',
    short: 'Fuel spill',
    icon: 'fuel',
    severity: 'critical',
    smeChecked: false,
    summary: 'Fuel has escaped from a tank, a line or a vent. It is the ignition source for every other scenario — control it first.',
    hazards: [
      'A fuel film on the ground and a vapour cloud around the aircraft.',
      'Any spark, hot brake, engine exhaust or static discharge can light it.',
      'A running fuel fire follows the fuel downhill and under the aircraft.',
      'The tank it came from is still full of the same fuel.'
    ],
    signs: [
      'A wet, iridescent sheen under the aircraft, or dripping fuel.',
      'The smell of kerosene, or visible vapour.',
      'Flame tracking across the ground or a pool fire under a wing.',
      'A crew report of a fuel leak or an engine that will not shut down and is overfuelling.'
    ],
    actions: [
      'Blanket the spill with foam before any ignition source arrives.',
      'Shut down ground power and any running engine; remove ignition sources.',
      'Get the crew and passengers aware, and prepare to evacuate upwind.',
      'Do not let response vehicles drive through the spill.',
      'If it is burning, foam the fuel surface, not the flame; smother, do not chase.',
      'Position uphill and upwind of a burning spill — water runoff pushes burning fuel back downhill.'
    ],
    cautions: [
      'Fuel vapour, not the liquid, is what ignites. A spill with no fire is a vapour-cloud incident.',
      'Static can light a spill. Bond and ground nothing unless you know the aircraft is grounded.',
      'Never use water alone on a fuel fire — it spreads it.',
      'Once a foam blanket is laid, do not walk through or break it — it is the vapour seal, and a break flashes the vapours back at you.'
    ],
    variants: {
      a380: {
        actions: [
          'An A380 fuel load is enormous. A significant spill needs a sustained foam blanket and a large water supply — call for support early.',
          'Protect the wing surface and the ground beneath; the fuel will pool under the very large wing.',
          'Evacuate upwind; the aircraft is too large to move with a spill under it.'
        ],
        cautions: ['The fuel volume on an A380 makes a spill a major incident, not a single-appliance job. Scale up immediately.']
      },
      "b747-400": {
        cautions: ['Large fuel load. Start foam early and call for water supply support.']
      }
    }
  },

  /* ── 10 ────────────────────────────────────────────────────────────── */
  {
    id: 'hydraulics',
    order: 10,
    title: 'Hydraulic Leak / Fire',
    short: 'Hydraulics',
    icon: 'hydraulic',
    severity: 'high',
    smeChecked: false,
    summary: 'Hydraulic fluid has leaked or is burning. Pressurised fluid makes a hot, sustained fire that can reignite readily.',
    hazards: [
      'Hydraulic fluid under pressure sprays as a fine mist that ignites easily.',
      'The fire burns hot and can cut through lines and structure.',
      'The fluid is often toxic and can be absorbed through the skin.',
      'A leak can disable flight controls or landing gear, changing the aircraft\u2019s disposition.'
    ],
    signs: [
      'A fine spray or mist, often with a hiss, from a line or a bay.',
      'A hot, bright flame near the gear, the wing root or the tail.',
      'A crew report of low hydraulic quantity or pressure.',
      'Fluid pooling under the aircraft.'
    ],
    actions: [
      'Identify the leak location and whether it is burning.',
      'Attack with foam or a dry chemical; hydraulic fire needs a smothering agent.',
      'Protect adjacent structure and the fuel tank above the fire.',
      'Keep a long reflash watch — hydraulic fluid stays hot.',
      'Coordinate with the crew; a major leak may mean the gear cannot be lowered or the aircraft cannot be moved.'
    ],
    cautions: [
      'Do not let hydraulic fluid get on your skin or into your eyes; treat it as a toxic material.',
      'A hydraulic fire can be knocked down and come straight back. Watch it for as long as the aircraft is there.'
    ],
    variants: {
      "b777-200er": {
        cautions: ['The 777 has very high system pressures and large fluid volumes. A line failure can produce a serious spray fire in the wheel well or the wing.']
      }
    }
  },

  /* ── 11 ────────────────────────────────────────────────────────────── */
  {
    id: 'battery',
    order: 11,
    title: 'Lithium-Ion Battery Fire',
    short: 'Li-ion battery',
    icon: 'battery',
    severity: 'critical',
    smeChecked: false,
    summary: 'A lithium-ion battery is in thermal runaway. It makes its own oxygen, it is hard to extinguish, and it reignites.',
    hazards: [
      'Thermal runaway: the cell heats itself, vents flammable and toxic gas, and can jet flame.',
      'The battery supplies its own oxidiser, so smothering alone will not stop it.',
      'Re-ignition can happen minutes or hours later.',
      'The venting gas can be explosive in an enclosed space.'
    ],
    signs: [
      'White or grey smoke and a very hot casing, or a hissing/popping vent.',
      'A crew report of a battery or electronic-device fire.',
      'Flame jets from a cell, or a battery pack that keeps reheating after knockdown.',
      'Multiple small devices (phones, tablets) involved in a cabin incident.'
    ],
    actions: [
      'Cool the battery hard and continuously with water; large volumes of water are the practical tool.',
      'Do not rely on a single knockdown — plan for re-ignition.',
      'For a large aircraft main battery, isolate it from the crew and coordinate shutdown.',
      'For a passenger device fire, get it out of the aircraft and cool it outside if it is safe to move.',
      'Keep a thermal watch on the battery location for a long time after it appears out.'
    ],
    cautions: [
      'A lithium battery that looks out can reignite. Do not stand down and do not put it back in the cabin.',
      'Venting gas is toxic and can explode. Ventilate and stay out of the plume.'
    ],
    variants: {
      "b787-9": {
        summary: 'A 787 main or APU lithium-ion battery in thermal runaway. These are large aircraft batteries, not a laptop.',
        actions: [
          'Identify whether it is a MAIN battery or the APU battery; both are large and both are in the lower fuselage.',
          'Cool continuously with copious water; coordinate battery shutdown with the crew.',
          'Do not open the battery enclosure with standard tools.',
          'Maintain a re-ignition watch for as long as the aircraft is present.'
        ],
        cautions: ['Two large lithium batteries on board. One report does not mean only one battery is affected.']
      },
      "b787-10": {
        cautions: ['Large main and APU lithium-ion batteries. Treat as a serious, re-ignition-prone fire; do not stand down early.']
      },
      a350: {
        cautions: ['Lithium-capable batteries. Treat similarly to the 787: copious cooling water, a long re-ignition watch, no early stand-down.']
      }
    }
  },

  /* ── 12 ────────────────────────────────────────────────────────────── */
  {
    id: 'evacuation',
    order: 12,
    title: 'Emergency Evacuation',
    short: 'Evacuation',
    icon: 'evac',
    severity: 'critical',
    smeChecked: false,
    summary: 'The aircraft is evacuating, or about to. Your job is to reach the doors, make the sills safe and move people away from the aircraft.',
    hazards: [
      'Slides that inflate into crew or passengers, or slide failures that drop people from height.',
      'Dense groups of passengers in the path of your vehicles and appliances.',
      'Fuel, fire or a lowered wing in the escape direction.',
      'Crowd control: people running the wrong way, into the aircraft or under it.'
    ],
    signs: [
      'Doors open with slides deploying, or people already on the ground.',
      'The crew declaring an evacuation.',
      'Passengers at the doors or exits, not waiting to be told.',
      'The sound of a slide inflating or a slide failing.'
    ],
    actions: [
      'Send crews to every usable door and exit; lead people upwind and clear of the aircraft.',
      'Assist at the sill of any door whose slide has failed or whose height is a fall risk.',
      'Direct people well clear and count them; the crew need a head count.',
      'Protect the escape route from fire and fuel with foam where needed.',
      'Keep your vehicles out of the passenger escape lanes.'
    ],
    cautions: [
      'A door sill can be 5 m or more above the ground. A failed slide turns a door into a fall hazard — put people at the sill.',
      'Never let a responding appliance drive between the aircraft and the escaping passengers.'
    ],
    variants: {
      f100: {
        summary: 'Fokker 100 evacuation. There are NO exits aft of the wing — the entire rear cabin must come forward.',
        actions: [
          'Concentrate on the forward doors and the four overwing exits. There are NO aft exits.',
          'Move every passenger forward; anyone in the rear cabin has a long way to go.',
          'Assist at the overwing exits — the wing is the escape route to the rear.',
          'Keep the area aft of the wing clear of obstacles; it is a dead end.'
        ],
        cautions: ['No aft exits. Do not station crews expecting an aft evacuation, and do not let the rear cabin become a crush point.']
      },
      a380: {
        summary: 'Two-deck evacuation on an A380. The upper deck cannot be reached by standard ladders.',
        actions: [
          'Request the high-reach platform IMMEDIATELY — the upper-deck doors are out of reach of ground ladders.',
          'Handle the lower deck with standard ground crews; handle the upper deck from the platform.',
          'Count heads by deck; it is easy to lose a whole upper-deck load in the confusion.',
          'Protect both decks\u2019 escape routes with foam where fire threatens.'
        ],
        cautions: ['The upper deck is the A380\u2019s defining ARFF problem. If the platform is not already coming, the upper-deck passengers are trapped.']
      },
      "b747-400": {
        summary: '747 evacuation. Ten main-deck doors and NO overwing exits; the upper deck has its own exit pair.',
        actions: [
          'The upper-deck exit pair needs high-reach equipment; get it moving early — the upper-deck exits are at the rear of the hump.',
          'Manage the main deck from the ten doors; there are NO overwing exits.',
          'Be aware passengers on the upper deck may use the internal stair, not a door — the main deck may see an extra flow.',
          'Count heads by deck; the upper deck is a separate load.'
        ],
        cautions: ['Do not forget the upper deck. It has its own exits and a separate head count, and they are out of reach of a ground ladder.']
      },
      "b747-8": {
        summary: '747-8 evacuation. Ten main-deck doors and NO overwing exits; the upper deck has its own exit pair.',
        actions: [
          'The upper-deck exit pair needs high-reach equipment; get it moving early.',
          'Manage the main deck from the ten doors; there are NO overwing exits.',
          'Count heads by deck; the upper deck is a separate load.'
        ],
        cautions: ['Upper-deck exits need high-reach access. Plan for two decks and two head counts.']
      },
      "b777-200er": {
        summary: '777 evacuation. There are NO overwing exits — eight doors only.',
        actions: [
          'There are NO overwing exits on a 777. Work the eight doors only.',
          'Send crews to doors 1 to 4 on both sides; every passenger must use a door.',
          'Assist at any sill whose slide has failed.',
          'Expect a heavier load at each door than on a type with overwing exits.'
        ],
        cautions: ['No overwing exits. If one door is unusable, the remaining seven carry the whole load — find any unusable door early.']
      },
      "b777-300er": {
        actions: [
          'NO overwing exits on the 777. Work the TEN doors only.',
          'The longer cabin means passengers have further to travel; keep the escape lanes clear.',
          'Assist at any failed slide sill.'
        ],
        cautions: ['Ten doors, no overwing exits. A long cabin with a heavy load per door.']
      },
      "b787-9": {
        actions: ['NO overwing exits on the 787. Work the eight Type A doors only.', 'Assist at the sills and keep the escape lanes clear.'],
        cautions: ['Composite airframe and lithium batteries are secondary hazards even during an evacuation.']
      },
      "b787-10": {
        actions: ['NO overwing exits. Eight doors; the longer cabin means a longer passenger flow.'],
        cautions: ['Watch for lithium battery smoke during the evacuation — the batteries may be the reason for it.']
      },
      atr72: {
        summary: 'ATR 72 evacuation from a low-wing turboprop with a propeller hazard on each side.',
        actions: [
          'Use the forward and rear passenger doors and the overwing exits.',
          'Keep everyone clear of the PROPELLER DISCS on both sides; a windmilling prop is a kill zone.',
          'The low sill height makes the ATR a walking evacuation for many; still assist the less mobile.',
          'Note the aircraft is more compact — passengers clear quickly, but the prop hazard remains.'
        ],
        cautions: ['Propellers. The escape route at the overwing exits passes close to the prop arc on a wing-mounted turboprop.']
      },
      crj900: {
        actions: ['Forward door, forward service door and FOUR overwing exits. Work all of them.'],
        cautions: ['Regional jet overwing exits sit over the wing and close to the engine inlets on some fits.']
      },
      crj1000: {
        cautions: ['Same exit pattern as the CRJ900: forward doors plus four overwing exits.']
      },
      e190e2: {
        cautions: ['Overwing exits sit over the wing close to the engine; keep the escape route clear of the intake.']
      },
      a330: {
        summary: 'A330 evacuation. There are NO overwing exits — eight Type A doors carry the whole cabin.',
        actions: [
          'Work the eight Type A doors only; there are NO overwing exits.',
          'The cabin is long; keep the escape lanes clear and expect a heavy load at each door.',
          'Assist at any failed slide sill.'
        ],
        cautions: ['No overwing exits. If a door is unusable, the remaining seven take the entire load.']
      },
      b767: {
        summary: '767 evacuation. There are NO overwing exits, and the door sills are high.',
        actions: [
          'Work the eight Type A doors; there are NO overwing exits.',
          'The sill height is considerable — slides or a vehicle are needed, and a failed slide is a fall hazard.',
          'Assist at the sills and keep the escape lanes clear.'
        ],
        cautions: ['High door sills. A failed slide on a 767 is a serious fall risk — put crews at the sill.']
      },
      a350: {
        summary: 'A350 evacuation. There are NO overwing exits — eight Type A doors carry the whole cabin.',
        actions: [
          'Work the eight Type A doors only; there are NO overwing exits.',
          'The cabin is long; keep the escape lanes clear and count heads.',
          'Assist at any failed slide sill.',
          'Watch for lithium-battery smoke; a battery thermal event may be why the cabin is evacuating.'
        ],
        cautions: ['No overwing exits. A composite airframe and lithium batteries are secondary hazards even during an evacuation.']
      }
    }
  },

  /* ── 13 ────────────────────────────────────────────────────────────── */
  {
    id: 'overwing',
    order: 13,
    title: 'Overwing Exit Operations',
    short: 'Overwing exits',
    icon: 'overwing',
    severity: 'medium',
    smeChecked: false,
    requiresOverwing: true,
    summary: 'Passengers are leaving via the overwing exits. The wing is now an escape route, and it has its own hazards.',
    hazards: [
      'The wing surface is slippery when wet or foamed and has flap and slat gaps to fall into.',
      'The engine inlet is immediately forward of the overwing exit on most types — a running or windmilling engine is a threat.',
      'Passengers jumping from the wing can land awkwardly or into the path of the failed gear or the engine.',
      'Fuel tank vents and the wet wing are close to where people are now walking.'
    ],
    signs: [
      'Overwing exit hatches open or missing, with passengers on the wing.',
      'A flow of passengers aft along the wing and down the trailing edge.',
      'The crew directing passengers to the overwing exits.',
      'Once on the wing, passengers needing direction and assistance down.'
    ],
    actions: [
      'Position crews at the wing trailing edge to help people down and direct them upwind and clear.',
      'Confirm the engine on that side is shut down and, where possible, the propeller stopped.',
      'Foam or wet down the escape path only if fire threatens; keep the wing surface as safe to walk as you can.',
      'Keep people off the leading edge and away from the engine intake.',
      'Account for people who walked the length of the wing and stepped off at the tip.'
    ],
    cautions: [
      'A windmilling engine at an overwing exit is a lethal combination. Confirm the engine state before you let people walk into its arc.',
      'The wing is high and slippery. A person dropping from the trailing edge can be injured — get crews there to catch and guide.'
    ],
    variants: {
      f100: {
        summary: 'The four overwing exits are the ONLY exits aft of the forward doors on a Fokker 100.',
        actions: [
          'These overwing exits carry most of the cabin. Treat them as primary, not secondary.',
          'Position at the trailing edge with ladders or assistance for the whole cabin flow.',
          'Confirm the engines are shut down; they are close to the overwing path.'
        ],
        cautions: ['With no aft doors, the overwing exits are the evacuation. Do not treat them as a backup.']
      },
      atr72: {
        actions: [
          'Overwing exits on a turboprop open over the wing, close to the PROPELLER. Confirm the prop is stopped before anyone exits.',
          'The wing is low; most passengers can step down, but the prop arc is the hazard.'
        ],
        cautions: ['Propeller disc. Do not let passengers out of the overwing exit into a turning propeller.']
      },
      "b737-800": {
        actions: [
          '737 overwing exits open over the wing, immediately forward of the engine. Confirm the engine is shut down.',
          'Help passengers down the trailing edge and away upwind.'
        ],
        cautions: ['The 737 engine sits close below and forward of the overwing exit. A running engine is an immediate threat to anyone on the wing.']
      },
      b737max8: {
        cautions: ['The LEAP nacelle is larger and closer to the wing than the NG. Keep the overwing path clear of the intake and the exhaust.']
      }
    }
  },

  /* ── 14 ────────────────────────────────────────────────────────────── */
  {
    id: 'overrun',
    order: 14,
    title: 'Landing Overrun / Runway Excursion',
    short: 'Overrun / excursion',
    icon: 'overrun',
    severity: 'critical',
    smeChecked: false,
    summary: 'The aircraft has failed to stop on the runway and is off the paved surface. Gear, fuel tanks and the fuselage are all at risk.',
    hazards: [
      'Soft ground or a gear collapse as the aircraft runs off the surface.',
      'Fuel tank rupture and spill on uneven ground.',
      'The aircraft can break up or catch fire on impact with terrain or obstacles.',
      'Responding over soft ground can bog your own appliances.'
    ],
    signs: [
      'The aircraft off the runway end or side, possibly listing.',
      'A trail of debris and disturbed ground behind it.',
      'Smoke or fire from an engine or the fuselage.',
      'The crew calling for assistance after a rejected or long landing.'
    ],
    actions: [
      'Approach from the upwind side and stay on firm ground where you can.',
      'Assess for fuel spill and fire first; establish a water supply early.',
      'Check the aircraft\u2019s attitude and which exits remain usable.',
      'Protect the evacuation and be ready for casualties on the ground outside the aircraft.',
      'Get a hard-surface route established so appliances do not bog in.',
      'Position first-in appliances uphill and upwind of any spill and protect the egress routes, with turrets able to cover the fuselage \u2014 the first-in unit sets the route for everyone else (ICAO Doc 9137 Pt 1 \u00A712.3.26; IFSTA 6th ed. ch. 12).'
    ],
    cautions: [
      'Soft ground will swallow appliances. Reconnoitre before you drive in.',
      'A breached fuel tank off the runway can pool in terrain away from the aircraft — look for it.',
      'Stay repositionable \u2014 reflash is likely and the incident commander may need to move your appliance.'
    ],
    variants: {
      a380: {
        cautions: ['An A380 excursion is a mass-casualty, two-deck incident. Call for every resource early and establish a two-deck evacuation.']
      },
      "b747-400": {
        cautions: ['Large aircraft, large fuel load, two decks. Scale the response immediately.']
      }
    }
  },

  /* ── 15 ────────────────────────────────────────────────────────────── */
  {
    id: 'structural',
    order: 15,
    title: 'Structural Break-up / Composite Fire',
    short: 'Structural / composite',
    icon: 'structural',
    severity: 'critical',
    smeChecked: false,
    summary: 'The airframe has broken up on impact or a composite structure is burning. Composite behaves unlike metal under fire.',
    hazards: [
      'Composite (carbon-fibre) structure does not conduct heat away like metal and can delaminate, exposing more fuel.',
      'Burning composite releases very toxic smoke and can smoulder inside the skin.',
      'A broken-up airframe has multiple fire seats and many casualties.',
      'Fuel, hydraulics and oxygen lines are all breached at once.'
    ],
    signs: [
      'The airframe in sections, with fires at several points.',
      'Black, acrid smoke characteristic of burning composite.',
      'Fuel and hydraulic fluid pooling around the wreckage.',
      'Casualties both in and around the aircraft.'
    ],
    actions: [
      'Attack the largest fire seat first and protect egress routes for survivors and casualties.',
      'Establish water supply and foam early; a break-up fire is a large incident.',
      'Protect and extract casualties; work with ambulance and rescue.',
      'Treat composite smoke as highly toxic — full BA and no exposed skin.',
      'Prevent fire spreading between sections.'
    ],
    cautions: [
      'Composite smoulders inside the skin. A section that looks out can relight when air reaches the smouldering laminate.',
      'Do not cut into composite structure with power tools until the fire is controlled; you can release trapped gases.',
      'This is a mass-casualty scene. Triage and firefighting run in parallel.',
      'Overhaul is the long game: composite smoulders inside skin and voids. Probe with a TIC and cool until no re-ignition, keeping full BA until the atmosphere is declared clean.'
    ],
    variants: {
      "b787-9": {
        summary: 'A largely composite airframe has broken up. The fire behaviour is not that of a metal aircraft.',
        actions: [
          'Carbon-fibre composite burns through and delaminates differently from aluminium — do not judge the fire by metal experience.',
          'Expect very toxic smoke and internal smouldering.',
          'Check the lithium batteries as an independent fire risk in the wreckage.',
          'Maintain a long re-ignition watch on any composite section.'
        ],
        cautions: ['Composite and lithium batteries on the same wreckage. Two different fire problems at once.']
      },
      "b787-10": {
        cautions: ['Composite airframe plus lithium batteries. Treat both as independent, re-ignition-prone hazards.']
      },
      a350: {
        cautions: ['Composite primary structure; expect smouldering and very toxic smoke. Long re-ignition watch.']
      }
    }
  },

  /* ── 16 ────────────────────────────────────────────────────────────── */
  {
    id: 'groundfire',
    order: 16,
    title: 'Uncontrolled Ground Fire / Full ARFF Response',
    short: 'Full ARFF response',
    icon: 'groundfire',
    severity: 'critical',
    smeChecked: false,
    summary: 'A significant fire on the ground has taken hold. This is the full response: save lives, control the fuel, protect what is left.',
    hazards: [
      'A fire involving fuel, cabins and structure at the same time.',
      'Multiple fire seats and a rapidly spreading fuel fire.',
      'Trapped occupants inside.',
      'Structural collapse of the airframe as the fire weakens it.'
    ],
    signs: [
      'Large-scale fire involving the fuselage, wings or engines.',
      'Heavy black smoke and flame visible from the fire station.',
      'The aircraft stopped, possibly after a crash or a rejected take-off.',
      'People escaping or signalling from inside.'
    ],
    actions: [
      'Attack the fire to create and hold a survivable path for occupants — rescue first, then knock down.',
      'Blanket any fuel fire with foam; stop it following the fuel under the aircraft.',
      'Sustain foam at the ICAO rated application — 8.2 L/min\u00B7m\u00B2 for level A foam (5.5 for B, 3.75 for C) — sized for control within one minute, and keep at least 50% of the discharge rate available while handlines work (ICAO Doc 9137 Pt 1 \u00A72.3.5, 2.5.1, 2.7.1).',
      'Coordinate a rescue entry at the least-affected usable door or a breach point.',
      'Establish water supply and call for mutual aid early; this is not a single-appliance incident.',
      'Protect the escape routes and keep them clear of fire as long as people may still be inside.'
    ],
    cautions: [
      'Rescue and firefighting run together. Do not let the firefight pull every crew away from the occupants.',
      'A burning airframe can collapse. Watch for weakening structure over your crews.',
      'Fuel fire is the driver of everything else. Foam the fuel, not just the flame.',
      'After the main fire is down, win the incident in overhaul: void and ceiling spaces carry hidden fire that can drop down behind crews. Cool until no re-ignition.'
    ],
    variants: {
      a380: {
        cautions: ['Two decks and a very large fuel load. This is the largest ground incident most stations will ever face — escalate immediately.']
      },
      "b747-400": {
        cautions: ['Large fuel load and an upper deck. Start foam and water supply early and plan a two-deck rescue.']
      },
      "b787-9": {
        cautions: ['Composite airframe and lithium batteries add two unusual fire behaviours to the standard ground fire.']
      }
    }
  }
];

/* ── Helpers ───────────────────────────────────────────────────────────── */

function scenarioById(id) {
  return ARFF_SCENARIOS.find((s) => s.id === id) || null;
}

/**
 * Return a scenario with any aircraft-specific variant merged in.
 * Array fields supplied by the variant replace the base array outright —
 * a variant that lists actions is asserting the complete action list for
 * that type, not appending to the generic one.
 */
function scenarioFor(scenario, aircraftId) {
  const variant = (scenario.variants && scenario.variants[aircraftId]) || {};
  const merged = Object.assign({}, scenario, variant);
  merged.variants = scenario.variants;
  merged.isVariant = Object.keys(variant).length > 0;
  return merged;
}

/** Scenarios ordered for display. */
function orderedScenarios() {
  return ARFF_SCENARIOS.slice().sort((a, b) => a.order - b.order);
}
