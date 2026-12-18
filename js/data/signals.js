/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   Signals & communications — training reference
   -------------------------------------------------------------------------
   Two jobs on every incident: talking TO THE PILOT, and talking to the
   ATTACK CREWS/DRIVERS on the radio.

   The pilot-signal set below is the standard 35 marshalling signals, with
   the station's own figures from the AM RISK & TRAINING marshalling
   training library (assets/photos/signals/). Descriptions are paraphrase in
   our own words — the authoritative wording is the published aerodrome
   AIP / Flight Guide (CAA SA), the ICAO Annex 2 signal set, and the
   station SOP. Nothing here is a quotation of those documents.
   ========================================================================= */

var SIG_CAVEAT = 'Descriptions are training reference, paraphrased. Confirm against the aerodrome AIP / Flight Guide, the station marshalling SOP and the pilot briefing before relying on any signal.';

/* Attribution for the pilot-signal figures and the ARFF hand signals. */
var SIG_SOURCE = 'Figures: AM RISK & TRAINING image library \u00b7 internal training use \u2014 from the station marshalling and ARFF hand-signal training material. Signal set to be confirmed against the aerodrome AIP / Flight Guide and station SOP before operational use.';

/* ── Marshalling signals to the pilot (standard set, with figures) ─────── */

var SIG_PILOT = [
  {
    id: 'wingwalker',
    name: 'Wingwalker / guide',
    desc: 'Right arm up above head level with the wand pointing up; the left arm moves forward and back at thigh height to show the direction of travel.',
    when: 'Aircraft or helicopter being moved under a walker\u2019s direction',
    img: 'assets/photos/signals/011-wingwalker-guide.png'
  },
  {
    id: 'identify-gate',
    name: 'Identify gate or stand',
    desc: 'Both arms fully extended straight overhead, wands pointing up, held still until the pilot acknowledges.',
    when: 'Confirming the correct gate or stand',
    img: 'assets/photos/signals/012-identify-gate-or-stand.png'
  },
  {
    id: 'proceed-next',
    name: 'Proceed to next signalman / as directed',
    desc: 'Point both arms upward, then open them out to the sides indicating the next signalman, or the direction given by the tower.',
    when: 'Clearing the aircraft to move on',
    img: 'assets/photos/signals/013-proceed-to-next-signalman.png'
  },
  {
    id: 'taxi-straight',
    name: 'Taxi straight ahead',
    desc: 'Arms bent at the elbow, moving the wands up and down from chest height toward the knees \u2014 a patting motion.',
    when: 'Guiding the aircraft to taxi forward',
    img: 'assets/photos/signals/021-taxi-straight-ahead.png'
  },
  {
    id: 'turn-left',
    name: 'Turn left (pilot\u2019s view)',
    desc: 'Right arm held out at 90\u00b0 to the body; the left arm sweeps repeatedly over and under it.',
    when: 'Guiding a turn to the pilot\u2019s left',
    img: 'assets/photos/signals/022-turn-left.png'
  },
  {
    id: 'turn-right',
    name: 'Turn right (pilot\u2019s view)',
    desc: 'Left arm held out at 90\u00b0 to the body; the right arm sweeps repeatedly over and under it.',
    when: 'Guiding a turn to the pilot\u2019s right',
    img: 'assets/photos/signals/023-turn-right.png'
  },
  {
    id: 'normal-stop',
    name: 'Normal stop',
    desc: 'Arms and wands fully out at 90\u00b0 to the sides, then raised slowly above the head until the wands cross; hold while the aircraft comes to a stop.',
    when: 'Routine stop before entering the stand',
    img: 'assets/photos/signals/031-normal-stop.png'
  },
  {
    id: 'emergency-stop',
    name: 'Emergency stop',
    desc: 'Arms and wands brought abruptly to the top of the head, crossing. The one signal that overrides everything else.',
    when: 'Any emergency \u2014 stop the aircraft immediately',
    img: 'assets/photos/signals/032-emergency-stop.png'
  },
  {
    id: 'set-brakes',
    name: 'Set brakes',
    desc: 'Open palm raised just above shoulder height; hold the position until the pilot acknowledges.',
    when: 'Before applying chocks or towing',
    img: 'assets/photos/signals/033-set-brakes.png'
  },
  {
    id: 'release-brakes',
    name: 'Release brakes',
    desc: 'Closed fist raised just above shoulder height; hold the position until the pilot acknowledges.',
    when: 'After removing chocks, before towing',
    img: 'assets/photos/signals/041-release-brakes.png'
  },
  {
    id: 'chocks-in',
    name: 'Chocks inserted',
    desc: 'Arms and wands fully extended above the head, wands jerked inward until they touch.',
    when: 'Chocks placed',
    img: 'assets/photos/signals/042-chocks-inserted.png'
  },
  {
    id: 'chocks-out',
    name: 'Chocks removed',
    desc: 'Arms and wands fully extended above the head, wands jerked outward.',
    when: 'Chocks clear',
    img: 'assets/photos/signals/043-chocks-removed.png'
  },
  {
    id: 'start-engines',
    name: 'Start engines',
    desc: 'Right arm raised to head level with the wand pointing up, moved in a circle; the left arm points at the engine to be started.',
    when: 'Departure',
    img: 'assets/photos/signals/051-start-engines.png'
  },
  {
    id: 'cut-engines',
    name: 'Cut engines',
    desc: 'Arm extended forward at shoulder level, then the hand and wand drawn up to the top of the head and back \u2014 a throat-cutting motion.',
    when: 'Fire or fuel hazard at the ramp \u2014 get the engines shut down',
    img: 'assets/photos/signals/052-cut-engines.png'
  },
  {
    id: 'slow-down',
    name: 'Slow down',
    desc: 'Arms extended downward in a patting motion \u2014 the lower the movement, the more the pilot should slow.',
    when: 'Aircraft taxiing too fast',
    img: 'assets/photos/signals/053-slow-down.png'
  },
  {
    id: 'slow-engines',
    name: 'Slow down engines (indicated side)',
    desc: 'Arms down with the wands toward the ground, waved up and down on the side of the engine to be slowed.',
    when: 'Reducing thrust on one engine during taxi',
    img: 'assets/photos/signals/061-slow-down-engines-indicated-side.png'
  },
  {
    id: 'move-back',
    name: 'Move back',
    desc: 'Arms held in front of the body at waist height and rotated forward.',
    when: 'Backing onto the stand, or stand alignment',
    img: 'assets/photos/signals/062-move-back.png'
  },
  {
    id: 'back-starboard',
    name: 'Turns while backing (tail to starboard)',
    desc: 'Left arm with wand pointed down, right arm with wand brought up above the head.',
    when: 'Reversing, tail to the right',
    img: 'assets/photos/signals/063-turns-while-backing-tail-to-starbo.png'
  },
  {
    id: 'back-port',
    name: 'Turns while backing (tail to port)',
    desc: 'Right arm with wand pointed down, left arm brought up above the head.',
    when: 'Reversing, tail to the left',
    img: 'assets/photos/signals/071-turns-while-backing-tail-to-port.png'
  },
  {
    id: 'all-clear',
    name: 'All clear / affirmative',
    desc: 'Right arm raised to head level with the wand pointing up, or an open hand with the thumb raised.',
    when: 'No further instruction is needed from the marshaller',
    img: 'assets/photos/signals/072-all-clear-affirmative.png'
  },
  {
    id: 'hover',
    name: 'Hover',
    desc: 'Arms and wands fully extended at 90\u00b0 to the sides.',
    when: 'Helicopter \u2014 hold the hover',
    img: 'assets/photos/signals/073-hover.png',
    heli: true
  },
  {
    id: 'move-up',
    name: 'Move upwards',
    desc: 'Arms out at 90\u00b0 to the sides, palms facing up, arms moved upward in a repeating motion.',
    when: 'Helicopter \u2014 climb on signal',
    img: 'assets/photos/signals/081-move-upwards.png',
    heli: true
  },
  {
    id: 'move-down',
    name: 'Move downwards',
    desc: 'Arms out at 90\u00b0 to the sides, palms facing down, arms moved downward in a repeating motion.',
    when: 'Helicopter \u2014 descend on signal',
    img: 'assets/photos/signals/082-move-downwards.png',
    heli: true
  },
  {
    id: 'move-left',
    name: 'Move horizontally left (pilot\u2019s view)',
    desc: 'One arm extended horizontally at 90\u00b0 to the body and waved side to side; the other arm points down at the ground.',
    when: 'Helicopter \u2014 translate left on signal',
    img: 'assets/photos/signals/083-move-horizontally-left.png',
    heli: true
  },
  {
    id: 'move-right',
    name: 'Move horizontally right (pilot\u2019s view)',
    desc: 'One arm extended horizontally at 90\u00b0 to the body and waved side to side; the other arm points down at the ground.',
    when: 'Helicopter \u2014 translate right on signal',
    img: 'assets/photos/signals/091-move-horizontally-right.png',
    heli: true
  },
  {
    id: 'land',
    name: 'Land',
    desc: 'Arms crossed with the wands pointing down in front of the body \u2014 the landing is complete.',
    when: 'Helicopter \u2014 touchdown complete',
    img: 'assets/photos/signals/092-land.png',
    heli: true
  },
  {
    id: 'fire',
    name: 'Fire',
    desc: 'Right-hand wand fanned from shoulder to knee, at the same time bringing the left arm and wand up to the top of the nose of the aircraft.',
    when: 'Engine fire \u2014 the pilot is told where it is; get the engines cut',
    img: 'assets/photos/signals/093-fire.png'
  },
  {
    id: 'hold-position',
    name: 'Hold position / stand by',
    desc: 'Arms and wands extended downward at 45\u00b0 to the sides, moved slowly above the head until the wands cross.',
    when: 'Wait where you are',
    img: 'assets/photos/signals/101-hold-position-stand-by.png'
  },
  {
    id: 'dispatch',
    name: 'Dispatch aircraft',
    desc: 'A standard salute with the right hand and/or wand.',
    when: 'Cleared to taxi or depart',
    img: 'assets/photos/signals/102-dispatch-aircraft.png'
  },
  {
    id: 'do-not-touch',
    name: 'Do not touch controls',
    desc: 'Right arm fully extended to the side at shoulder level with an open hand toward the aircraft.',
    when: 'Servicing signals \u2014 keep hands clear',
    img: 'assets/photos/signals/103-do-not-touch-controls.png',
    tech: true
  },
  {
    id: 'connect-power',
    name: 'Connect ground power',
    desc: 'Arms fully extended to the sides at 90\u00b0.',
    when: 'Ground power crew arriving',
    img: 'assets/photos/signals/111-connect-ground-power.png',
    tech: true
  },
  {
    id: 'disconnect-power',
    name: 'Disconnect ground power',
    desc: 'Arms fully extended above the head, wands crossed.',
    when: 'Before the ground power crew arrive',
    img: 'assets/photos/signals/112-disconnect-ground-power.png',
    tech: true
  },
  {
    id: 'negative',
    name: 'Negative',
    desc: 'Right arm straight out at 90\u00b0 to the side of the body and waved up and down three or four times.',
    when: 'Servicing signals \u2014 negative',
    img: 'assets/photos/signals/113-negative.png',
    tech: true
  },
  {
    id: 'interphone',
    name: 'Establish communication (interphone)',
    desc: 'Arms fully extended to the sides and waved forward from the body two or three times.',
    when: 'Establish communication with the flight deck',
    img: 'assets/photos/signals/121-establish-communication-interphone.png',
    tech: true
  },
  {
    id: 'open-close-stairs',
    name: 'Open / close stairs',
    desc: 'Right arm at the side, hand raised to shoulder level with the palm down, pushing from shoulder to knee \u2014 reversed to close.',
    when: 'Crew and passenger access',
    img: 'assets/photos/signals/122-open-close-stairs.png',
    tech: true
  }
];

