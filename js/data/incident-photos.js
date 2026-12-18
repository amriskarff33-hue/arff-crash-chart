/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   INCIDENT PHOTOGRAPHS (per scenario and aircraft type)
   ---------------------------------------------------------------------------
   Bundled photographs showing real incidents/accidents for each situation
   and aircraft type, sourced from public-domain/CC-licensed sources (NTSB,
   AAIB, official agency reports, etc.). Each photo is credited and licensed
   appropriately for internal training use only.
   
   Structure: INCIDENT_PHOTOS[scenarioId][aircraftId] = array of photo objects
   Each photo object has: src, alt, caption, credit, license, licenseUrl, source
   ========================================================================= */

var INCIDENT_PHOTOS = {
  /* Empty by design: no incident photographs are bundled yet.
     When real, cleared photographs are added, put the files under
     assets/incidents/<scenario>/ and list them here keyed by scenario id
     (and aircraft id where the photo is type-specific). */
  'enginefire': {
    /* 'a380': [
        { src: 'assets/incidents/<scenario>/<file>.jpg',
          alt: 'Airbus A380 engine fire incident',
          caption: 'Engine fire on Airbus A380 during ground operations',
          credit: 'Photographer / agency',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
          source: 'https://…'
        }
      ], */
  },
  'gearup': {
    /* Example: gear-up landing photos */
  },
  'overwing': {
    /* Example: overwing evacuation photos */
  },
  'evacuation': {
    /* Example: emergency evacuation photos */
  },
  'hotbrakes': {
    /* Example: hot brakes/wheel fire photos */
  },
  'blowntyres': {
    /* Example: blown tire photos */
  },
  'noselig': {
    /* Example: nose landing gear collapse photos */
  },
  'tailstrike': {
    /* Example: tail strike photos */
  },
  'windshear': {
    /* Example: windshear encounter photos */
  },
  'turbulence': {
    /* Example: turbulence injury photos */
  },
  'decompress': {
    /* Example: decompression incident photos */
  },
  'smokecabin': {
    /* Example: cabin smoke/fire photos */
  },
  'hydrazine': {
    /* Example: hydrazine leak photos (for applicable types) */
  },
  'cargofire': {
    /* Example: cargo fire photos */
  },
  'apushutdown': {
    /* Example: APU shutdown/fire photos */
  },
  'water': {
    /* Example: water landing/ditching photos */
  }
};

/* Note: To add actual incident photos:
   1. Gather CC0/CC-BY/public domain images from official sources (NTSB, AAIB, etc.)
   2. Optimize for web (≈1200px wide, compressed)
   3. Place in assets/incidents/[scenario]/[type]-[nn].jpg
   4. Uncomment and fill in the appropriate array in this file
   5. Each photo must include proper credit, license, and source information
*/