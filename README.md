# AM RISK AND TRAINING — ARFF Crash Chart

> Developed by the **IAM-ASi** team · AM RISK AND TRAINING · *Semper Paratus*

An offline aircraft rescue and fire fighting (ARFF) crash chart for training and
pre-planning. It covers **40 aircraft types across 9 manufacturers** — the wide
bodies, narrowbodies, regional jets and turboprops a busy international fire
station actually sees — and **16 emergency situations** per type, with
**type-specific wording** where the aircraft genuinely changes the job. A
**helicopters** module (10 types with rotor keep-out diagrams, **8
helicopter-specific emergency situations** of their own, a credited type
photograph each, and the OEM **ground rescue booklet** pages where published —
H125, H130, H145, EC225 from Airbus and the Bell 206 pages from FDOT), a
**UAV / drone** reference card, and a
**signals & communications** page (the standard marshalling signal set with the
station's own figures, the ARFF hand signals, ATC light-gun signals, fireground
radio to attack crews) round the chart out.

Each type's **Aircraft Familiarization** tab also carries the manufacturer's
own **crash chart pages** (where a public or station-held copy could be
located), plus an original wheel/brake approach-path figure and a hazard-zone
schematic.

It is a scenario-training and pre-planning aid. It is **not** an approved SOP,
and every card says so. See *The draft rule* below.

---

## Run it

**Live copy:** <https://amriskarff33-hue.github.io/arff-crash-chart/> — handy for a
quick look or a link to send someone. The offline folder is still the primary
distribution: it needs no network at all.

No build step, no server, no framework, no network.