/* The handful an ARFF crew reaches for most \u2014 called out at the top of the
   page so they are found without scrolling. */
var SIG_PRIORITY = [
  'emergency-stop',
  'cut-engines',
  'fire',
  'slow-down',
  'normal-stop',
  'all-clear'
];

/* ── ARFF hand signals (station sheet) ─────────────────────────────────── */

var SIG_ARFF = [
  {
    name: 'Ready for Operations \u2014 "Everything OK"',
    note: 'Station ARFF hand-signal sheet',
    img: 'assets/photos/signals/arff-everything-ok-ready.png'
  },
  {
    name: 'Straight Stream, Top Turret',
    note: 'Lower hand directs the stream',
    img: 'assets/photos/signals/arff-straight-stream-top-turret.png'
  },
  {
    name: 'Dispersed Pattern Turret',
    note: 'Full fog',
    img: 'assets/photos/signals/arff-dispersed-pattern-turret.png'
  },
  {
    name: 'Bumper Turret Operation',
    note: 'Station ARFF hand-signal sheet',
    img: 'assets/photos/signals/arff-bumper-turret-operation.png'
  },
  {
    name: 'Stop Operations \u2014 Malfunction',
    note: 'Station ARFF hand-signal sheet',
    img: 'assets/photos/signals/arff-stop-operations-malfunction.png'
  }
];

