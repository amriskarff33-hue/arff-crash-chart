/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   APPLICATION
   -------------------------------------------------------------------------
   A hash-routed, offline reference tool. No framework, no build step, no
   network. Classic scripts and a single globals namespace so the whole thing
   opens from file:// on a station laptop or a phone.

   Routes
     #/                     home: makers, recent, saved
     #/types                all aircraft types
     #/situations           emergency situations
     #/situations/<id>      choose an aircraft for one situation
     #/charts               aircraft with crash-chart pages
     #/charts/<id>          one aircraft's crash-chart pages
     #/m/<maker>            types for one manufacturer
     #/a/<id>               aircraft, Emergency Situations tab
     #/a/<id>/f             aircraft, Aircraft Familiarization tab
     #/a/<id>/s/<scenario>  one scenario, with any type variant applied
     #/saved                bookmarked types
     #/about                provenance, sources, the draft rule
   ========================================================================= */

(function (global) {
  'use strict';

  var view = document.getElementById('view');
  var appbar = document.getElementById('appbar');
  var appbarTitle = document.getElementById('appbarTitle');
  var backBtn = document.getElementById('navBack');
  var starBtn = document.getElementById('navStar');
  var tabbar = document.getElementById('tabbar');

  var AIRCRAFT = global.ARFF_AIRCRAFT;
  var SCENARIOS = global.ARFF_SCENARIOS;
  var STORE = global.ARFF_STORE;
  var ART = global.ARFF_ART;
  var HAZ = global.ARFF_HAZARD || {};
  var PHOTOS = global.ARFF_PHOTOS || {};
  var PHOTO_STRIP = global.ARFF_PHOTO_STRIP || [];
  var CHARTS = global.ARFF_CHARTS || {};
  var AIPHOTOS = global.ARFF_AIRCRAFT_PHOTOS || {};
  var HELICHARTS = global.ARFF_HELI_CHARTS || {};
  var HELIPHOTOS = global.ARFF_HELI_PHOTOS || {};

  /* ── small helpers ─────────────────────────────────────────────────── */

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function list(items) {
    return '<ul class="ticks">' + items.map(function (x) {
      return '<li>' + esc(x) + '</li>';
    }).join('') + '</ul>';
  }

  function numbered(items) {
    return '<ol class="steps">' + items.map(function (x) {
      return '<li>' + esc(x) + '</li>';
    }).join('') + '</ol>';
  }

  var SEV = {
    critical: { label: 'Critical', cls: 'sev--critical' },
    high: { label: 'High', cls: 'sev--high' },
    medium: { label: 'Medium', cls: 'sev--medium' }
  };

  /* The single reference field most useful on each scenario card, when the
     type has a rescue & hazard entry. The full table is on the Familiarization
     tab; this puts the relevant line where the crew already is. */
  var REF_FOR_SCENARIO = {
    hotbrakes: ['fireground', 'Hot brakes & wheel fire'],
    blowntyres: ['fireground', 'Landing-gear fire'],
    maingear: ['fireground', 'Landing-gear fire'],
    nosegear: ['controls', 'Flight-deck shutdown controls'],
    wheelwell: ['flammable', 'Flammable & hazardous materials'],
    hydraulics: ['flammable', 'Flammable & hazardous materials'],
    fuelspill: ['flammable', 'Flammable & hazardous materials'],
    groundfire: ['flammable', 'Flammable & hazardous materials'],
    enginefire: ['controls', 'Flight-deck shutdown controls'],
    battery: ['batteries', 'Batteries'],
    cargo: ['access', 'Rescue access'],
    smoke: ['access', 'Rescue access'],
    evacuation: ['access', 'Rescue access'],
    overwing: ['access', 'Rescue access'],
    structural: ['composite', 'Composite structure'],
    overrun: ['fireground', 'Hot brakes & wheel fire']
  };

  /* Manufacturer → logo symbol ID map (matches assets/logos/manufacturers.svg) */
  var MAKER_LOGO = {
    'Airbus': 'logo-airbus',
    'Boeing': 'logo-boeing',
    'Bombardier': 'logo-bombardier',
    'Embraer': 'logo-embraer',
    'ATR': 'logo-atr',
    'Fokker': 'logo-fokker',
    'McDonnell Douglas': 'logo-mcdonnelldouglas',
    'British Aerospace': 'logo-britishaerospace',
    'Saab': 'logo-saab'
  };

  function makerLogo(maker) {
    /* Symbols are inlined in index.html, so a same-document `#id` reference is
       used. An external-file `#id` would be blocked by Chrome under file://. */
    var id = MAKER_LOGO[maker];
    return id ? '<svg class="maker-logo" aria-hidden="true" viewBox="0 0 30 30">' +
      '<use href="#' + id + '"/></svg>' : '';
  }

  /* Minimal line icons, one per scenario family. */
  var ICONS = {
    brake: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 0v18M3 12h18',
    engine: 'M12 12a4 4 0 1 0 0 .01M12 4v3M12 17v3M4 12h3M17 12h3',
    wheelwell: 'M4 7h16v10H4zM4 12h16M9 7v10M15 7v10',
    tyre: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    nosegear: 'M12 3v10M12 13l-3 4M12 13l3 4M7 20h10',
    maingear: 'M6 4v9M18 4v9M6 13l-2 4M18 13l2 4M2 20h20',
    smoke: 'M4 14c3-3 6 3 9 0s6 3 9 0M4 9c3-3 6 3 9 0s6 3 9 0',
    cargo: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
    fuel: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
    hydraulic: 'M4 6h10l4 4-4 4H4M18 4l3 3-3 3',
    battery: 'M4 8h13v8H4zM17 11h2v2h-2zM7 10v4M10 10v4',
    evac: 'M13 4a2 2 0 1 0 0 .01M13 7l-3 4 3 2v6M10 11l-4 2M13 13l3 3',
    overwing: 'M3 14l9-6 9 6M6 17l6-4 6 4',
    overrun: 'M3 18h13M3 18l4-3M3 18l4 3M18 6l4 5M22 11l-4 4',
    structural: 'M5 3l6 8-3 2 6 8M11 11l4-2',
    groundfire: 'M12 3s5 5 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-8z',
    rotor: 'M12 8v8M12 8l-6-2M12 8l6-2M12 8l-6 2M12 8l6 2M12 16l-3 3M12 16l3 3',
    tailrotor: 'M6 4v12M6 4l-5-3M6 4l5-3M6 12h9M15 12v6',
    hardland: 'M6 4h12M6 4v3M18 4v3M12 11v6M12 17l-5 5M12 17l5 5M3 22h18',
    ditch: 'M4 10c2-2 4 2 6 0s4 2 6 0M4 15c2-2 4 2 6 0s4 2 6 0M12 4v4M12 8l-2 2M12 8l2 2'
  };

  function icon(key) {
    var d = ICONS[key] || ICONS.groundfire;
    return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" ' +
      'stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="' + d + '"/></svg>';
  }

  function catBadges(ac) {
    return '<span class="chip">ICAO Cat ' + ac.arff.icaoCat + '</span>' +
      '<span class="chip">FAA Index ' + ac.arff.faaIndex + '</span>';
  }

  /* ── hazard photographs ────────────────────────────────────────────── */

  /* One figure. `opts.compact` drops the caption text to a single label,
     which is what the familiarization strip uses. */
   function photoFigure(key, opts, photoOverride, aircraftId) {
     var p = photoOverride || PHOTOS[key];
    if (!p) return '';
    opts = opts || {};
    var cap = opts.caption || p.caption;
    var credit = p.credit ? p.credit + (p.license ? ' · ' + p.license : '') : p.license;
    return '<figure class="photo' + (opts.cls ? ' ' + opts.cls : '') + '">' +
      '<button class="photo__btn" type="button" data-photo="' + esc(key) + (photoOverride && aircraftId ? '|' + esc(aircraftId) : '') + '" ' +
      'aria-label="Enlarge photograph: ' + esc(p.alt || '') + '">' +
      '<img class="photo__img" src="' + esc(p.src) + '" alt="' + esc(p.alt || '') +
      '" loading="lazy" decoding="async">' +
      (opts.tag ? '<span class="photo__tag">Reference photo</span>' : '') +
      '<span class="photo__zoom" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/>' +
      '<path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg></span>' +
      '</button>' +
      (opts.compact
        ? '<figcaption class="photo__cap photo__cap--compact">' + esc(opts.label || cap) + '</figcaption>'
        : '<figcaption class="photo__cap">' + esc(cap) +
          (credit ? '<span class="photo__credit">' + esc(credit) + '</span>' : '') +
          '</figcaption>') +
      '</figure>';
  }

  /* A short strip of hazard photographs for the familiarization tab. */
  function photoStrip(a) {
    if (!PHOTO_STRIP.length) return '';
    var html = '<h2 class="sec">Hazard photographs</h2>';
    html += '<p class="lede">The hazards these cards describe, shown on the ' +
      'aircraft. Tap a photograph to enlarge it and read its source.</p>';
    html += '<div class="photo-strip">';
    PHOTO_STRIP.forEach(function (k) {
      var s = scenarioById(k);
      var detailPhoto = getDetailPhoto(k, a.id);
      html += photoFigure(k, { cls: "photo--cell", compact: true, label: s ? (s.short || s.title) : "" }, detailPhoto, a.id);
    });
    html += '</div>';
    return html;
  }

  /* ── original hazard diagrams (js/art/hazard.js) ───────────────────── */

  /* The wheel/brake approach figure. Drawn here rather than sourced, so it
     can carry the exact tactic the card is teaching. */
  function gearApproachFigure() {
    if (!HAZ.wheelBrakeSVG) return '';
    return '<figure class="hz hz--gear">' +
      '<div class="hz__box">' + HAZ.wheelBrakeSVG() + '</div>' +
      '<figcaption class="hz__cap"><strong>The approach path.</strong> ' +
      'Tire and rim fragments leave along the wheel plane, fore and aft. ' +
      'Approach the wheel from forward or aft at about 45&deg;, off the ' +
      'wheel plane, and stay out of the shaded hazard areas.</figcaption>' +
      '</figure>';
  }

  /* The manufacturer's own crash chart pages for this type (bundled, see
     js/data/charts.js). Each page is tappable and opens the lightbox. */
  function crashChartFigure(a) {
    var c = CHARTS[a.id];
    if (!c || !c.pages || !c.pages.length) return '';
    var html = '<h2 class="sec">Crash chart</h2>';
    html += '<p class="lede">The manufacturer&#8217;s crash chart pages for the ' +
      esc(a.name) + '. Tap a page to enlarge it and read the source.</p>';
    html += '<div class="chartgrid">';
    c.pages.forEach(function (p) {
      html += '<figure class="chart">' +
        '<button class="chart__btn" type="button" data-chart="' + esc(p.src) + '" ' +
        'data-chartlabel="' + esc(p.label) + '" aria-label="Enlarge crash chart: ' + esc(p.label) + '">' +
        '<img src="' + esc(p.src) + '" alt="' + esc(p.label) + ' — ' + esc(a.name) +
        '" loading="lazy" decoding="async">' +
        '<span class="chart__zoom" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
        'stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/>' +
        '<path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg></span>' +
        '</button>' +
        '<figcaption class="chart__cap">' + esc(p.label) + '</figcaption>' +
        '</figure>';
    });
    html += '</div>';
    if (c.note) html += '<div class="card card--warn"><p>' + esc(c.note) + '</p></div>';
    html += '<p class="muted srcline">Source: ' + esc(c.credit) +
      ' &middot; Reproduced from documents the station holds, for internal training use only.</p>';
    return html;
  }

  /* Lightbox for crash-chart pages (fixed wing and helicopter). */
  function openChart(src, label) {
    var a = null;
    var h = null;
    var seg = parseHash();
    if (seg[0] === 'a') a = aircraftById(seg[1]);
    if (seg[0] === 'h') h = heliById(seg[1]);
    var c = a ? CHARTS[a.id] : (h ? HELICHARTS[h.id] : null);
    var nameOf = a ? a.name : (h ? h.name : '');
    var d = document.createElement('div');
    d.className = 'modal modal--photo';
    d.innerHTML = '<div class="lightbox" role="dialog" aria-modal="true" aria-label="Crash chart page">' +
      '<img class="lightbox__img" src="' + esc(src) + '" alt="' + esc(label || '') + '">' +
      '<div class="lightbox__bar">' +
      '<p class="lightbox__cap">' + esc(label || '') + (nameOf ? ' — ' + esc(nameOf) : '') + '</p>' +
      '<p class="lightbox__cred">' + (c ? esc(c.credit) : '') +
      ' &middot; Internal training use only</p>' +
      '<button class="btn btn--wide" id="lbClose">Close</button>' +
      '</div></div>';
    document.body.appendChild(d);
    function close() { d.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    d.querySelector('#lbClose').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
  }

  /* Figure for one bundled aircraft photo (main or cargo variant). */
  function apFigure(img) {
    return '<figure class="ap">' +
      '<button class="ap__btn" type="button" data-aiphot="' + esc(img.src) + '" ' +
      'data-aicap="' + esc(img.caption) + '" data-aicred="' + esc(img.credit) +
      (img.licenseUrl ? '" data-ailic="' + esc(img.licenseUrl) : '') +
      '" aria-label="Enlarge photo: ' + esc(img.alt) + '">' +
      '<img src="' + esc(img.src) + '" alt="' + esc(img.alt) + '" loading="lazy" decoding="async">' +
      '</button>' +
      '<figcaption class="ap__cap">' + esc(img.caption) + '</figcaption>' +
      '<p class="muted srcline">' + esc(img.credit) +
      (img.license ? ' &middot; ' + esc(img.license) : '') +
      (img.source ? ' &middot; <a href="' + esc(img.source) + '" target="_blank" rel="noopener">source</a>' : '') +
      '</p></figure>';
  }

  /* The real aircraft — bundled photo of this type (js/data/photos-aircraft.js).
     A cargo-variant photo is shown when the type also flies as a freighter. */
  function aircraftPhotoFigure(a) {
    var p = AIPHOTOS[a.id];
    if (!p) return '';
    var html = '<h2 class="sec">The aircraft</h2>';
    html += '<p class="lede">What the ' + esc(a.name) +
      ' looks like on the ramp. Tap a photo to enlarge it.</p>';
    html += '<div class="aiphotos">' + apFigure(p);
    if (p.cargo) html += apFigure(p.cargo);
    html += '</div>';
    return html;
  }

  /* Lightbox for bundled aircraft photographs. */
  function openAircraftPhoto(src, cap, cred, licUrl) {
    var d = document.createElement('div');
    d.className = 'modal modal--photo';
    d.innerHTML = '<div class="lightbox" role="dialog" aria-modal="true" aria-label="Aircraft photograph">' +
      '<img class="lightbox__img" src="' + esc(src) + '" alt="' + esc(cap || '') + '">' +
      '<div class="lightbox__bar">' +
      '<p class="lightbox__cap">' + esc(cap || '') + '</p>' +
      '<p class="lightbox__cred">' + esc(cred || '') +
      (licUrl ? ' &middot; <a href="' + esc(licUrl) + '" target="_blank" rel="noopener">license</a>' : '') +
      '</p>' +
      '<button class="btn btn--wide" id="lbClose">Close</button>' +
      '</div></div>';
    document.body.appendChild(d);
    function close() { d.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    d.querySelector('#lbClose').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
  }

  function openIncidentPhoto(src, cap, cred, licUrl) {
    var d = document.createElement('div');
    d.className = 'modal modal--photo';
    d.innerHTML = '<div class="lightbox" role="dialog" aria-modal="true" aria-label="Incident photograph">' +
      '<img class="lightbox__img" src="' + esc(src) + '" alt="' + esc(cap || '') + '">' +
      '<div class="lightbox__bar">' +
      '<p class="lightbox__cap">' + esc(cap || '') + '</p>' +
      '<p class="lightbox__cred">' + esc(cred || '') +
      (licUrl ? ' &middot; <a href="' + esc(licUrl) + '" target="_blank" rel="noopener">license</a>' : '') +
      '</p>' +
      '<button class="btn btn--wide" id="lbClose">Close</button>' +
      '</div></div>';
    document.body.appendChild(d);
    function close() { d.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    d.querySelector('#lbClose').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
  }

  /* Schematic index to the standard hazard zones, tied to the per-type
     reference table so it is never presented without its detail. */
  function hazardZonesFigure(a) {
    if (!HAZ.zonesSVG) return '';
    return '<figure class="hz">' +
      '<div class="hz__box">' + HAZ.zonesSVG(a) + '</div>' +
      '<figcaption class="hz__cap"><strong>Where the hazards sit.</strong> ' +
      'A schematic index to the standard zones on the ' + esc(a.name) +
      '. The type-specific locations are in the table above &#8212; always ' +
      'confirm against the type&#8217;s own rescue chart.</figcaption>' +
      '</figure>';
  }

  /* Full-screen view with the caption and the licence line. */
  function openPhoto(key) {
    var parts = key.split("|");
    var scenarioId = parts[0];
    var p;
    if (parts.length === 2) {
      var aircraftId = parts[1];
      p = AIRCRAFT_DETAIL_PHOTOS[scenarioId] && AIRCRAFT_DETAIL_PHOTOS[scenarioId][aircraftId];
    }
    /* Fall back to the generic photograph for this scenario. A composite key is
       attached whenever a scenario has a bundled generic photo, so this keeps
       the lightbox working even when no type-specific photo is held yet. */
    if (!p) p = PHOTOS[scenarioId];
    if (!p) return;
    var credit = p.credit ? esc(p.credit) + (p.license ? ' · ' + esc(p.license) : '') : esc(p.license || '');
    var d = document.createElement('div');
    d.className = 'modal modal--photo';
    d.innerHTML = '<div class="lightbox" role="dialog" aria-modal="true" aria-label="Photograph">' +
      '<img class="lightbox__img" src="' + esc(p.src) + '" alt="' + esc(p.alt || '') + '">' +
      '<div class="lightbox__bar">' +
      '<p class="lightbox__cap">' + esc(p.caption || '') + '</p>' +
      '<p class="lightbox__cred">' + credit +
      (p.licenseUrl ? ' · <a href="' + esc(p.licenseUrl) + '" target="_blank" rel="noopener">licence</a>' : '') +
      (p.source ? ' · <a href="' + esc(p.source) + '" target="_blank" rel="noopener">source</a>' : '') +
      '</p>' +
      '<button class="btn btn--wide" id="lbClose">Close</button>' +
      '</div></div>';
    document.body.appendChild(d);
    function close() { d.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    d.querySelector('#lbClose').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
  }

  /* ── draft rule ────────────────────────────────────────────────────── */

  function draftBanner(what) {
    return '<div class="draft" role="note">' +
      '<strong>DRAFT — not an approved SOP.</strong> ' +
      esc(what) + ' has not been checked by an ARFF subject matter expert. ' +
      'Use for training discussion only. Do not rely on it on the fireground.</div>';
  }

  /* ── router ────────────────────────────────────────────────────────── */

  function parseHash() {
    var h = location.hash.replace(/^#\/?/, '');
    var seg = h.split('/').filter(Boolean);
    return seg;
  }

  function go(path) {
    if (location.hash === '#' + path) render();
    else location.hash = path;
  }

  /* ── renderers: home ───────────────────────────────────────────────── */

  function renderHome() {
    var recent = STORE.recent().map(aircraftById).filter(Boolean);
    var bookmarks = STORE.bookmarks().map(aircraftById).filter(Boolean);
    var makers = makerIndex();

    var html = '';
    html += '<section class="hero hero--brand">' +
      '<img class="hero__truck" src="assets/hero-truck.png" alt="" onerror="this.remove()">' +
      '<div class="hero__inner">' +
      '<img class="hero__badge" src="assets/badge-arff.png" ' +
      'alt="AM RISK AND TRAINING — ARFF badge, Semper Paratus">' +
      '<div class="hero__word">' +
      '<h1 class="hero__title">AM RISK AND TRAINING</h1>' +
      '<p class="hero__tag">SAFER SKIES&nbsp;&nbsp;&#183;&nbsp;&nbsp;STRONGER TOMORROW</p>' +
      '<p class="hero__tag2">TRAINING&nbsp;&nbsp;&#183;&nbsp;&nbsp;OPERATIONS&nbsp;&nbsp;&#183;&nbsp;&nbsp;READINESS</p>' +
      '<p class="hero__sub">Offline ARFF crash chart &middot; <strong>' + AIRCRAFT.length +
      '</strong> types &middot; <strong>' + makers.length + '</strong> manufacturers &middot; ' +
      '<strong>' + SCENARIOS.length + '</strong> scenarios per type' +
      ' &middot; helicopters &middot; UAV &middot; signals</p>' +
      '</div></div>' +
      '</section>';

    html += '<div class="tiles">' +
      homeTileLink('#/types', tileSvg(true,
        '<path d="M12 3.2c-.8 1.9-1.1 3.9-1.1 5.8v1.5L4 14.9v1.5l6.9-2.4v3L8.4 19.9v1l3.6-1.6 3.6 1.6v-1l-2.5-2.9v-3L20 16.4v-1.5l-6.9-4.4V9c0-1.9-.3-3.9-1.1-5.8Z"/>',
        'Aircraft'), 'Aircraft types', AIRCRAFT.length + ' TYPES · ' + makers.length + ' MAKERS') +
      homeTileLink('#/situations', tileSvg(false,
        '<path d="M12 3.5 2.6 20h18.8L12 3.5z"/><path d="M12 9.5v4.5M12 17.2h.01"/>',
        'Scenarios'), 'Emergency situations', SCENARIOS.length + ' SITUATIONS PER TYPE') +
      homeTileLink('#/cargo', tileSvg(false,
        '<path d="M2.5 7.5h11.5V17H2.5z"/><path d="M14 10.5h3.8l3.7 3.3V17H14z"/>' +
        '<circle cx="6" cy="19" r="1.8"/><circle cx="17.5" cy="19" r="1.8"/>',
        'Cargo'), 'Cargo &amp; freighters', 'FREIGHTERS · OPERATOR FLEETS') +
      homeTileLink('#/charts', tileSvg(false,
        '<path d="M21 21l-4.3-4.3"/><circle cx="11" cy="11" r="6.5"/>' +
        '<path d="M11 8v6M8 11h6"/>', 'Crash charts'), 'Crash charts', Object.keys(CHARTS).filter(function (id) {
          return aircraftById(id) && CHARTS[id].pages && CHARTS[id].pages.length;
        }).length + ' TYPES · MANUFACTURER PAGES') +
      homeTileLink('#/saved', tileSvg(false,
        '<path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8L3.5 9.7l5.9-.9z"/>',
        'Saved'), 'Saved types', 'BOOKMARKED TYPES') +
      homeTileLink('#/about', tileSvg(false,
        '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 8h.01"/>', 'About'),
        'About &amp; provenance', 'SOURCES · CREDITS · DRAFT RULE') +
      homeTileLink('#/helis', tileSvg(false,
        '<circle cx="12" cy="11" r="6"/><path d="M12 5v12M8 19l4-3 4 3"/>',
        'Helicopters'), 'Helicopters', HELI_AIRCRAFT.length + ' TYPES · ROTOR KEEP-OUT') +
      homeTileLink('#/uav', tileSvg(false,
        '<path d="M7 7l-3-3M17 7l3-3M7 17l-3 3M17 17l3 3"/><circle cx="12" cy="12" r="3"/>',
        'UAV'), 'UAV &amp; drones', 'BATTERY · KEEP-OUT · HAZARDS') +
      homeTileLink('#/signals', tileSvg(false,
        '<circle cx="12" cy="14" r="2.5"/><path d="M8.5 10.5a5 5 0 0 0 0 7M15.5 10.5a5 5 0 0 1 0 7M5.5 8a9 9 0 0 0 0 12M18.5 8a9 9 0 0 1 0 12"/>',
        'Signals'), 'Signals &amp; comms', 'TO THE PILOT · TO THE ATTACK') +
      '</div>';

    html += '<h2 class="sec">Find an aircraft</h2>' +
      '<div class="searchwrap"><input id="typeSearch" class="search" ' +
      'type="search" placeholder="Search type or ICAO code&hellip;" autocomplete="off" ' +
      'aria-label="Search aircraft type"></div>';
    html += '<div id="searchResults"></div>' +
      '<p><a class="btn" href="#/types">Browse all ' + AIRCRAFT.length + ' aircraft types</a></p>';

    if (recent.length) {
      html += '<h2 class="sec">Recently viewed</h2><div class="rows">';
      recent.forEach(function (a) { html += typeRow(a); });
      html += '</div>';
    }

    if (bookmarks.length) {
      html += '<h2 class="sec">Saved</h2><div class="rows">';
      bookmarks.forEach(function (a) { html += typeRow(a); });
      html += '</div>';
    }

    html += '<div class="homefoot">' +
      '<p class="homefoot__brand" aria-hidden="true">AIRPORTS &middot; PEOPLE &middot; COMMUNITIES &middot; A SAFER TOMORROW</p>' +
      '<p class="homefoot__motto">&#8220;SEMPER PARATUS&#8221;</p>' +
      '<p class="muted">Made by the IAM-ASi team &middot; AM RISK AND TRAINING<br>' +
      'Offline reference &middot; no tracking &middot; no server. ' +
      'Content drafted for review by a qualified ARFF instructor.</p>' +
      '</div>';

    return html;
  }

  /* Home tiles: scroll buttons (in-page) and route links. */
  function tileSvg(filled, paths, label) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" ' +
      (filled ? 'fill="currentColor" stroke="none"' :
        'fill="none" stroke="currentColor" stroke-width="1.8" ' +
        'stroke-linecap="round" stroke-linejoin="round"') + '>' + paths + '</svg>';
  }
  function homeTileInner(target, icon, name, meta, href) {
    var open = href ? '<a class="tile" href="' + href + '">' :
      '<button class="tile" type="button" data-scroll="' + target + '">';
    return open +
      '<span class="tile__icon" aria-hidden="true">' + icon + '</span>' +
      '<span class="tile__body"><span class="tile__name">' + name + '</span>' +
      '<span class="tile__meta">' + meta + '</span></span>' +
      '<span class="tile__chev" aria-hidden="true">&#8250;</span>' +
      (href ? '</a>' : '</button>');
  }
  function homeTileBtn(target, icon, name, meta) {
    return homeTileInner(target, icon, name, meta, null);
  }
  function homeTileLink(href, icon, name, meta) {
    return homeTileInner(null, icon, name, meta, href);
  }

  function renderTypes() {
    var makers = makerIndex();
    var groupMakers = [];
    ARFF_MAKERS.forEach(function (maker) {
      if (aircraftByMaker(maker).length) groupMakers.push(maker);
    });
    makers.forEach(function (group) {
      if (groupMakers.indexOf(group.maker) === -1) groupMakers.push(group.maker);
    });
    var html = '<h1 class="pagehead">Aircraft types</h1>' +
      '<p class="lede">' + AIRCRAFT.length + ' aircraft across ' + makers.length +
      ' manufacturers. Choose a type for its emergency situations and familiarization notes.</p>';
    groupMakers.forEach(function (maker) {
      var types = aircraftByMaker(maker).slice().sort(function (first, second) {
        return first.name.localeCompare(second.name);
      });
      html += '<div class="rows rows--group">' +
        '<a class="row row--maker" href="#/m/' + encodeURIComponent(maker) + '">' +
        '<span class="row__main">' + makerLogo(maker) +
        '<span class="row__title">' + esc(maker) + '</span>' +
        '<span class="row__meta">' + types.length + ' type' + (types.length > 1 ? 's' : '') +
        ' &middot; group view</span></span>' +
        '<span class="chev">&#8250;</span></a>';
      types.forEach(function (aircraft) { html += typeRow(aircraft); });
      html += '</div>';
    });
    return html;
  }

  function renderSituations() {
    var html = '<h1 class="pagehead">Emergency situations</h1>' +
      '<p class="lede">Choose one of the ' + SCENARIOS.length +
      ' situations, then choose an aircraft to see its type-specific card.</p>' +
      draftBanner('Every scenario card') + '<div class="rows">';
    orderedScenarios().forEach(function (scenario) {
      var severity = SEV[scenario.severity] || SEV.high;
      html += '<a class="row row--scn" href="#/situations/' + esc(scenario.id) + '">' +
        '<span class="row__ico ' + severity.cls + '">' + icon(scenario.icon) + '</span>' +
        '<span class="row__main"><span class="row__title">' + esc(scenario.title) + '</span>' +
        '<span class="row__meta">' + severity.label + ' · choose aircraft</span></span>' +
        '<span class="chev">&#8250;</span></a>';
    });
    return html + '</div>';
  }

  function renderSituationTypes(id) {
    var scenario = SCENARIOS.find(function (item) { return item.id === id; });
    if (!scenario) return notFound();
    appbarTitle.textContent = scenario.title;
    var html = '<h1 class="pagehead">' + esc(scenario.title) + '</h1>' +
      '<p class="lede">Choose an aircraft to open its emergency card.</p><div class="rows">';
    AIRCRAFT.slice().sort(function (first, second) {
      return first.name.localeCompare(second.name);
    }).forEach(function (aircraft) {
      if (!scenario.requiresOverwing || aircraft.exits.overwing) {
        html += '<a class="row" href="#/a/' + esc(aircraft.id) + '/s/' + esc(scenario.id) + '">' +
          '<span class="row__main"><span class="row__title">' + esc(aircraft.name) + '</span>' +
          '<span class="row__meta">' + esc(aircraft.maker) + ' · ' + esc(aircraft.icao) +
          '</span></span><span class="chev">&#8250;</span></a>';
      }
    });
    return html + '</div>';
  }

  function renderCharts() {
    var types = AIRCRAFT.filter(function (aircraft) {
      return CHARTS[aircraft.id] && CHARTS[aircraft.id].pages && CHARTS[aircraft.id].pages.length;
    }).sort(function (first, second) { return first.name.localeCompare(second.name); });
    var html = '<h1 class="pagehead">Crash charts</h1>' +
      '<p class="lede">' + types.length +
      ' aircraft with bundled manufacturer crash-chart pages. Choose a type to view its pages.</p>' +
      '<div class="rows">';
    types.forEach(function (aircraft) {
      html += '<a class="row" href="#/charts/' + esc(aircraft.id) + '">' +
        '<span class="row__main"><span class="row__title">' + esc(aircraft.name) + '</span>' +
        '<span class="row__meta">' + esc(aircraft.maker) + ' · ' + esc(aircraft.icao) +
        ' · ' + CHARTS[aircraft.id].pages.length + ' page' +
        (CHARTS[aircraft.id].pages.length === 1 ? '' : 's') + '</span></span>' +
        '<span class="chev">&#8250;</span></a>';
    });
    return html + '</div>';
  }

  function renderChart(id) {
    var aircraft = aircraftById(id);
    if (!aircraft || !CHARTS[id] || !CHARTS[id].pages || !CHARTS[id].pages.length) return notFound();
    appbarTitle.textContent = aircraft.name + ' crash chart';
    return '<h1 class="pagehead">' + esc(aircraft.name) + '</h1>' +
      draftBanner('The crash-chart reference') + crashChartFigure(aircraft) +
      '<p><a class="btn" href="#/a/' + esc(aircraft.id) + '/f">Aircraft familiarization</a></p>';
  }

  function typeRow(a) {
    return '<a class="row" href="#/a/' + esc(a.id) + '">' +
      '<span class="row__main"><span class="row__title">' + esc(a.name) + '</span>' +
      '<span class="row__meta">' + esc(a.maker) + ' · ' + esc(a.icao) +
      ' · Cat ' + a.arff.icaoCat + '</span></span>' +
      '<span class="chev">&#8250;</span></a>';
  }

  /* ── renderers: maker ──────────────────────────────────────────────── */

  function renderMaker(maker) {
    var types = aircraftByMaker(maker);
    if (!types.length) return notFound();
    appbarTitle.textContent = maker;
    var html = '<h1 class="pagehead">' + makerLogo(maker) + esc(maker) + '</h1>' +
      '<p class="lede">' + types.length + ' type' + (types.length > 1 ? 's' : '') +
      ' in this chart.</p><div class="rows">';
    types.forEach(function (a) { html += typeRow(a); });
    html += '</div>';
    return html;
  }

  /* ── renderers: aircraft ───────────────────────────────────────────── */

  function renderAircraft(id, tab) {
    var a = aircraftById(id);
    if (!a) return notFound();
    STORE.touch(a.id);

    var bookmarked = STORE.isBookmarked(a.id);
    starBtn.hidden = false;
    starBtn.classList.toggle('on', bookmarked);
    starBtn.setAttribute('aria-label', bookmarked ? 'Remove from saved' : 'Save this type');
    starBtn.dataset.star = a.id;

    appbarTitle.textContent = a.name;

    var html = '';
    html += '<section class="ac-head">' +
      '<div class="ac-head__top"><h1 class="ac-head__name">' + esc(a.name) + '</h1>' +
      '<div class="ac-head__icao">' + esc(a.icao) + '</div></div>' +
      '<div class="ac-head__meta">' + esc(a.maker) + ' · ' + esc(a.family) + '</div>' +
      '<div class="chips">' + catBadges(a) +
      '<span class="chip">' + a.engines.count + ' × ' + esc(a.engines.type) + '</span>' +
      '<span class="chip">' + a.specs.aisles + ' aisle' + (a.specs.aisles > 1 ? 's' : '') + '</span>' +
      '</div></section>';

    html += '<div class="tabs" role="tablist">' +
      tabBtn(a.id, 'scenarios', 'Emergency Situations', tab !== 'f') +
      tabBtn(a.id, 'f', 'Aircraft Familiarization', tab === 'f') +
      '</div>';

    if (tab === 'f') html += familiarization(a);
    else html += scenarioList(a);

    return html;
  }

  function tabBtn(id, tab, label, active) {
    var href = tab === 'scenarios' ? '#/a/' + id : '#/a/' + id + '/' + tab;
    return '<a class="tab' + (active ? ' on' : '') + '" role="tab" ' +
      'aria-selected="' + (active ? 'true' : 'false') + '" href="' + href + '">' + label + '</a>';
  }

  function scenarioList(a) {
    var html = draftBanner('Every scenario card');
    html += '<p class="lede">' + SCENARIOS.length + ' emergency situations. ' +
      'Cards marked <span class="vbadge">TYPE</span> carry wording specific to the ' +
      esc(a.name) + '.</p><div class="rows">';
    orderedScenarios().forEach(function (s) {
      var merged = scenarioFor(s, a.id);
      var sev = SEV[s.severity] || SEV.high;
      var na = s.requiresOverwing && !a.exits.overwing;
      html += '<a class="row row--scn' + (na ? ' row--na' : '') + '" href="#/a/' + esc(a.id) + '/s/' + esc(s.id) + '">' +
        '<span class="row__ico ' + sev.cls + '">' + icon(s.icon) + '</span>' +
        '<span class="row__main"><span class="row__title">' + esc(s.title) +
        (na ? ' <span class="nabadge">N/A</span>' : (merged.isVariant ? ' <span class="vbadge">TYPE</span>' : '')) + '</span>' +
        '<span class="row__meta">' + (na ? 'No overwing exits on this type' : sev.label) + '</span></span>' +
        '<span class="chev">&#8250;</span></a>';
    });
    html += '</div>';
    return html;
  }

  function familiarization(a) {
    var html = '';
    html += draftBanner('The familiarization notes and schematic');

    /* The aircraft is introduced once, in the page header above the tabs —
       no repeated logo/name block here. */
    html += '<h2 class="sec">Aircraft Familiarization</h2>';
    html += aircraftPhotoFigure(a);

    html += '<div class="artwrap">' +
      '<div class="arttoggle">' +
      '<button class="arttoggle__b on" data-art="plan">Plan</button>' +
      '<button class="arttoggle__b" data-art="side">Side</button>' +
      '</div>' +
      '<div class="artbox" id="artbox">' + ART.planSVG(a, { hotspots: true }) + '</div>' +
      '<p class="artcap">Generated to scale from the published dimensions. ' +
      'Tap a door or exit marker to identify it.</p>' +
      '<div class="hotspotOut" id="hotspotOut" hidden></div>' +
      '</div>';

    html += crashChartFigure(a);

    html += photoStrip(a);

    html += '<h2 class="sec">Crash Chart — Hazard Zones</h2>';
    html += hazardZonesFigure(a);

    html += '<h2 class="sec">Specifications</h2>';
    html += '<table class="spec"><tbody>' +
      row('Max passengers', a.specs.paxMax) +
      row('Typical passengers', a.specs.paxTypical) +
      row('Cockpit crew', a.specs.cockpitCrew) +
      row('Cabin crew (min)', a.specs.cabinCrew) +
      row('Engines', a.engines.count + ' × ' + esc(a.engines.type)) +
      row('Engine models', esc(a.engines.models)) +
      row('Fuel capacity', fmtFuel(a.fuel)) +
      row('Overall length', a.dims.lengthM + ' m') +
      row('Wingspan', a.dims.spanM + ' m') +
      row('Tail height (max)', a.dims.heightM + ' m') +
      row('Fuselage width', a.dims.widthM + ' m') +
      row('Wheelbase', a.dims.wheelbaseM + ' m') +
      row('Wheel track', a.dims.trackM + ' m') +
      row('ICAO RFFS category', a.arff.icaoCat + ' — ' + esc(a.arff.icaoWhy)) +
      row('FAA Part 139 index', a.arff.faaIndex) +
      '</tbody></table>';

    html += '<h2 class="sec">Landing gear</h2>';
    html += '<div class="card"><p><strong>' + esc(a.gear.config) + '</strong></p>' +
      '<p class="muted">' + a.gear.mainLegs + ' main leg' + (a.gear.mainLegs > 1 ? 's' : '') +
      ' · ' + a.gear.mainWheelsPerLeg + ' wheel' + (a.gear.mainWheelsPerLeg > 1 ? 's' : '') +
      ' per main leg · ' + a.gear.noseWheels + ' nose wheel' + (a.gear.noseWheels > 1 ? 's' : '') +
      '</p></div>';
    html += gearApproachFigure();

    html += '<h2 class="sec">Exits</h2>';
    html += '<div class="card"><p><strong>' + a.exits.total + ' exits</strong>' +
      (a.exits.overwing ? ' · ' + a.exits.overwing + ' overwing' : ' · no overwing exits') + '</p>' +
      '<p>' + esc(a.exits.notes) + '</p></div>';

    html += '<h2 class="sec">Systems of note</h2>';
    html += '<table class="spec"><tbody>' +
      row('APU', esc(a.systems.apu)) +
      row('Batteries', esc(a.systems.batteries)) +
      row('Engine shut-off', esc(a.systems.engineShutoff)) +
      row('Fuel shut-off', esc(a.systems.fuelShutoff)) +
      '</tbody></table>';

    html += arffReference(a);

    if (a.caveats && a.caveats.length) {
      html += '<h2 class="sec">Caveats — read before using these figures</h2>';
      html += '<div class="card card--warn">' + list(a.caveats) + '</div>';
    }

    html += '<h2 class="sec">Sources</h2>';
    html += '<div class="card"><ul class="src">' + a.sources.map(function (s) {
      return '<li>' + esc(s) + '</li>';
    }).join('') + '</ul></div>';

    html += '<div class="ac-foot"><button class="btn" data-copy="' + esc(a.id) + '">' +
      'Copy summary</button></div>';

    return html;
  }

  /* Rescue & hazard reference: location detail for hazards and shutdown
     controls, sourced per-type (see js/data/arff-ref.js). Renders only for
     types that have an entry, so it can be filled in progressively. */
  function arffReference(a) {
    var ref = (typeof ARFF_REF !== 'undefined' && ARFF_REF) ? ARFF_REF[a.id] : null;
    if (!ref) return '';
    var rows =
      (ref.flammable ? row('Flammable & hazardous materials', ref.flammable) : '') +
      (ref.batteries ? row('Batteries', ref.batteries) : '') +
      (ref.composite ? row('Composite structure', ref.composite) : '') +
      (ref.controls ? row('Flight-deck shutdown controls', ref.controls) : '') +
      (ref.access ? row('Rescue access', ref.access) : '');
    var html = '<h2 class="sec">Rescue &amp; hazard reference</h2>';
    if (rows) html += '<table class="spec"><tbody>' + rows + '</tbody></table>';
    if (ref.fireground && ref.fireground.length) {
      html += '<div class="card card--warn"><p><strong>Hot brakes &amp; wheel fire</strong></p>' +
        list(ref.fireground) + '</div>';
    }
    if (ref.pending) {
      html += '<div class="card card--warn"><p><strong>Awaiting source / SME</strong></p>' +
        '<p>' + esc(ref.pending) + '</p></div>';
    }
    if (ref.source) html += '<p class="muted srcline">Source: ' + esc(ref.source) + '</p>';
    return html;
  }

  /* One relevant line from the type reference, shown on the scenario card.
     Renders nothing when the type has no entry or the field is empty. */
  function scenarioReference(a, sid) {
    var ref = (typeof ARFF_REF !== 'undefined' && ARFF_REF) ? ARFF_REF[a.id] : null;
    if (!ref) return '';
    var pick = REF_FOR_SCENARIO[sid];
    if (!pick) return '';
    var val = ref[pick[0]];
    if (!val || (val.length === 0)) return '';
    var body = (typeof val === 'string') ? '<p>' + esc(val) + '</p>' : list(val);
    return '<h2 class="sec">From the ' + esc(a.name) + ' rescue reference</h2>' +
      '<div class="card card--ref"><p><strong>' + esc(pick[1]) + '</strong></p>' + body +
      '<p class="muted">Full table on the <a href="#/a/' + esc(a.id) + '/f">' +
      esc(a.name) + ' familiarization tab</a>.</p></div>';
  }

  function row(k, v) {
    return '<tr><th scope="row">' + esc(k) + '</th><td>' + esc(v) + '</td></tr>';
  }

  function fmtFuel(f) {
    if (!f || typeof f.litres !== 'number') return '—';
    var s = f.litres.toLocaleString() + ' L (' + f.usgal.toLocaleString() + ' US gal)';
    return s;
  }

  /* ── renderers: scenario ───────────────────────────────────────────── */

  function renderScenario(id, sid) {
    var a = aircraftById(id);
    if (!a) return notFound();
    var s = scenarioById(sid);
    if (!s) return notFound();
    var m = scenarioFor(s, a.id);
    STORE.touch(a.id);
    appbarTitle.textContent = s.short || s.title;

    /* A scenario that cannot arise on this type is shown as such, rather than
       rendered with procedures that do not apply. */
    if (s.requiresOverwing && !a.exits.overwing) {
      return '<section class="scn-head">' +
        '<span class="scn-head__ico sev--medium">' + icon(s.icon) + '</span>' +
        '<div><h1 class="scn-head__title">' + esc(s.title) + '</h1>' +
        '<div class="scn-head__meta">Not applicable to the ' + esc(a.name) + '</div></div>' +
        '</section>' +
        '<div class="card card--warn"><p><strong>This type has no overwing exits.</strong> ' +
        'The Overwing Exit Operations card does not apply to the ' + esc(a.name) + '. ' +
        'Its exit fit is:</p><p>' + esc(a.exits.notes) + '</p>' +
        '<p><a class="btn" href="#/a/' + esc(a.id) + '">Back to the ' + esc(a.name) + ' scenarios</a></p></div>';
    }

    var sev = SEV[s.severity] || SEV.high;
    var html = '';
    html += draftBanner(s.title);

    html += '<section class="scn-head">' +
      '<span class="scn-head__ico ' + sev.cls + '">' + icon(s.icon) + '</span>' +
      '<div><h1 class="scn-head__title">' + esc(s.title) + '</h1>' +
      '<div class="scn-head__meta">' + sev.label + ' · for <a href="#/a/' + esc(a.id) + '">' +
      esc(a.name) + '</a>' +
      (m.isVariant ? ' <span class="vbadge">TYPE-SPECIFIC</span>' : '') + '</div></div>' +
      '</section>';

    html += '<p class="scn-summary">' + esc(m.summary) + '</p>';
    html += photoFigure(s.id, { cls: "photo--scn", tag: true }, getDetailPhoto(s.id, a.id), a.id);

    /* The two wheel/brake cards get the approach-path diagram: it shows the
       route in, which a still photograph cannot. */
    if (s.id === 'hotbrakes' || s.id === 'blowntyres') html += gearApproachFigure();

    html += '<h2 class="sec">Hazards</h2><div class="card card--haz">' + list(m.hazards) + '</div>';
    html += '<h2 class="sec">What you may see</h2><div class="card">' + list(m.signs) + '</div>';
    html += '<h2 class="sec">Immediate actions</h2><div class="card card--act">' + numbered(m.actions) + '</div>';
    html += '<h2 class="sec">Cautions</h2><div class="card card--warn">' + list(m.cautions) + '</div>';

    html += scenarioReference(a, s.id);

    /* Incident photos for this scenario and aircraft type */
    var incidentPhotos = INCIDENT_PHOTOS[s.id] && INCIDENT_PHOTOS[s.id][a.id];
    if (incidentPhotos && incidentPhotos.length) {
      html += '<h2 class="sec">Incident Photos</h2><div class="incident-photos-grid">';
      incidentPhotos.forEach(function (photo) {
        html += '<figure class="incident-photo">' +
          '<button class="incident-photo__btn" type="button" data-incident="' + esc(photo.src) + '" ' +
          'data-incidentcap="' + esc(photo.caption) + '" data-incidentcred="' + esc(photo.credit) +
          (photo.licenseUrl ? '" data-incidentlic="' + esc(photo.licenseUrl) : '') +
          '" aria-label="Enlarge photo: ' + esc(photo.alt) + '">' +
          '<img src="' + esc(photo.src) + '" alt="' + esc(photo.alt) + '" loading="lazy" decoding="async">' +
          '</button>' +
          '<figcaption class="incident-photo__cap">' + esc(photo.caption) + '</figcaption>' +
          '<p class="muted srcline">' + esc(photo.credit) +
          (photo.license ? ' &middot; ' + esc(photo.license) : '') +
          (photo.source ? ' &middot; <a href="' + esc(photo.source) + '" target="_blank" rel="noopener">source</a>' : '') +
          '</p></figure>';
      });
      html += '</div>';
    }

    /* Prev / next within the ordered set. */
    var all = orderedScenarios();
    var i = all.findIndex(function (x) { return x.id === s.id; });
    var prev = all[i - 1], next = all[i + 1];
    html += '<nav class="scn-nav">';
    html += prev ? '<a class="scn-nav__b" href="#/a/' + esc(a.id) + '/s/' + esc(prev.id) +
      '"><span class="muted">Previous</span><br>' + esc(prev.short || prev.title) + '</a>' : '<span></span>';
    html += next ? '<a class="scn-nav__b scn-nav__b--r" href="#/a/' + esc(a.id) + '/s/' + esc(next.id) +
      '"><span class="muted">Next</span><br>' + esc(next.short || next.title) + '</a>' : '<span></span>';
    html += '</nav>';

    return html;
  }

  /* ── renderers: saved / about ──────────────────────────────────────── */

  function renderSaved() {
    var ids = STORE.bookmarks().map(aircraftById).filter(Boolean);
    var html = '<h1 class="pagehead">Saved types</h1>';
    if (!ids.length) {
      html += '<div class="empty">No types saved yet. Open a type and tap the star ' +
        'to keep it here for quick recall.</div>';
    } else {
      html += '<div class="rows">';
      ids.forEach(function (x) { html += typeRow(x); });
      html += '</div>';
    }
    return html;
  }

  /* Freighters that this station's fleet covers, with the cargo-variant photo
     where one is bundled. Notes are kept to what a crash crew must change. */
  var CARGO_TYPES = [
    { id: 'b747-8', note: 'All-cargo widebody — every 747-8 is a freighter.' },
    { id: 'b777f', note: 'All-cargo widebody; main-deck cargo doors forward and aft.' },
    { id: 'b767', note: '767-300F is the classic express freighter (a UPS fleet type).' },
    { id: 'md-11', note: 'MD-11F; tail engine intake at the fin base plus a huge main deck.' },
    { id: 'dc-10-30', note: 'DC-10-30F; tail engine and large main-deck doors.' },
    { id: 'a330', note: 'A330-200F is run by express cargo operators.' },
    { id: 'a300-600', note: 'A300-600F / -300F4 — mostly converted passenger A300s.' },
    { id: 'b757-200', note: '757-200F; a UPS fleet type, single-aisle narrowbody.' },
    { id: 'b737-800', note: '737-800BCF / 800BDSF — the most common narrowbody freighter today.' }
  ];

  function renderCargo() {
    var html = '<h1 class="pagehead">Cargo &amp; freighters</h1>';

    html += '<div class="card"><h3>What changes on the fireground</h3><ul class="card__list">' +
      '<li><strong>No passengers, usually.</strong> The job is firefighting plus crew ' +
      'rescue (typically two crew) — there is no cabin evacuation and no slide deployment.</li>' +
      '<li><strong>Egress is by the service doors</strong> (forward / aft), same as the ' +
      'passenger version of the airframe.</li>' +
      '<li><strong>The main-deck cargo door is your biggest access point — and your ' +
      'biggest air inlet.</strong> Once open it feeds any interior fire. The NTSB drew ' +
      'this exact lesson from the 2006 UPS 767-300F freighter fire at Philadelphia: ' +
      'opening cargo doors too early fed the fire with air.</li>' +
      '<li><strong>The cargo is a fuel load you cannot see.</strong> Pallets may carry ' +
      'lithium batteries or IATA dangerous goods — ask the tower for hazmat details before ' +
      'you commit to an attack position.</li>' +
      '<li><strong>Most express cargo flies at night.</strong> Plan for a dark fireground ' +
      'and for ramp / truck crews working the aircraft — keep them clear of your approach zones.</li>' +
      '</ul></div>';

    html += '<h2 class="sec">Freighters in this fleet</h2><div class="cargo-grid">';
    CARGO_TYPES.forEach(function (c) {
      var a = aircraftById(c.id);
      if (!a) return;
      var p = AIPHOTOS[c.id];
      var img = (p && p.cargo) ? p.cargo : p;
      html += '<a class="cargocard" href="#/a/' + c.id + '/f">' +
        (img ? '<img src="' + esc(img.src) + '" alt="' + esc(img.alt || a.name) + '" loading="lazy" decoding="async">' : '') +
        '<span class="cargocard__body">' +
        '<span class="cargocard__name">' + esc(a.name) + '</span>' +
        '<span class="cargocard__meta">ICAO Cat ' + esc(String(a.arff && a.arff.icaoCat || '—')) +
        ' · FAA ' + esc(String(a.arff && a.arff.faaIndex || '—')) + '</span>' +
        '<span class="cargocard__note">' + esc(c.note) + '</span>' +
        '</span></a>';
    });
    html += '</div>';

    html += '<div class="card"><h3>Who flies them</h3><p>The express operators dominate ' +
      'freighter traffic at international stations:</p><ul class="card__list">' +
      '<li><strong>UPS Air Cargo</strong> — 757-200F, 767-300F, A300-600F, MD-11F, ' +
      '747-400F and 747-8F. Their public fleet page lists the cargo-door dimensions for ' +
      'every type — worth a look for ARFF planning.</li>' +
      '<li><strong>DHL</strong> — 777F, 767-300F, A330-200F and A300-600F; in North ' +
      'America they also move cargo on 737-800BCF narrowbody freighters (operated by ' +
      'Kalitta Charters).</li>' +
      '<li><strong>FedEx</strong> — 777F, 747-8F, 767F, MD-11F and A300F.</li>' +
      '</ul><p class="muted">Fleets change — confirm against the operator&rsquo;s current ' +
      'fleet list before a pre-plan.</p></div>';

    html += '<div class="card"><h3>Operator ARFF publications</h3><p>Express operators ' +
      'publish emergency-rescue data for their freighters; the useful public starting ' +
      'points are:</p><ul class="card__list">' +
      '<li><a href="https://aircargo.ups.com/en-us/aircraft" target="_blank" rel="noopener">UPS Air Cargo — fleet &amp; cargo-door data</a></li>' +
      '<li><a href="https://www.faa.gov/airports/airport_safety/aircraft_rescue_fire_fighting" target="_blank" rel="noopener">FAA — ARFF resources</a></li>' +
      '</ul><p>Each operator&rsquo;s airport-operations desk will also supply the current ' +
      'emergency-rescue data sheet (ERD) for a specific type on request — ask for it when ' +
      'you brief a freighter call-out.</p></div>';

    html += draftBanner('The cargo notes');
    return html;
  }

  function renderAbout() {
    var html = '<h1 class="pagehead">About &amp; provenance</h1>';
    html += '<div class="card"><p><strong>ARFF Crash Chart</strong> is an offline ' +
      'aircraft rescue and fire fighting reference. It covers ' + AIRCRAFT.length +
      ' aircraft types — the wide types, twin-fuselage, regional jets and turboprops a ' +
      'busy international station actually sees — and ' + SCENARIOS.length +
      ' emergency situations per type.</p>' +
      '<p>Dimensions, fuel and exit data are taken from manufacturer airport planning ' +
      'documents and type certificate data sheets. Where a value could not be published ' +
      'directly it is flagged as derived, and consequential disagreements between official ' +
      'sources are recorded as caveats on the Type page.</p></div>';

    html += draftBanner('This entire chart');
    html += '<div class="card"><h3>The draft rule</h3><p>No card in this chart has been ' +
      'signed off by a subject matter expert. The DRAFT banner is deliberate and should not ' +
      'be removed by an operator. A card may only lose the banner after a qualified ARFF ' +
      'instructor has reviewed it and set its <code>smeChecked</code> flag.</p></div>';

    html += '<div class="card"><h3>Categories</h3><p>The ICAO category is set by ICAO ' +
      'Annex 14 Vol I, Table 9-1, using overall length <em>and</em> maximum fuselage width, ' +
      'taking whichever gives the higher category. The FAA index is the Part 139.315 index.</p></div>';

    html += '<div class="card"><h3>Photographs</h3><p>The hazard photographs are ' +
      'public-domain works of U.S. government agencies (and one CC BY 2.0 image, ' +
      'credited in the viewer). They are bundled with the app so it still opens ' +
      'with no network. Some show training mock-ups or maintenance scenes rather ' +
      'than a live casualty; each caption says so.</p></div>';

    html += '<div class="card"><h3>Data \u0026amp; privacy</h3><p>Everything runs on this ' +
      'device. Nothing is sent anywhere. Recently viewed and saved types are kept in local ' +
      'browser storage only, and can be exported or cleared here.</p>' +
      '<div class="btnrow">' +
      '<button class="btn" id="aboutExport">Export my data</button>' +
      '<button class="btn" id="aboutImport">Import data</button>' +
      '<button class="btn btn--danger" id="aboutClear">Clear</button>' +
      '</div><div id="aboutMsg" class="muted"></div></div>';

    html += '<div class="card"><h3>Made by</h3><p>Developed by the <strong>IAM-ASi</strong> ' +
      'team for <strong>AM RISK AND TRAINING</strong> &mdash; Safer Skies, Stronger ' +
      'Tomorrow. Semper Paratus.</p></div>';
    html += '<p class="muted center">AM RISK AND TRAINING · Semper Paratus</p>';
    return html;
  }

  function notFound() {
    appbarTitle.textContent = 'Not found';
    return '<div class="empty"><h1>Not found</h1>' +
      '<p>That page is not in the chart.</p>' +
      '<p><a class="btn" href="#/">Back to home</a></p></div>';
  }

  /* ── renderers: helicopters / UAV / signals ─────────────────────────── */

  function heliRow(h) {
    return '<a class="row" href="#/h/' + esc(h.id) + '">' +
      '<span class="row__ico">' + tileSvg(false,
        '<circle cx="12" cy="11" r="6"/><path d="M12 5v12M8 19l4-3 4 3"/>',
        'Helicopter') + '</span>' +
      '<span class="row__main"><span class="row__title">' + esc(h.name) + '</span>' +
      '<span class="row__meta">' + esc(h.maker) + ' · ' + esc(h.role) +
      ' · rotor ' + h.rotor + ' m · ' + esc(h.gear) + '</span></span>' +
      '<span class="chev">&#8250;</span></a>';
  }

  function renderHelis() {
    var html = '<h1 class="pagehead">Helicopters</h1>' +
      '<p class="lede">' + HELI_AIRCRAFT.length + ' types. Helicopter incidents follow ' +
      'different rules than fixed wing \u2014 rotors, the downhill side, ADELT and ' +
      'float bags. Every type page carries ' + HELI_SCENARIOS.length +
      ' helicopter-specific emergency situations plus the shared response card.</p>' +
      '<div class="rows">';
    HELI_AIRCRAFT.forEach(function (h) { html += heliRow(h); });
    html += '</div>' +
      '<div class="draft" role="note"><strong>DRAFT.</strong> Figures tagged ' +
      '<strong>ICAO</strong> or <strong>Airbus GRB</strong> come from those published ' +
      'sources; everything else is an approximate public figure. Verify against type ' +
      'data and SME before operational use. ' +
      'Common-response doctrine is paraphrased from IFTC \u201cFFR \u2014 Incidents ' +
      'involving Helicopters\u201d (2005) and ICAO Heliport Manual context.</div>';
    return html;
  }

  function specRow(k, v) {
    return '<tr><th scope="row">' + esc(k) + '</th><td>' + esc(v) + '</td></tr>';
  }

  /* Ground rescue booklet / ER chart pages for a helicopter type
     (js/data/charts-helicopters.js). Same lightbox as the fixed-wing crash
     chart pages. Types with no located source say so rather than showing an
     empty chart. */
  function heliChartFigure(h) {
    var c = HELICHARTS[h.id];
    var html = '<h2 class="sec">' + esc(c && c.title ? c.title : 'Ground rescue booklet') + '</h2>';
    if (!c || (!c.pages && !c.pending)) return '';
    if (c.pending) {
      return html + '<div class="card card--warn"><p><strong>Awaiting source / SME</strong></p>' +
        '<p>' + esc(c.pending) + '</p></div>';
    }
    html += '<p class="lede">The OEM ground rescue pages for the ' + esc(h.name) +
      '. Tap a page to enlarge it.</p><div class="chartgrid">';
    c.pages.forEach(function (p) {
      html += '<figure class="chart">' +
        '<button class="chart__btn" type="button" data-chart="' + esc(p.src) + '" ' +
        'data-chartlabel="' + esc(p.label) + '" aria-label="Enlarge ground rescue page: ' + esc(p.label) + '">' +
        '<img src="' + esc(p.src) + '" alt="' + esc(p.label) + ' — ' + esc(h.name) +
        '" loading="lazy" decoding="async">' +
        '<span class="chart__zoom" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
        'stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/>' +
        '<path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg></span>' +
        '</button>' +
        '<figcaption class="chart__cap">' + esc(p.label) + '</figcaption>' +
        '</figure>';
    });
    html += '</div>';
    if (c.note) html += '<div class="card card--ref"><p>' + esc(c.note) + '</p></div>';
    html += '<p class="muted srcline">Source: ' + esc(c.credit) +
      (c.source ? ' &middot; <a href="' + esc(c.source) + '" target="_blank" rel="noopener">document</a>' : '') +
      ' &middot; Internal training use only.</p>';
    return html;
  }

  function renderHeli(id) {
    var h = heliById(id);
    if (!h) return notFound();
    var html = '<h1 class="pagehead">' + esc(h.name) + '</h1>' +
      '<p class="lede">' + esc(h.maker) + ' · ' + esc(h.icao) + ' · ' + esc(h.role) + '</p>';

    /* What it looks like — bundled type photograph (Wikimedia Commons, credited). */
    var hp = HELIPHOTOS[h.id];
    if (hp) html += '<h2 class="sec">The helicopter</h2>' + apFigure(hp);

    html += '<h2 class="sec">Emergency situations</h2>' +
      '<p class="lede">' + HELI_SCENARIOS.length + ' helicopter-specific situations. ' +
      'Cards marked <span class="vbadge">TYPE</span> carry wording specific to the ' +
      esc(h.name) + '.</p><div class="rows">';
    heliScenariosOrdered().forEach(function (s) {
      var merged = heliScenarioFor(s, h.id);
      var sev = SEV[s.severity] || SEV.high;
      html += '<a class="row row--scn" href="#/h/' + esc(h.id) + '/s/' + esc(s.id) + '">' +
        '<span class="row__ico ' + sev.cls + '">' + icon(s.icon) + '</span>' +
        '<span class="row__main"><span class="row__title">' + esc(s.title) +
        (merged.isVariant ? ' <span class="vbadge">TYPE</span>' : '') + '</span>' +
        '<span class="row__meta">' + sev.label + '</span></span>' +
        '<span class="chev">&#8250;</span></a>';
    });
    html += '</div>';

    html += HELI.plane(h);

    html += '<table class="spec"><tbody>' +
      specRow('Configuration', h.gear + ' · ' + h.blades + '-blade main rotor · ' + h.tail) +
      specRow('Rotor diameter', h.rotor + ' m (keep-out \u2248 ' + Math.round(h.rotor + 0.5) + ' m)') +
      specRow('Length / height', h.length + ' / ' + h.height) +
      specRow('Max take-off weight', h.mtoW) +
      specRow('Crew + passengers', h.crew + ' + ' + h.pax) +
      specRow('Engines', h.engines) +
      specRow('Fuel', h.fuel.type + ' \u2014 ' + h.fuel.l) +
      specRow('Exits', h.exits) +
      specRow('Battery', h.battery) +
      '</tbody></table>';

    html += '<h2 class="sec">Type hazards</h2><ul class="list">';
    h.hazards.forEach(function (x) { html += '<li>' + esc(x) + '</li>'; });
    html += '</ul>';

    html += '<h2 class="sec">Type notes</h2><ul class="list">';
    h.notes.forEach(function (x) { html += '<li>' + esc(x) + '</li>'; });
    html += '</ul>';

    html += '<h2 class="sec">' + esc(HELI_COMMON.title) + '</h2>' +
      '<p class="lede">' + esc(HELI_COMMON.role) + '</p><ol class="list list--num">';
    HELI_COMMON.lines.forEach(function (x) { html += '<li>' + esc(x) + '</li>'; });
    html += '</ol>';

    html += heliChartFigure(h);

    html += '<p class="srcline">' + esc(h.source) + ' · ' + esc(HELI_COMMON.source) + '</p>' +
      '<p class="muted srcline">Figures tagged <strong>ICAO</strong> are from the ICAO ' +
      'Rescue and Fire Fighting rotorcraft crash-chart data (icao.int/aerodromes/Rescue-Fire); ' +
      '<strong>Airbus GRB</strong> are from the Airbus Helicopters Ground Rescue Booklet. ' +
      'Values without a tag remain approximate public figures — verify before operational use.</p>';
    return html;
  }

  function renderHeliScenario(id, sid) {
    var h = heliById(id);
    if (!h) return notFound();
    var s = heliScenarioById(sid);
    if (!s) return notFound();
    var m = heliScenarioFor(s, h.id);
    appbarTitle.textContent = s.short || s.title;

    var sev = SEV[s.severity] || SEV.high;
    var html = '';
    html += draftBanner(s.title + ' \u2014 helicopter emergency');

    html += '<section class="scn-head">' +
      '<span class="scn-head__ico ' + sev.cls + '">' + icon(s.icon) + '</span>' +
      '<div><h1 class="scn-head__title">' + esc(s.title) + '</h1>' +
      '<div class="scn-head__meta">' + sev.label + ' · for <a href="#/h/' + esc(h.id) + '">' +
      esc(h.name) + '</a>' +
      (m.isVariant ? ' <span class="vbadge">TYPE-SPECIFIC</span>' : '') + '</div></div>' +
      '</section>';

    html += '<p class="scn-summary">' + esc(m.summary) + '</p>';

    html += '<h2 class="sec">Hazards</h2><div class="card card--haz">' + list(m.hazards) + '</div>';
    html += '<h2 class="sec">What you may see</h2><div class="card">' + list(m.signs) + '</div>';
    html += '<h2 class="sec">Immediate actions</h2><div class="card card--act">' + numbered(m.actions) + '</div>';
    html += '<h2 class="sec">Cautions</h2><div class="card card--warn">' + list(m.cautions) + '</div>';

    if (m.source) html += '<p class="muted srcline">' + esc(m.source) + '</p>';

    var all = heliScenariosOrdered();
    var i = all.findIndex(function (x) { return x.id === s.id; });
    var prev = all[i - 1], next = all[i + 1];
    html += '<nav class="scn-nav">';
    html += prev ? '<a class="scn-nav__b" href="#/h/' + esc(h.id) + '/s/' + esc(prev.id) +
      '"><span class="muted">Previous</span><br>' + esc(prev.short || prev.title) + '</a>' : '<span></span>';
    html += next ? '<a class="scn-nav__b scn-nav__b--r" href="#/h/' + esc(h.id) + '/s/' + esc(next.id) +
      '"><span class="muted">Next</span><br>' + esc(next.short || next.title) + '</a>' : '<span></span>';
    html += '</nav>';

    html += '<p><a class="btn" href="#/h/' + esc(h.id) + '">Back to the ' + esc(h.name) +
      ' page</a> &nbsp; <a class="btn" href="#/helis">All helicopters</a></p>';

    return html;
  }

  function renderUav() {
    var html = '<h1 class="pagehead">UAV &amp; drones</h1>' +
      '<p class="lede">Unmanned aircraft incidents are a growing aerodrome hazard. ' +
      'This card is training-level reference \u2014 verify against station SOP and ' +
      'SACAA unmanned-aircraft rules.</p>' +
      '<div class="draft" role="note"><strong>DRAFT.</strong> ' + esc(UAV_NOTE) + '</div>' +
      '<h2 class="sec">Classes by mass</h2>' +
      '<table class="spec"><tbody>';
    UAV_CATS.forEach(function (c) {
      html += '<tr><th scope="row">' + esc(c.name) + '</th><td>' + esc(c.mto) +
        ' \u2014 ' + esc(c.note) + '</td></tr>';
    });
    html += '</tbody></table>' +
      '<h2 class="sec">Hazards</h2><ul class="list">';
    UAV_HAZARDS.forEach(function (x) { html += '<li>' + esc(x) + '</li>'; });
    html += '</ul>' +
      '<h2 class="sec">Actions</h2><ol class="list list--num">';
    UAV_ACTIONS.forEach(function (x) { html += '<li>' + esc(x) + '</li>'; });
    html += '</ol>';
    return html;
  }

  /* One pilot-signal card: the station figure, then the paraphrased description
     and when it is used. Signals flagged heli (helicopter movements) and tech
     (servicing communications) are badged so a crew can scan for the ones that
     belong to their part of the job. */
  function sigCard(s, extra) {
    var fig = s.img
      ? '<img class="sigcard__fig" src="' + esc(s.img) + '" alt="Marshaller giving the ' +
        esc(s.name) + ' signal" loading="lazy" decoding="async">'
      : '<div class="sigcard__fig sigcard__fig--none">Figure to follow \u2014 see the station hand-signal sheet</div>';
    return '<figure class="sigcard' + (extra || '') + '">' + fig +
      '<figcaption><strong class="sigcard__name">' + esc(s.name) + '</strong>' +
      (s.heli ? ' <span class="sigbadge">HELI</span>' : '') +
      (s.tech ? ' <span class="sigbadge sigbadge--tech">SERVICING</span>' : '') +
      '<span class="sigcard__desc">' + esc(s.desc || s.note || '') + '</span>' +
      '<span class="sig-when">' + esc(s.when || '') + '</span>' +
      '</figcaption></figure>';
  }

  function renderSignals() {
    var html = '<h1 class="pagehead">Signals &amp; communications</h1>' +
      '<p class="lede">Two jobs on every incident: talking to the pilot, and ' +
      'talking to the attack crews and drivers on the radio.</p>' +
      '<div class="draft" role="note"><strong>DRAFT.</strong> ' + esc(SIG_CAVEAT) + '</div>';

    /* The six an ARFF crew reaches for most, before the long list. */
    html += '<h2 class="sec">The six that matter most on a live incident</h2>' +
      '<div class="sigprio">';
    SIG_PRIORITY.forEach(function (id) {
      var s = SIG_PILOT.filter(function (x) { return x.id === id; })[0];
      if (!s) return;
      html += '<div class="sigprio__i">' +
        '<img class="sigprio__fig" src="' + esc(s.img) + '" alt="' + esc(s.name) +
        '" loading="lazy" decoding="async">' +
        '<strong>' + esc(s.name) + '</strong><span>' + esc(s.when) + '</span></div>';
    });
    html += '</div>';

    html += '<h2 class="sec">To the pilot \u2014 marshaller hand signals</h2>' +
      '<p class="lede">' + SIG_PILOT.length + ' standard signals. ' +
      'Descriptions are our own paraphrase of the standard signal set \u2014 the ' +
      'figures are from the AM RISK &amp; TRAINING marshalling training library. ' +
      'Badged <span class="sigbadge">HELI</span> signals are for helicopter ' +
      'movement; <span class="sigbadge sigbadge--tech">SERVICING</span> signals are ' +
      'technical/servicing communications.</p>' +
      '<div class="sig-grid">';
    SIG_PILOT.forEach(function (s) { html += sigCard(s); });
    html += '</div>';

    html += '<h2 class="sec">ARFF hand signals \u2014 station sheet</h2>' +
      '<p class="lede">The ARFF crew\u2019s own signals, as held on the station ' +
      'ARFF hand-signal sheet.</p><div class="sig-grid">';
    SIG_ARFF.forEach(function (s) { html += sigCard(s, ' sigcard--arff'); });
    html += '</div>';

    html += '<p class="srcline">' + esc(SIG_SOURCE) + '</p>';

    html += '<h2 class="sec">ATC light-gun signals</h2>' +
      '<table class="spec"><tbody>';
    SIG_LIGHT.forEach(function (s) {
      html += '<tr><th scope="row">' + esc(s.signal) + '</th><td>' + esc(s.toAircraft) +
        ' <span class="muted">(to aircraft)</span> &middot; ' + esc(s.fromArff) +
        ' <span class="muted">(from ARFF)</span></td></tr>';
    });
    html += '</tbody></table>';

    html += '<h2 class="sec">ATC light-gun signals</h2>' +
      '<table class="spec"><tbody>';
    SIG_LIGHT.forEach(function (s) {
      html += '<tr><th scope="row">' + esc(s.signal) + '</th><td>' + esc(s.toAircraft) +
        ' <span class="muted">(to aircraft)</span> &middot; ' + esc(s.fromArff) +
        ' <span class="muted">(from ARFF)</span></td></tr>';
    });
    html += '</tbody></table>';

    html += '<h2 class="sec">On the radio \u2014 attacking the fire</h2>' +
      '<p class="lede">' + esc(SIG_RADIO.lead) + '</p><ol class="list list--num">';
    SIG_RADIO.order.forEach(function (x) { html += '<li>' + esc(x) + '</li>'; });
    html += '</ol>' +
      '<table class="spec"><tbody>' +
      '<tr><th scope="col">Order</th><th scope="col">Means</th></tr>';
    SIG_RADIO.phrases.forEach(function (p) {
      html += '<tr><td>' + esc(p.say) + '</td><td>' + esc(p.means) + '</td></tr>';
    });
    html += '</tbody></table><p class="srcline">' + esc(SIG_RADIO.source) + '</p>';
    return html;
  }

  /* ── render dispatch ───────────────────────────────────────────────── */

  var lastSeg = null;

  function render() {
    var seg = parseHash();
    var path = seg.join('/');
    window.scrollTo(0, 0);

    var html = '';
    backBtn.hidden = (seg.length === 0);
    starBtn.hidden = true;

    if (seg.length === 0) {
      appbarTitle.textContent = 'Crash Chart';
      html = renderHome();
    } else if (seg[0] === 'types' && seg.length === 1) {
      appbarTitle.textContent = 'Aircraft types';
      html = renderTypes();
    } else if (seg[0] === 'situations' && seg.length === 1) {
      appbarTitle.textContent = 'Emergency situations';
      html = renderSituations();
    } else if (seg[0] === 'situations' && seg[1] && seg.length === 2) {
      html = renderSituationTypes(seg[1]);
    } else if (seg[0] === 'charts' && seg.length === 1) {
      appbarTitle.textContent = 'Crash charts';
      html = renderCharts();
    } else if (seg[0] === 'charts' && seg[1] && seg.length === 2) {
      html = renderChart(seg[1]);
    } else if (seg[0] === 'm' && seg[1]) {
      html = renderMaker(decodeURIComponent(seg[1]));
    } else if (seg[0] === 'a' && seg[1]) {
      if (seg[2] === 's' && seg[3]) html = renderScenario(seg[1], seg[3]);
      else if (seg[2] === 'f') html = renderAircraft(seg[1], 'f');
      else html = renderAircraft(seg[1], 'scenarios');
    } else if (seg[0] === 'cargo') {
      appbarTitle.textContent = 'Cargo & freighters';
      html = renderCargo();
    } else if (seg[0] === 'helis') {
      appbarTitle.textContent = 'Helicopters';
      html = renderHelis();
    } else if (seg[0] === 'h' && seg[1] && seg[2] === 's' && seg[3]) {
      var heliSc = heliById(seg[1]);
      appbarTitle.textContent = heliSc ? (heliSc.name + ' \u2014 emergency') : 'Helicopter';
      html = renderHeliScenario(seg[1], seg[3]);
    } else if (seg[0] === 'h' && seg[1]) {
      var heli = heliById(seg[1]);
      appbarTitle.textContent = heli ? heli.name : 'Helicopter';
      html = renderHeli(seg[1]);
    } else if (seg[0] === 'uav') {
      appbarTitle.textContent = 'UAV & drones';
      html = renderUav();
    } else if (seg[0] === 'signals') {
      appbarTitle.textContent = 'Signals & comms';
      html = renderSignals();
    } else if (seg[0] === 'saved') {
      appbarTitle.textContent = 'Saved';
      html = renderSaved();
    } else if (seg[0] === 'about') {
      appbarTitle.textContent = 'About';
      html = renderAbout();
    } else {
      html = notFound();
    }

    view.innerHTML = html;
    view.className = 'view';
    highlightTab();
    wire();
  }

  function highlightTab() {
    var seg = parseHash();
    var active = seg[0] === 'a' ? '' : seg[0] || 'home';
    tabbar.querySelectorAll('a').forEach(function (a) {
      a.classList.toggle('on', a.dataset.nav === active);
    });
  }

  /* ── event wiring (delegated, re-bound each render) ────────────────── */

  /* Attach the tap handler to every door/overwing marker inside a scope.
     Called on each render and again whenever the art is regenerated. */
  function bindHotspots(root) {
    root.querySelectorAll('[data-hotspot]').forEach(function (h) {
      h.classList.add('hotspot');
      h.addEventListener('click', function () {
        var out = document.getElementById('hotspotOut');
        if (!out) return;
        var side = h.dataset.side === 'L' ? 'left' : 'right';
        var kind = h.dataset.hotspot === 'overwing' ? 'Overwing exit' : 'Floor-level door';
        var st = h.dataset.station ? ' ~' + h.dataset.station + ' m aft of nose' : '';
        out.hidden = false;
        out.innerHTML = '<strong>' + kind + '</strong> · ' + side + ' side' + st;
      });
    });
  }

  function wire() {
    var search = document.getElementById('typeSearch');
    if (search) {
      search.addEventListener('input', function () {
        var q = search.value.trim().toLowerCase();
        var box = document.getElementById('searchResults');
        if (!q) { box.innerHTML = ''; return; }
        var hits = AIRCRAFT.filter(function (a) {
          return (a.name + ' ' + a.icao + ' ' + a.maker + ' ' + a.family).toLowerCase().indexOf(q) !== -1;
        });
        box.innerHTML = hits.length
          ? '<h2 class="sec">Results</h2><div class="rows">' + hits.map(typeRow).join('') + '</div>'
          : '<div class="empty">No type matches \u201c' + esc(q) + '\u201d.</div>';
      });
    }

    /* Art plan/side toggle. */
    view.querySelectorAll('.arttoggle__b').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = aircraftById(parseHash()[1]);
        if (!a) return;
        view.querySelectorAll('.arttoggle__b').forEach(function (x) { x.classList.toggle('on', x === b); });
        var box = document.getElementById('artbox');
        box.innerHTML = b.dataset.art === 'side'
          ? ART.sideSVG(a, { hotspots: true })
          : ART.planSVG(a, { hotspots: true });
        var out = document.getElementById('hotspotOut');
        if (out) { out.hidden = true; out.innerHTML = ''; }
        /* The regenerated art is new DOM, so its markers must be re-bound. */
        bindHotspots(box);
      });
    });

    /* Hotspots: tap a door or exit marker. */
    bindHotspots(view);

    /* Hazard photographs: tap to enlarge. */
    view.querySelectorAll('[data-photo]').forEach(function (b) {
      b.addEventListener('click', function () { openPhoto(b.dataset.photo); });
    });

    /* Crash-chart pages: tap to enlarge. */
    view.querySelectorAll('[data-chart]').forEach(function (b) {
      b.addEventListener('click', function () { openChart(b.dataset.chart, b.dataset.chartlabel); });
    });

    /* Aircraft photographs: tap to enlarge. */
    view.querySelectorAll('[data-aiphot]').forEach(function (b) {
      b.addEventListener('click', function () {
        openAircraftPhoto(b.dataset.aiphot, b.dataset.aicap, b.dataset.aicred, b.dataset.ailic);
      });
    });
    
    /* Incident photographs: tap to enlarge. */
    view.querySelectorAll('[data-incident]').forEach(function (b) {
      b.addEventListener('click', function () {
        openIncidentPhoto(b.dataset.incident, b.dataset.incidentcap, b.dataset.incidentcred, b.dataset.incidentlic);
      });
    });
    
    /* Home tiles: smooth-scroll to in-page sections. */
    view.querySelectorAll('[data-scroll]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        var t = document.querySelector(b.dataset.scroll);
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    /* Copy summary. */
    var copyBtn = view.querySelector('[data-copy]');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var a = aircraftById(copyBtn.dataset.copy);
        if (!a) return;
        var txt = a.name + ' — ' + a.specs.paxMax + ' pax, ' + a.engines.count + '× ' +
          a.engines.type + ', fuel ' + a.fuel.litres + ' L, ' + a.dims.lengthM + ' m long, ' +
          a.dims.spanM + ' m span, ' + a.exits.total + ' exits, ICAO Cat ' + a.arff.icaoCat +
          ', FAA ' + a.arff.faaIndex + '. (DRAFT — not an approved SOP.)';
        copyText(txt, copyBtn);
      });
    }

    /* About actions. */
    var ex = document.getElementById('aboutExport');
    if (ex) ex.addEventListener('click', function () {
      var blob = new Blob([STORE.exportJSON()], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var dl = document.createElement('a');
      dl.href = url; dl.download = 'amrisk-crashchart-data.json';
      document.body.appendChild(dl); dl.click(); dl.remove();
      URL.revokeObjectURL(url);
      msg('Exported.');
    });
    var im = document.getElementById('aboutImport');
    if (im) im.addEventListener('click', function () {
      var inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'application/json,.json';
      inp.addEventListener('change', function () {
        var f = inp.files && inp.files[0];
        if (!f) return;
        var r = new FileReader();
        r.onload = function () { msg(STORE.importJSON(String(r.result)) ? 'Imported.' : 'That file was not recognised.'); };
        r.readAsText(f);
      });
      inp.click();
    });
    var cl = document.getElementById('aboutClear');
    if (cl) cl.addEventListener('click', function () {
      if (confirm('Clear saved types and recently viewed on this device?')) { STORE.clear(); msg('Cleared.'); }
    });
  }

  function msg(t) {
    var m = document.getElementById('aboutMsg');
    if (m) m.textContent = t;
  }

  function copyText(text, btn) {
    function done() { var o = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = o; }, 1400); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      ta.remove();
    }
  }

  /* ── first-run draft notice ────────────────────────────────────────── */

  function maybeNotice() {
    if (STORE.disclaimerSeen()) return;
    var d = document.createElement('div');
    d.className = 'modal';
    d.innerHTML = '<div class="modal__box" role="dialog" aria-modal="true" aria-labelledby="mt">' +
      '<img class="modal__mark" src="assets/logo.png" alt="">' +
      '<h2 id="mt">Training reference — not an approved SOP</h2>' +
      '<p>This chart is built for realistic scenario training and pre-planning. ' +
      'Its dimensions and technical figures come from manufacturer documents, but ' +
      '<strong>every scenario card is draft content awaiting review by a qualified ARFF ' +
      'instructor.</strong></p>' +
      '<p>Do not treat anything here as authority on the fireground. Use it to train, ' +
      'to brief, and to ask better questions of your own SOPs.</p>' +
      '<button class="btn btn--wide" id="mtOk">I understand</button>' +
      '</div>';
    document.body.appendChild(d);
    d.querySelector('#mtOk').addEventListener('click', function () {
      STORE.setDisclaimerSeen(true);
      d.remove();
    });
  }

  /* ── boot ──────────────────────────────────────────────────────────── */

  backBtn.addEventListener('click', function () { history.back(); });

  document.getElementById('navStar').addEventListener('click', function () {
    var id = this.dataset.star;
    if (!id) return;
    var on = STORE.toggleBookmark(id);
    this.classList.toggle('on', on);
  });

  window.addEventListener('hashchange', render);
  render();
  maybeNotice();
})(window);
