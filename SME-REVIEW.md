# SME Review Checklist — ARFF Crash Chart (draft)

> Hand this page to the reviewing ARFF subject matter expert alongside the app.
> The chart is a *training and pre-planning aid*, not an approved SOP, and every
> card carries a DRAFT banner until `smeChecked` is set to `true` for that
> scenario (`js/data/scenarios.js`). Nothing here should be taught as authority
> until it has been checked.

## What the app is

A fully offline, browser-only crash chart covering **40 aircraft types** across
**9 manufacturers** and **16 emergency situations** per type. No network, no
server, no build — open `index.html` from the `arff-crash-chart` folder.

- Scenario cards: `js/data/scenarios.js` — summary, hazards, signs,
  immediate actions, cautions, plus per-aircraft `variants`.
- Aircraft data: `js/data/aircraft.js` + `js/data/fleet-extra-a…d.js`
  (specs, gear, exits, systems, caveats, sources).
- Helicopters: `js/data/helicopters.js` + `js/data/heli-scenarios.js` +
  `js/art/heli.js` + `js/data/photos-helicopters.js` +
  `js/data/charts-helicopters.js` — 10 types, rotor keep-out schematic, shared
  response card, 8 helicopter-specific emergency situations (rotor strike,
  running incident, tail-rotor failure, hard landing, engine fire, under-cabin
  fuel fire, battery fire, ditching) with per-type variants, one credited type
  photo per type, and ground rescue booklet / ER chart pages where published.
- UAV / drones: `js/data/uav.js` — classes, battery behaviour, actions.
- Signals & comms: `js/data/signals.js` + `assets/photos/signals/` — 35 standard
  marshalling signals with the station's figures, the five ARFF hand signals,
  ATC light-gun, fireground radio to attack crews.
- Rescue & hazard reference and shutdown controls: `js/data/arff-ref.js`.
- Hazard photographs: `js/data/photos.js`, `js/data/aircraft-detail-photos.js`
  + `assets/photos/…`. Aircraft photos: `js/data/photos-aircraft.js`.
- Manufacturer crash-chart reproductions (internal training use only):
  `js/data/charts.js` + `assets/charts/` (Boeing D6-7829 Rev 32, Airbus ARFC,
  A220 CFR card, FDOT guidebook pages).

## Review priorities

1. **Scenario doctrine** — for all 16 scenarios, check `actions` and
   `cautions`, and every `variants` entry (they replace, not append).
   Particular attention: hot-brakes wheel-plane safety, cargo-hold oxygen
   control and sustained attack (UPS 1307 case), fuel-spill foam-blanket and
   water-runoff wording, engine/APU nacelle access, battery/thermal-runaway
   wording on 787/A350, overwing-exit N/A handling for types without them.
2. **Dangerous-goods / agent wording** — foam vs water vs clean agents and
   complementary agents are paraphrased from IFSTA (6th ed. ch. 4, 7, 9) and
   ICAO Doc 9137 Pt 1; confirm they match station SOP and available agents.
3. **Photo captions** — every caption should match what the image actually
   shows. Incident attributions were verified online (Oct 2026): United 328,
   AA 383, TAM 3054, AF 358, Turkish 1951, US Airways 1549, UPS 1307,
   JAL 787 battery (Boston), Sa Express wheel fire. Frames whose provenance
   could not be confirmed carry **generic captions** (e.g. "Engine lost over
   Michigan", BA 777 = BA38 fuel-ice — captioned for overrun/structural use,
   not engine fire, and the UPS DC-8 cargo fire attributed as UPS 1307).