var SIG_LIGHT = [
  { signal: 'Steady green', toAircraft: 'Cleared \u2014 proceed / take off / land', fromArff: 'Watch-out tone \u2014 cleared to continue' },
  { signal: 'Flashing green', toAircraft: 'Cleared to taxi (return to start on ground)', fromArff: 'General signal \u2014 not for take-off' },
  { signal: 'Steady red', toAircraft: 'STOP', fromArff: 'Aerodrome unsafe \u2014 do not land' },
  { signal: 'Flashing red', toAircraft: 'Taxi clear of landing area / move clear', fromArff: 'Aerodrome unsafe \u2014 do not land' },
  { signal: 'Flashing white', toAircraft: 'Return to start point on the aerodrome', fromArff: 'Return to start' },
  { signal: 'Alternating red\u2013green', toAircraft: 'Exercise extreme caution', fromArff: 'Extreme caution' }
];

var SIG_RADIO = {
  lead: 'Radio drill for attack crews and drivers \u2014 fireground orders are short, confirmed, and never assumed.',
  order: [
    'Identify: "Attack 1 to Control" \u2014 use the call sign every transmission.',
    'Orders go one clear instruction at a time: "Control to Attack 1 \u2014 attack from the left flank. Over."',
    'Confirm every order: "Attack 1 \u2014 roger, attacking from the left flank."',
    'Over = I am done talking, reply. Out = conversation over, no reply. Roger = received. Wilco = received and will comply. Say again = repeat. Stand by = wait.',
    'Spell positions and assets with the NATO phonetic alphabet: A=Alpha, B=Bravo, C=Charlie \u2026 M=Mike, T=Tango.',
    'Changes of state are announced, never assumed: "Fire knockdown", "Rotor area clear", "Fuel spill covered".',
    'Safety-critical orders are repeated back verbatim: "Back out \u2014 backing out".',
    'The driver cannot read the panel in gear \u2014 say "stop", "hold", "reverse" \u2014 never gesture into the cab.'
  ],
  phrases: [
    { say: 'Attack from the left/right flank', means: 'Drive the turret to that side of the aircraft' },
    { say: 'Hold position', means: 'Stop, do not advance, engine running' },
    { say: 'Back out / clear the turret', means: 'Reverse off the jet stream/fuel into a clean position' },
    { say: 'Knockdown \u2014 then hold', means: 'Extinguish, then maintain cover for reflash' },
    { say: 'Foam blanket at [location]', means: 'Cover the spill; wing of the aircraft area' },
    { say: 'Stand clear of the [wings/rotor area]', means: 'Blocked sight-line \u2014 move for your own safety' },
    { say: 'Control, requesting water/personnel', means: 'Ask for resupply or tasking through command' },
    { say: 'Abandon using [route]', means: 'Egress instruction under fire' }
  ],
  source: 'Training phraseology in the ICAO/IFSTA style \u2014 paraphrase; verify against station comms SOP.'
};