1. Copy the `arff-crash-chart` folder anywhere on the device.
2. Open `index.html` in a browser (`file://` works — the scripts are classic,
   not ES modules, so nothing is blocked by the browser's local-file rules).

For a shared station laptop or a tablet, add it to the home screen: it ships a
`manifest.webmanifest`, so Chrome/Edge/Safari will install it as a standalone
app. There is **no service worker** — the point is that it is a flat folder you
can copy, email or drop on a USB stick and open with no plumbing.

---

## Routes

The app is a single `index.html` with a hash router.

| Route | What it shows |
| --- | --- |
| `#/` | Home: search, recently viewed, saved, tile links to every module |
| `#/types` | Full fleet list: all 40 types, grouped under their 9 manufacturers |
| `#/m/<maker>` | Every type from one manufacturer |
| `#/a/<id>` | One aircraft — **Emergency Situations** tab |
| `#/a/<id>/f` | One aircraft — **Aircraft Familiarization** tab |
| `#/a/<id>/s/<scenario>` | One scenario, with any type variant applied |
| `#/cargo` | Cargo & freighters: freighter types, what changes on the fireground, operator fleets |
| `#/saved` | Bookmarked types |
| `#/about` | Provenance, sources, the draft rule, local-data controls |
| `#/helis` | Helicopters: 10 types, rotor keep-out, 8 helicopter-specific situations, shared response card |
| `#/h/<id>` | One helicopter type (e.g. `h125`, `aw139`, `h225`) — type photo, situations, schematic, specs, hazards, ground rescue booklet pages |
| `#/h/<id>/s/<scenario>` | One helicopter scenario (e.g. `rotorstrike`, `fuelfire`, `ditching`), any type variant applied |
| `#/uav` | UAV / drones: classes, battery behaviour, keep-out and actions |
| `#/signals` | Signals & comms: 35 standard marshalling signals with figures, the 5 ARFF hand signals, ATC light gun, radio to attack crews |

`<id>` is the aircraft id (e.g. `b737-800`, `a380`, `atr72`). `<scenario>` is
the scenario id (e.g. `enginefire`, `overwing`, `evacuation`). On the
helicopter routes `<id>` is the helicopter id and the helicopter scenarios are
`rotorstrike`, `running`, `tailrotor`, `hardlanding`, `engfire`, `fuelfire`,
`battery`, `ditching`.

---

## Layout

```
arff-crash-chart/
├─ index.html               app shell + ordered classic <script> tags
├─ manifest.webmanifest     PWA manifest (no service worker)
├─ SME-REVIEW.md            checklist handed to the reviewing ARFF SME
├─ verify-render.cjs        dev check: renders key routes in a Node VM and asserts content
├─ verify-offline.cjs       dev check: static offline audit (no network refs, all assets present)
├─ assets/
│  ├─ logo.png              full badge (transparent) — hero, modal
│  ├─ logo-mark.svg         compact badge for the app bar
│  ├─ icon-*.png            home-screen / manifest icons (navy plate)
│  ├─ favicon-*.png         browser tab icons
│  ├─ photos/               bundled hazard photographs + photos/signals/ hand-signal figures
│  ├─ aircraft-photos/      bundled CC/PD photograph per fleet type (+ cargo variants)
│  ├─ helicopter-photos/    bundled CC BY / CC BY-SA type photograph per helicopter
│  ├─ charts/               bundled manufacturer crash-chart pages (per type)
│  ├─ charts/helis/         helicopter ground-rescue booklet pages (Airbus GRB, FDOT Bell)
│  └─ logos/manufacturers.svg   reference sprite (symbols are inlined in index.html)
├─ css/app.css              navy/gold theme, one stylesheet
├─ js/
│  ├─ store.js              localStorage: recent, saved, export/import, draft flag
│  ├─ app.js                hash router, renderers, event wiring
│  ├─ data/
│  │  ├─ aircraft.js        the original 20 type records + lookup helpers
│  │  ├─ scenarios.js       the 16 scenarios + per-type variants
│  │  ├─ arff-ref.js        per-type rescue & hazard reference (locations)
│  │  ├─ fleet-extra-a…d.js the added 20 types + their ARFF_REF entries
│  │  ├─ charts.js          crash-chart pages per type: src, label, credit, note
│  │  ├─ photos-aircraft.js one photo per type ("The aircraft") + cargo variant: credit, licence
│  │  ├─ aircraft-detail-photos.js  type-specific system photos per scenario, family-mapped
│  │  ├─ helicopters.js    10 helicopters: rotor, gear, fuel, exits, battery, notes + shared response card
│  │  ├─ heli-scenarios.js 8 helicopter-specific emergency situations + per-type variants
│  │  ├─ photos-helicopters.js  one credited type photo per helicopter (Wikimedia Commons, CC BY / CC BY-SA)
│  │  ├─ charts-helicopters.js  ground rescue booklet / ER chart pages per type (Airbus GRB, FDOT)
│  │  ├─ uav.js            UAV reference: classes, hazards, battery actions
│  │  ├─ signals.js        35 marshalling signals + ARFF hand signals (figures), ATC light-gun, fireground radio
│  │  └─ photos.js          hazard photos: src, caption, credit, licence
│  └─ art/
│     ├─ aircraft.js        parametric plan & side SVG, door/exit hotspots
│     ├─ hazard.js          original wheel/brake approach + hazard-zone figures
│     └─ heli.js            helicopter plan-view keep-out schematic (rotor disc, tail rotor)
├─ README.md
```

Two house rules matter when editing:

- **`var` at the top level of a data file.** `ARFF_AIRCRAFT`,
  `ARFF_SCENARIOS` and `ARFF_REF` are declared with `var` so they become
  `window` properties that `app.js` reads through its `global` namespace. New
  top-level data should do the same.
- **Variant keys are quoted, hyphenated strings.** e.g.
  `"b777-200er": { … }`. An unquoted hyphenated key is a syntax error.

---

## The data model

### Aircraft (`js/data/aircraft.js`)

One record per type. The fields that drive the UI:

- `id`, `name`, `icao`, `maker`, `family`, `artKey`
- `dims` — `lengthM`, `spanM`, `heightM`, `widthM`, `wheelbaseM`, `trackM`
  (`widthM` is **fuselage** width, not wingspan)
- `specs` — `paxMax`, `paxTypical`, `cockpitCrew`, `cabinCrew`, `aisles`
- `engines` — `count`, `type`, `models`
- `fuel` — `litres`, `usgal`
- `gear` — `config`, `mainLegs`, `mainWheelsPerLeg`, `noseWheels`
- `exits` — `total`, `overwing`, `notes` (`total` includes overwing)
- `arff` — `icaoCat`, `faaIndex`, `icaoWhy`
- `systems` — `apu`, `batteries`, `engineShutoff`, `fuelShutoff`
- `sources[]`, `caveats[]`, `smeChecked: false`

### Scenarios (`js/data/scenarios.js`)

Each scenario has `id`, `title`, `short`, `severity`, `icon`, `summary`,
`hazards[]`, `signs[]`, `actions[]`, `cautions[]`, and an optional `variants`
map keyed by aircraft id. A variant's array field **replaces** the base array
outright — it is not merged.

A scenario with `requiresOverwing: true` is shown as **N/A** on a type whose
`exits.overwing` is `0` (both in the list and on the detail page) rather than
being rendered with procedures that cannot apply.

### Photographs (`js/data/photos.js`)

`ARFF_PHOTOS` is keyed by scenario id and supplies the figure shown on each
scenario page and the strip on the Familiarization tab. Keys:

- `src` — bundled file under `assets/photos/`
- `alt`, `caption` — one teaching sentence, shown under the image
- `credit`, `license`, `licenseUrl`, `source` — shown in the lightbox

`ARFF_PHOTO_STRIP` is the ordered list of keys used for the Familiarization
strip. Tapping any photograph opens a lightbox with its caption and credit.

`AIRCRAFT_DETAIL_PHOTOS` (`js/data/aircraft-detail-photos.js`) overlays a
type-specific photograph on the generic one for 14 of the 16 scenarios (hot
brakes, blown tyres, main gear, nose gear, wheel well, engine fire, cargo,
overrun, fuel spill, structural, smoke, ground fire, evacuation, overwing),
family-mapped so types that share a design share a picture. `getDetailPhoto()`
falls back to `ARFF_PHOTOS` for any scenario/type without one. The hazard
photographs from the station image library are bundled under
`assets/photos/detail/` and credited "AM RISK & TRAINING image library ·
Internal training use".

### Rescue & hazard reference (`js/data/arff-ref.js`)

`ARFF_REF` is keyed by aircraft id and holds the **location** detail a crash crew
needs before it is close enough to read the airframe — deliberately separate from
the Specification block, which describes the aircraft rather than where its
hazards and controls physically are. Every field is optional:

- `flammable` — fuel, hydraulic, oxygen, oil and other hazardous-material locations
- `batteries` — battery type/location, plus any special guidance (e.g. the 787 lithium-ion pack)
- `composite` — composite-structure locations, where the source publishes them
- `controls` — flight-deck (or external) shutdown controls
- `access` — doors, exits and break-in / cut-in guidance
- `fireground[]` — hot-brake / wheel-fire tactics for the type family
- `pending` — rendered as an **Awaiting source / SME** card when a fact could not be sourced
- `source` — citation shown under the block

A type with no `ARFF_REF` entry, or an entry carrying only `pending`, renders the
section without the missing rows, so the reference fills in progressively.
`ARFF_FIREGROUND_BOEING`, `ARFF_FIREGROUND_AIRBUS` and
`ARFF_FIREGROUND_GENERIC` are the shared fireground arrays.

---

## Data provenance

Dimensions, fuel and exit data are taken from **manufacturer airport planning
documents, type certificate data sheets and manufacturer fact sheets**. The
archived source material used to build the chart lives in
`../.research/acaps/`.

Where a figure was derived rather than published, or where two official sources
disagree, the record says so: derived values and conflicts are recorded in
`caveats`, and every record names its `sources`.

**ARFF categories** were verified against:

- **ICAO Annex 14 Vol I, Table 9-1** — aerodrome category by aeroplane overall
  length and maximum fuselage width, with the 9.2.6 rule that a fuselage wider
  than the column-3 limit bumps the aeroplane one category higher (this is what
  puts the A380 at Category 10: 72.72 m selects Cat 9, but its 7.14 m fuselage
  exceeds Cat 9's 7 m limit).
- **FAA Part 139.315** index categories by length.
- **Airbus "ICAO & FAA Airfield Rescue and Fire Fighting Categories for Airbus
  Aircraft"** (Airport Operations, ME1916343, Issue 2.0) for the Airbus types.

All 40 types were checked and agree with these sources.

**Bundled crash-chart pages** (`js/data/charts.js` + `assets/charts/`): the
Aircraft Familiarization tab shows the manufacturer's own crash-crew chart
pages for 35 of the 40 types, each tappable for a full-size lightbox with its
source citation:

- **Boeing / MD / DC types** (15) — *Airplane Rescue and Fire Fighting
  Information*, **D6-7829 Rev 32 (30 Apr 2024)**, one type section each:
  flammable-material-locations page plus rescue-access / cut-in page.
- **Airbus A319, A320neo, A321neo, A330, A350, A380** — the public **ARFC**
  crash-crew chart documents (two pages each).
- **Airbus A220-300** — the public **Crash Fire Rescue Card, A220-300,
  ISS05 (Feb 2022)**.
- **A300-600, A340-600, MD-83, MD-90, Dash 8, ATR 42, ATR 72, E175, E190-E2,
  CRJ family** — the type's crash-crew-chart pages from the **FDOT Aviation
  Response Guidebook (2011)**, a state-government publication that reproduces
  the manufacturer charts.

These pages are reproduced for **internal training use only** and are
not licensed for onward distribution. The app is a private station tool.
Five types have no public or station-held chart yet (Fokker 70, Fokker 100,
Saab 340, BAe 146, E195-E2) and are marked *Awaiting source / SME* instead of
substituting a chart for another airframe.

**The rescue & hazard reference** (`js/data/arff-ref.js` plus the append-only
`fleet-extra-a…d.js` files) is a separate,
per-type layer paraphrasing where each type's hazards and shutdown controls are:

- **Boeing types** — *Airplane Rescue and Fire Fighting Information*,
  **D6-7829 Rev 32 (30 Apr 2024)**. Used as a research source only: facts are
  paraphrased in our own words, and Boeing's figures and captions are not
  reproduced.
- **Airbus types** — the public **Airbus Aircraft Rescue and Fire Fighting
  Charts (ARFC)** for the A319, A320/A320neo, A321neo/XLR, A330, A350-900 and
  A380.
- **ATR 72** and **E190-E2** — the ATR *Crash Crew Chart* and Embraer ERJ
  170-190 charts as reproduced in the **FDOT Aviation Emergency Response
  Aircraft Guidebook (2011)**; the E190-E2 entry states that the ERJ 170-190
  family layout is the basis.
- **CRJ-900 / CRJ-1000** — exit and door detail from the **Bombardier CRJ
  Airport Planning Manuals** (CSP C-020 Rev 11 and CSP D-020 Rev 8, 2015). The
  ARFF hazard-location chart is not publicly published, so those rows carry an
  **Awaiting source / SME** note.
- **Fokker 100** — no public ARFF chart could be located; the entry carries an
  **Awaiting source / SME** note and keeps the general systems data.

**Scenario-card doctrine** (`js/data/scenarios.js`) is cross-checked against
the station's training library and paraphrased in our own words (the cards
still defer to a qualified SME — see *The draft rule*):

- **IFSTA, *Aircraft Rescue and Fire Fighting*, 6th ed.** — Chapter 4 (Safety
  and Aircraft Hazards), Chapter 7 (Extinguishing Agents), Chapter 9 (Fire
  Suppression, Ventilation and Overhaul). Used for agent-handling doctrine:
  foam-blanket integrity, water-runoff positioning, wheel-area hydraulic-fluid
  vapour, engine-inlet attack limits, overhaul and void fires.
- **ICAO Doc 9137, Airport Services Manual Part 1 — Rescue and Fire Fighting**
  — application-rate and positioning doctrine on the scenario cards: foam
  application rates of **8.2 L/min·m²** (performance level A), **5.5** (B) and
  **3.75** (C), sized for control within one minute with ≥ 50% of the discharge
  rate maintained while lines work (§2.3.5, 2.5.1, 2.7.1); first-in apparatus
  positioning — uphill/upwind, protect egress routes, turrets covering the
  fuselage, stay repositionable (§12.3.26).
- **IFTC, "FFR — Incidents involving Helicopters" (2005)** — doctrine for the
  helicopters module: the shared response card and the 8 helicopter-specific
  emergency situations (rotor strike, running incidents, tail-rotor failure,
  hard landing, engine fire, under-cabin fuel fire, battery fire, ditching).
  Covers rotor approach rules, downhill-side approach, ADELT and float-bag
  hazards, monitor-then-handline attack, magnesium caution — paraphrased, not
  quoted.
- **ICAO Rescue and Fire Fighting — rotorcraft crash-chart data**
  (icao.int/aerodromes/Rescue-Fire) — MTOW, fuel capacity, rotor diameter,
  fuselage length, maximum passengers and ARFF index for the rotorcraft in the
  chart (AS350/H125, EC130/H130, EC145/H145, EC225/H225, AW139, AW101, Bell
  206L4, Bell 407, Bell 412, EC135, EC155, EC175, S-92). These figures are
  carried on the helicopter spec tables, tagged `ICAO`. Where ICAO and the
  Airbus booklet agree, both are cited (`ICAO / Airbus GRB`). Note the S-92
  length entry in the ICAO table appears duplicated with the rotor diameter —
  flagged for SME reconciliation rather than silently applied.
- **Airbus Helicopters Ground Rescue Booklets** — the helicopter equivalent of
  the manufacturer crash chart, bundled as page images under
  `assets/charts/helis/` for H125 (17 pp), H130/EC130T2 (22 pp),
  H145/H145M (23 pp) and EC225 (19 pp). Sections cover electrical shutdown,
  general information, powerplant and fuel, oil and hydraulic capacities,
  composite usage, outside-the-aircraft safety, firefighting recommendations
  (engine and main gear box fire — "wait for engine and rotor to stop"),
  emergency floatation, emergency access and door removal, cockpit layout, seat
  removal and a quick reference card. Airbus publishes these free of charge
  and states they may be widely disseminated to firefighters and rescue teams;
  they are reproduced here for **internal training use**.
- **FDOT Aviation Response Guidebook** — helicopter pages for the Bell 206B3
  and 206L4 (critical response information, capacity, photographs).
- **Helicopter type photographs** — `assets/helicopter-photos/`, one per type,
  every one CC BY / CC BY-SA from Wikimedia Commons, credited under the figure
  with the licence and a link to the Commons file page.
- **Marshalling signal figures** — `assets/photos/signals/` holds the
  standard marshalling signal set (35 signals) and the five ARFF hand signals,
  taken from the station's own marshalling and ARFF hand-signal training
  material on the training drive ("ICAO Hand Signals — Marshalling"
  presentation and the "ARFF Hand Signals — Ready for Operations" sheet).
  Credited **AM RISK & TRAINING image library · internal training use**.
  The signal figures originate in the ICAO Annex 2 standard set: the SME should
  confirm the redistribution position before the pack leaves the organisation.
  The written descriptions are our own paraphrase — not ICAO wording.
- **NFPA 403** is not on the training drive; application rates are carried from
  ICAO Doc 9137 instead. If a copy is available, the SME should reconcile the
  ICAO vs NFPA 403 figures before sign-off.
- **UPS Flight 1307** (DC-8-71F, Philadelphia, 7 Feb 2006) — NTSB Survival
  Factors / Airport Emergency Response Group Chairman's Factual Report
  (SA-228, Exhibit 16A) and NTSB Safety Recommendation A-07-110; the lesson is
  folded into the cargo card. Facts are paraphrased, not reproduced.

Each entry prints its own citation. None of it is signed off: it is part of the
same draft, and the **Awaiting source / SME** note marks the gaps rather than
filling them with a guess.

**Photographs** are public-domain works of U.S. government agencies, with one
CC BY 2.0 image, all sourced from Wikimedia Commons and bundled locally. Several
are training mock-ups or maintenance scenes rather than a live casualty — the
closest honest illustration of the hazard, labelled as such in the caption. The
one non-public-domain image is credited in its lightbox. To check provenance per
image, open it in the app; the credit line links to the Commons file page.

**Original diagrams** (`js/art/hazard.js`): where no public diagram could be
bundled, the app draws its own — a wheel/brake overheat approach-path figure
(45° forward/aft approach zones, tire/rim hazard cones, the "lift the guard,
then push" callout) and a per-type hazard-zone schematic with numbered pins
tied to the reference table. These are original figures in the app's own style;
they paraphrase published facts and cite the source, and they are not
reproductions of any manufacturer's drawings.

**Manufacturer marks**: the maker logos (home rows, maker pages) are original
stylised marks in the app palette, *not* the companies' trademarked logos. The
small bar mark is `assets/logo-mark.svg`.

**Brand badge**: `assets/badge-arff.svg` is an original vector recreation of the
AM RISK AND TRAINING ARFF badge (green cross, gold keylines, "SEMPER PARATUS /
AM RISK AND TRAINING" ring, blue globe, jet, fire pole, widebody) used in the
home hero and the app bar. To use the official badge artwork instead, drop the
file over `assets/logo-mark.svg` (app bar) and `assets/badge-arff.svg` (hero),
or replace the hero `<img class="hero__badge">` src. The home hero also looks
for `assets/hero-truck.png` — drop the crash-truck hero render there and it
appears automatically behind the badge and title (no code change needed; the
image hides itself if the file is absent).

---

## The draft rule

No card in the chart has been signed off by a subject matter expert. The
**DRAFT — not an approved SOP** banner is deliberate and should not be removed
by an operator. A card may only lose the banner after a qualified ARFF
instructor has reviewed it and set its `smeChecked` flag to `true`.

The first run shows a one-time training-reference notice; the acknowledgement is
stored locally so it does not nag.

---

## Adding content

**A type:** append a record to `ARFF_AIRCRAFT` in `js/data/aircraft.js`. The
plan/side art, doors, spec table and scenario list are all generated from the
record, so there is nothing else to draw. Give it `sources`, and set
`smeChecked: false`.

**A scenario:** append to `ARFF_SCENARIOS` in `js/data/scenarios.js` with the
four content arrays. Add a `variants` entry for any type whose procedure
differs; keep the base wording type-agnostic.

**A hazard reference:** add a keyed entry to `ARFF_REF` in
`js/data/arff-ref.js` (key = aircraft id). Supply only the fields you can
actually source, cite them in `source`, and put anything you cannot source in
`pending` rather than guessing.

**A variant:** add a quoted, hyphenated key to the scenario's `variants` map and
supply only the fields that change. Remember the field **replaces** the base
value.

**A photograph:** drop a web-sized JPEG into `assets/photos/` and add a keyed
entry to `ARFF_PHOTOS` in `js/data/photos.js` (use the scenario id as the key),
with `credit`, `license` and `source`. Add the key to `ARFF_PHOTO_STRIP` if it
should appear on the Familiarization tab. Keep the images genuinely free to use
and record where each one came from.

**A crash chart:** render the type's chart pages to PNG/JPG (≈1600 px wide),
drop them in `assets/charts/` and add a keyed entry to `ARFF_CHARTS` in
`js/data/charts.js` with `credit`, a short per-page `label`, and an optional
`note` (rendered as a caution card, e.g. "chart shows the 170/190, not the E2").
It appears automatically in that type's Familiarization tab.

**An aircraft photo:** drop a CC BY / CC0 / public-domain photo (≈1400 px wide)
into `assets/aircraft-photos/` and add a keyed entry to
`ARFF_AIRCRAFT_PHOTOS` in `js/data/photos-aircraft.js` (`credit`, `license`,
`source` = the Wikimedia Commons file page, plus an optional `cargo` sub-entry
for a freighter photo). It appears at the top of the Familiarization tab as
"The aircraft". For better variety, aim for different angles (side, three‑quarter, tail) and different airlines/liveries where possible.

**The cargo section** (`#/cargo`) is rendered from `CARGO_TYPES` in `app.js` —
edit that list to add/remove freighters; the photos and categories come from
the data files automatically.

---

## Repository & checks

Source lives at **https://github.com/amriskarff33-hue/arff-crash-chart**
and the live copy is **https://amriskarff33-hue.github.io/arff-crash-chart/**.
The repo is the app folder itself: `index.html` is at the root, so cloning it
gives a folder you can open straight away.

> **Redistribution note.** The repo and Pages copy are public so the team can
> reach them, but the bundled ICAO signal figures and Airbus / FDOT ground-rescue
> pages are included for internal training use. Their public-redistribution
> position is still being confirmed — see `SME-REVIEW.md` before promoting the
> link outside AM RISK AND TRAINING.

Dev-only `qa/` scratch output, zips and OS metadata are git-ignored. Two
dependency-free Node scripts guard the "it just works offline" promise:

```
node verify-render.cjs     # loads the real scripts in a Node VM and asserts the
                           # rendered HTML for home, types, helis, UAV, signals
                           # and the helicopter scenario routes
node verify-offline.cjs    # static audit: every asset/script/style exists on disk,
                           # no external resources, no network APIs, scripts parse
```

Before opening a PR or rebuilding the distribution zip, run both:

```
node verify-render.cjs && node verify-offline.cjs
```

To rebuild the distribution zip, run this from the folder that **contains**
`arff-crash-chart/`:

```
zip -rq arff-crash-chart.zip arff-crash-chart \
  -x '*.DS_Store' '*/qa/*' '*/.git/*' '*/verify-*.cjs' '*.zip'
```

The zip then has a single `arff-crash-chart/` folder at its root — unzip and
open `index.html`. Bump the `?v=N` query on any CSS/JS file you change in
`index.html` so shared station browsers pick it up. When adding a new data
file, add its `<script>` tag to `index.html` **and** to the script list in
`verify-render.cjs`.

---

## Privacy

Everything runs on the device. Nothing is sent anywhere. Recently viewed and
saved types live in local browser storage only and can be exported, imported or
cleared from `#/about`.

---

*AM RISK AND TRAINING · Semper Paratus*
