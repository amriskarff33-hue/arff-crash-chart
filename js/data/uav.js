/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   Unmanned aircraft (UAV / drone) — training reference
   -------------------------------------------------------------------------
   UAV incidents at an aerodrome are growing. This is a first-pass reference
   card: hazards, battery behaviour, and keep-out guidance, paraphrased from
   operator / regulator guidance. DRAFT — verify against station SOP and
   CAA (SACAA) unmanned aircraft rules before treating as authority.
   ========================================================================= */

var UAV_CATS = [
  { name: 'Micro / nano', mto: '< 250 g', note: 'Toy-class; still a struck-aircraft hazard in protected airspace.' },
  { name: 'Small', mto: '\u2264 25 kg', note: 'Most commercial/prosumer multirotors and VTOLs the fire crew will meet.' },
  { name: 'Medium', mto: '25\u2013150 kg', note: 'Agricultural sprayers, long-range VTOL, some cargo prototypes.' },
  { name: 'Large / military', mto: '> 150 kg', note: 'Runway-class platforms \u2014 treat like a small aircraft incident plus weapon/classified hardware cautions if military.' }
];

var UAV_HAZARDS = [
  'Li-ion battery packs are the primary fire hazard \u2014 expect thermal runaway: intense heat, vented toxic/flammable gas, jet-flame behaviour, and a high chance of reignition even after knockdown.',
  'Rotors/props keep spinning or can restart from partial voltage \u2014 do not touch the platform until the operator has confirmed power isolation and you are upwind of any gas venting.',
  'Carbon-fibre props and arms are sharp; fragments scatter at impact.',
  'Payloads can include cameras, sensors, spray chemicals (agri), or (rarely) pyrotechnics \u2014 ask the operator what it carries.',
  'Taxiway/runway strikes: debris on the movement area must be cleared with ATC coordination.'
];

var UAV_ACTIONS = [
  'Contact the operator / ATC. Do not approach an active drone \u2014 it may be damaged and unstable.',
  'Evacuate the immediate area; set a keep-out equal to the expected debris throw \u2014 not less than 30 m if it is still powered or smoking.',
  'Fire on the ground: attack at a distance with a large, continuous water application and let the pack cool \u2014 treat as thermal runaway (see battery card). Do not pick it up or flip it until long-cooled.',
  'Reignition is common: keep the attack line charged and a monitor in place after knockdown.',
  'Small drones: a ballistic net/bag and a bin of water are practical for cooling a detached pack; only trained operators should handle a pack.',
  'Record and photograph; preserve for the operator and for reporting.'
];

var UAV_NOTE = 'UAV guidance is training-level only and is being updated as battery-fire doctrine evolves. \u2014 awaiting SME.';