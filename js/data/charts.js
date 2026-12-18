/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   MANUFACTURER CRASH CHART PAGES (per type)
   -------------------------------------------------------------------------
   Bundled pages from the source documents the station holds, shown on the
   Aircraft Familiarization tab under "Crash chart".

   ── Provenance ──────────────────────────────────────────────────────────
   Boeing types:  Boeing D6-7829 Rev 32 (30 Apr 2024) "Airplane Rescue and
                  Fire Fighting Information" — pages 1–2 of each type section.
   Other types:   FDOT "Aviation Response Guidebook" (2011) — the type's
                  Crash Crew Chart pages; FDOT is a state government
                  publication that reproduces the manufacturer charts.
   Airbus types:  the public Airbus ARFF Crash Crew Chart (ARFC) documents.

   These manufacturer diagrams are reproduced here for INTERNAL TRAINING
   use only. The app is a private reference tool; it is not distributed
   commercially. Diagrams are read-only reference material — always confirm
   against the type's own current rescue chart before a fireground decision.
   ========================================================================= */

var ARFF_CHARTS = {

  /* ── BOEING · D6-7829 Rev 32 ───────────────────────────────────────── */
  'b737-800': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 737-600/700/800/900/ER series',
    pages: [
      { src: 'assets/charts/b737-800-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b737-800-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'b737max8': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 737 MAX-7/8/9/10 series',
    pages: [
      { src: 'assets/charts/b737max8-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b737max8-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'b747-400': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 747-400 & 400 Combi series',
    pages: [
      { src: 'assets/charts/b747-400-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b747-400-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'b747-8': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 747-8 Freighter series',
    pages: [
      { src: 'assets/charts/b747-8-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b747-8-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'b767': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 767 series',
    pages: [
      { src: 'assets/charts/b767-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b767-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'b777-200er': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 777-200 & 777-300 series',
    pages: [
      { src: 'assets/charts/b777-200er-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b777-200er-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'b777-300er': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 777-200 & 777-300 series',
    pages: [
      { src: 'assets/charts/b777-300er-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b777-300er-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'b787-9': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 787 series',
    pages: [
      { src: 'assets/charts/b787-9-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b787-9-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'b787-10': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 787 series',
    pages: [
      { src: 'assets/charts/b787-10-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b787-10-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },

  /* ── BOEING · added types (D6-7829 Rev 32) ─────────────────────────── */
  'b737-300': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 737-100/200/300/400/500 series',
    pages: [
      { src: 'assets/charts/b737-300-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b737-300-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'b757-200': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 757-200 & 200 Combi series',
    pages: [
      { src: 'assets/charts/b757-200-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b757-200-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'b777f': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), 777 Freighter series',
    pages: [
      { src: 'assets/charts/b777f-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/b777f-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'dc-9-30': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), DC-9 series',
    pages: [
      { src: 'assets/charts/dc-9-30-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/dc-9-30-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'dc-10-30': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), DC-10 series',
    pages: [
      { src: 'assets/charts/dc-10-30-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/dc-10-30-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },
  'md-11': {
    credit: 'Boeing D6-7829 Rev 32 (30 Apr 2024), MD-11 series',
    pages: [
      { src: 'assets/charts/md-11-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/md-11-2.png', label: 'Rescue access & cut-in areas' }
    ]
  },

  /* ── AIRBUS · public ARFC crash crew charts ────────────────────────── */
  'a319': {
    credit: 'Airbus A319 ARFF Crash Crew Chart (public ARFC document)',
    pages: [
      { src: 'assets/charts/a319-1.jpg', label: 'Hazard locations, doors & cargo controls' },
      { src: 'assets/charts/a319-2.jpg', label: 'Passenger/crew doors & emergency exits' }
    ]
  },
  'a320neo': {
    credit: 'Airbus A320neo ARFF Crash Crew Chart (public ARFC document)',
    pages: [
      { src: 'assets/charts/a320neo-1.jpg', label: 'Hazard locations, doors & cargo controls' },
      { src: 'assets/charts/a320neo-2.jpg', label: 'Passenger/crew doors & emergency exits' }
    ]
  },
  'a321neo': {
    credit: 'Airbus A321neo ARFF Crash Crew Chart (public ARFC document)',
    pages: [
      { src: 'assets/charts/a321neo-1.jpg', label: 'Hazard locations, doors & cargo controls' },
      { src: 'assets/charts/a321neo-2.jpg', label: 'Passenger/crew doors & emergency exits' }
    ]
  },
  'a330': {
    credit: 'Airbus A330 ARFF Crash Crew Chart (public ARFC document)',
    pages: [
      { src: 'assets/charts/a330-1.jpg', label: 'Hazard locations, doors & cargo controls' },
      { src: 'assets/charts/a330-2.jpg', label: 'Passenger/crew doors & emergency exits' }
    ]
  },
  'a350': {
    credit: 'Airbus A350 ARFF Crash Crew Chart (public ARFC document)',
    pages: [
      { src: 'assets/charts/a350-1.jpg', label: 'Hazard locations, doors & cargo controls' },
      { src: 'assets/charts/a350-2.jpg', label: 'Passenger/crew doors & emergency exits' }
    ]
  },
  'a380': {
    credit: 'Airbus A380 ARFF Crash Crew Chart (public ARFC document)',
    pages: [
      { src: 'assets/charts/a380-1.jpg', label: 'Hazard locations, doors & cargo controls' },
      { src: 'assets/charts/a380-2.jpg', label: 'Passenger/crew doors & emergency exits' }
    ]
  },

  'a220-300': {
    credit: 'Airbus Canada, Crash Fire Rescue Card A220-300 (ISS05, Feb 2022) — public',
    pages: [
      { src: 'assets/charts/a220-300-1.png', label: 'Emergency rescue access & service doors' },
      { src: 'assets/charts/a220-300-2.png', label: 'Flammable materials & fire shut-off' }
    ]
  },

  /* ── FDOT AVIATION RESPONSE GUIDEBOOK (2011) ───────────────────────── */
  'a300-600': {
    credit: 'FDOT Aviation Response Guidebook (2011), Airbus A-300-600 section',
    pages: [
      { src: 'assets/charts/a300-600-1.png', label: 'Flammable materials & hazardous components' },
      { src: 'assets/charts/a300-600-2.png', label: 'Doors & emergency exit controls' }
    ]
  },
  'a340-600': {
    credit: 'FDOT Aviation Response Guidebook (2011), Airbus A-340 section',
    pages: [
      { src: 'assets/charts/a340-600-1.png', label: 'Flammable materials & hazardous components' },
      { src: 'assets/charts/a340-600-2.png', label: 'Composite material locations' }
    ]
  },
  'md-83': {
    credit: 'FDOT Aviation Response Guidebook (2011), McDonnell Douglas MD-80/MD-90 section',
    pages: [
      { src: 'assets/charts/md-83-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/md-83-2.png', label: 'Emergency rescue access' }
    ]
  },
  'md-90': {
    credit: 'FDOT Aviation Response Guidebook (2011), McDonnell Douglas MD-80/MD-90 section',
    pages: [
      { src: 'assets/charts/md-90-1.png', label: 'Flammable material locations' },
      { src: 'assets/charts/md-90-2.png', label: 'Emergency rescue access' }
    ]
  },
  'dash8-q400': {
    credit: 'FDOT Aviation Response Guidebook (2011), De Havilland DHC-8 Dash 8 section',
    note: 'Chart shows the Dash 8-300; the Q400 has a longer fuselage but the same wing/door arrangement. Confirm against the Q400 APM.',
    pages: [
      { src: 'assets/charts/dash8-q400-1.png', label: 'Critical response data' },
      { src: 'assets/charts/dash8-q400-2.png', label: 'Emergency exit locations' }
    ]
  },
  'atr42-600': {
    credit: 'FDOT Aviation Response Guidebook (2011), EADS ATR 42 section',
    pages: [
      { src: 'assets/charts/atr42-600-1.png', label: 'Critical response data' },
      { src: 'assets/charts/atr42-600-2.png', label: 'Crash crew chart' }
    ]
  },
  'atr72': {
    credit: 'FDOT Aviation Response Guidebook (2011), EADS ATR 72-500/72-600 section',
    pages: [
      { src: 'assets/charts/atr72-1.png', label: 'Critical response data' },
      { src: 'assets/charts/atr72-2.png', label: 'Crash crew chart' }
    ]
  },
  'e175': {
    credit: 'FDOT Aviation Response Guidebook (2011), Embraer ERJ 170-190 section',
    pages: [
      { src: 'assets/charts/e175-1.png', label: 'Flammable materials locations' },
      { src: 'assets/charts/e175-2.png', label: 'Emergency exits' },
      { src: 'assets/charts/e175-3.png', label: 'Engine / tire fire response' }
    ]
  },
  'e190e2': {
    credit: 'FDOT Aviation Response Guidebook (2011), Embraer ERJ 170-190 section',
    note: 'Chart shows the ERJ 170/190. The E2 has GTF engines and a different tail exit — treat as a close reference and confirm against the E2 APM.',
    pages: [
      { src: 'assets/charts/e190e2-1.png', label: 'Flammable materials locations' },
      { src: 'assets/charts/e190e2-2.png', label: 'Emergency exits' },
      { src: 'assets/charts/e190e2-3.png', label: 'Engine / tire fire response' }
    ]
  },
  'crj-700': {
    credit: 'FDOT Aviation Response Guidebook (2011), Bombardier CRJ Family page',
    note: 'The guide carries a data page for the CRJ family only; no full ARFF hazard-location diagram was published for it. Awaiting manufacturer chart / SME.',
    pages: [
      { src: 'assets/charts/crj-700-1.png', label: 'CRJ family — critical response data' }
    ]
  },
  'crj-200': {
    credit: 'FDOT Aviation Response Guidebook (2011), Bombardier CRJ Family page',
    note: 'The guide carries a data page for the CRJ family only; no full ARFF hazard-location diagram was published for it. Awaiting manufacturer chart / SME.',
    pages: [
      { src: 'assets/charts/crj-200-1.png', label: 'CRJ family — critical response data' }
    ]
  },
  'crj900': {
    credit: 'FDOT Aviation Response Guidebook (2011), Bombardier CRJ Family page',
    note: 'The guide carries a data page for the CRJ family only; no full ARFF hazard-location diagram was published for it. Awaiting manufacturer chart / SME.',
    pages: [
      { src: 'assets/charts/crj900-1.png', label: 'CRJ family — critical response data' }
    ]
  },
  'crj1000': {
    credit: 'FDOT Aviation Response Guidebook (2011), Bombardier CRJ Family page',
    note: 'The guide carries a data page for the CRJ family only; no full ARFF hazard-location diagram was published for it. Awaiting manufacturer chart / SME.',
    pages: [
      { src: 'assets/charts/crj1000-1.png', label: 'CRJ family — critical response data' }
    ]
  }
};