4. **Helicopters** — the 10 type records now carry **sourced** figures where a
   published source exists: ICAO rotorcraft ER data (MTOW, fuel, rotor diameter,
   fuselage length, pax) for the 8 types ICAO lists, and the Airbus Helicopters
   Ground Rescue Booklets for H125 / H130 / H145 / EC225. Values tagged
   `ICAO` or `Airbus GRB` in the spec table are from those sources; untagged
   values (R44 and AW109 in particular) are still approximate and need a type
   check. Watch for these specific items:
   - **Bell 206** — rotor corrected to 11.28 m and MTOW to 2,064 kg from ICAO
     (206L4 figures); the app now reads "Bell 206 (JetRanger / LongRanger)"
     because the 206 family spans several weights. Confirm which variant the
     station actually sees.
   - **S-92** — ICAO lists rotor diameter *and* length as 17.1 m, which looks
     like a duplicated entry; the app carries ≈20.9 m over rotors pending your
     check. Please confirm from Sikorsky data.
   - **H225** — pax raised to 24 (ICAO maximum); typical offshore fit is
     lower. Confirm what the station would expect.
   - **AW139** — MTOW corrected to 6,400 kg and fuel to 2,063 L (ICAO).
   - **Ground rescue booklets** — Airbus states these may be widely
     disseminated to fire and rescue teams; they are bundled for internal
     training use. Confirm the organisation's position before the pack leaves
     AM RISK. **FDOT guidebook** pages cover the Bell 206B3 / 206L4.
   - **Five types have no chart** (R44, AW109, AW139, B412, S-92): each page
     says "Awaiting source / SME" and asks for the OEM rescue chart. If the
     station library holds any, they drop straight in.
   The shared response card and the 8 helicopter-specific situation cards are
   paraphrased from the IFTC note; confirm they match local heliport SOP. Flag
   the type-specific `variants` (Li-ion battery fits on H125/H130/H145/AW109/
   S-92, AvGas hazards on the R44 fuel-fire card, offshore float-bag fits on
   AW139/H225/S-92 ditching).
5. **UAV / drone card** — battery-fire handling (thermal runaway, standoff,
   reignition) is training-level; confirm against station SOP and SACAA rules.
6. **Signals & comms** — the figures are the station's own: 35 standard
   marshalling signals and the five ARFF hand signals, credited *AM RISK &
   TRAINING image library · internal training use*. Three things to check:
   a) the written descriptions are our own paraphrase — compare the signal
   **set** against the aerodrome AIP / Flight Guide and station marshalling SOP
   (signal sets differ between operators);
   b) the five ARFF hand signals were extracted from a one-page station sheet
   in document order — confirm each figure is matched to the right caption
   (Everything OK / top-turret straight stream / dispersed pattern / bumper
   turret / stop-malfunction);
   c) the marshalling figures derive from the ICAO Annex 2 set — confirm the
   organisation's position on redistribution before the pack leaves AM RISK.
7. **Spec figures** — challenge the numbers you know: weights, fuel, exit
   counts, gear configurations, ICAO RFFS categories. Derived values and
   disagreements are flagged in each record's `caveats` and `sources`.
8. **Rescue & hazard reference tables** (`arff-ref.js`) — shutdown-control
   positions and hazard locations for each type.
9. **Agent rates** — the ground-fire card carries ICAO Doc 9137 rates
   (8.2/5.5/3.75 L/min·m²). **NFPA 403 is not on the drive** — if the station
   holds a copy, reconcile ICAO vs NFPA 403 figures at sign-off.
10. **Crash-chart reproductions** — only for internal training; five types
   (Fokker 70/100, Saab 340, BAe 146, E195-E2) have no public/station chart
   and are marked **Awaiting source / SME** instead.

## Known open items (flagged in-app)

- Crash charts awaiting source/SME: Fokker 70, Fokker 100, Saab 340, BAe 146,
  E195-E2; CRJ ARFF hazard-location chart (FDOT CRJ data page used instead).
- **NFPA 403** not on the training drive; rates carried from ICAO Doc 9137
  (see review priority 9).
- Helicopter dimensions/weights are approximate — flagged on every type page
  for SME verification.
- `js/data/incident-photos.js` is a commented stub; the scenario detail page
  uses the bundled hazard photographs instead.
- Some photo frames (Michigan engine-loss series, "fire photo 4/6", IL-76,
  China Airlines set, BURNOUT, refuelling) are captive to the station library
  with neutral captions pending confirmation.
- `assets/hero-truck.png` is optional; the hero hides it automatically when it
  is absent (see README).

## Sign-off

- Set `smeChecked: true` (and add reviewer + date) in `js/data/scenarios.js` —
  the README documents this under *The draft rule*.
- Confirm the draft banner text in `js/app.js` (`draftBanner`).
- Record any corrections here, then rebuild the zip (`zip -rq arff-crash-chart.zip
  arff-crash-chart -x '*.DS_Store' 'qa/*'`) — or ask the devs to apply them.

## Distribution

Private station tool · internal training use only. The maker logos are original
stylised marks (not the companies' trademarked logos); crash charts and photos
are bundled for internal training and are not licensed for onward distribution.