/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   HAZARD DIAGRAMS (original artwork)
   -------------------------------------------------------------------------
   Vector figures drawn for this chart. They are deliberately NOT copies of
   any manufacturer's crash chart: the wheel/brake figure shows the standard
   fore/aft 45-degree approach and the marked tire and rim hazard areas as
   described in public ARFF guidance; the hazard-zone figure is a schematic
   index to the per-type reference table in js/data/arff-ref.js.

   The aircraft outline in the zone figure is generated from the type's own
   published dimensions, so a longer airframe draws longer.

   Classic script, `var` on window, no dependencies, no network.
   ========================================================================= */

(function (global) {
  'use strict';

  var INK = '#0B1A2E';
  var HULL = '#E9EDF3';
  var EDGE = '#7C8DA6';
  var ACCENT = '#2BC8FF';
  var WARN = '#E8541E';
  var DANGER = '#8E2A12';
  var SAFE = '#35C07A';
  var GOLD = '#C9924F';
  var MUTED = '#9FB0C6';

  var UID = 0;

  function n(v) { return Math.round(v * 10) / 10; }

  function text(x, y, s, fill, size, anchor, weight) {
    return '<text x="' + n(x) + '" y="' + n(y) + '" font-size="' + (size || 9) +
      '" fill="' + (fill || MUTED) + '" text-anchor="' + (anchor || 'start') +
      '" font-weight="' + (weight || '400') + '" font-family="inherit">' + s + '</text>';
  }

  function defs(u) {
    return '<defs>' +
      '<marker id="' + u + 'a" markerWidth="9" markerHeight="9" refX="7.5" refY="3" orient="auto">' +
        '<path d="M0,0 L7.5,3 L0,6 z" fill="' + SAFE + '"/></marker>' +
      '<marker id="' + u + 'b" markerWidth="9" markerHeight="9" refX="7.5" refY="3" orient="auto">' +
        '<path d="M0,0 L7.5,3 L0,6 z" fill="' + WARN + '"/></marker>' +
      '</defs>';
  }

  /* ── Wheel / brake overheat: danger areas and safe approach ─────────── */

  function wheelBrakeSVG(ac) {
    UID++;
    var u = 'hzw' + UID;
    var cx = 180, cy = 112;
    var tl = 132, th = 50;   /* tire hazard cone: length, half-height */
    var rl = 64, rh = 22;    /* rim hazard cone: smaller, hotter */
    var p = [];

    p.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 246" ' +
      'class="hz-svg" role="img" aria-label="Wheel and brake hazard areas, ' +
      'with the safe approach path fore and aft of the wheel">');
    p.push(defs(u));

    /* tire hazard areas — the large cones fragments fly down */
    p.push('<polygon points="' + (cx + 15) + ',' + cy + ' ' + (cx + tl) + ',' + (cy - th) + ' ' +
      (cx + tl) + ',' + (cy + th) + '" fill="' + WARN + '" fill-opacity="0.14" ' +
      'stroke="' + WARN + '" stroke-opacity="0.7" stroke-width="1"/>');
    p.push('<polygon points="' + (cx - 15) + ',' + cy + ' ' + (cx - tl) + ',' + (cy - th) + ' ' +
      (cx - tl) + ',' + (cy + th) + '" fill="' + WARN + '" fill-opacity="0.14" ' +
      'stroke="' + WARN + '" stroke-opacity="0.7" stroke-width="1"/>');

    /* rim hazard areas — tighter and more lethal */
    p.push('<polygon points="' + (cx + 15) + ',' + cy + ' ' + (cx + rl) + ',' + (cy - rh) + ' ' +
      (cx + rl) + ',' + (cy + rh) + '" fill="' + DANGER + '" fill-opacity="0.5" ' +
      'stroke="' + DANGER + '" stroke-width="1"/>');
    p.push('<polygon points="' + (cx - 15) + ',' + cy + ' ' + (cx - rl) + ',' + (cy - rh) + ' ' +
      (cx - rl) + ',' + (cy + rh) + '" fill="' + DANGER + '" fill-opacity="0.5" ' +
      'stroke="' + DANGER + '" stroke-width="1"/>');

    /* wheel plane — the centreline trace of the wheel disc */
    p.push('<line x1="14" y1="' + cy + '" x2="346" y2="' + cy + '" stroke="' + EDGE +
      '" stroke-width="1" stroke-dasharray="5 5"/>');

    /* the wheel, seen from above: a narrow fore/aft band */
    p.push('<rect x="' + (cx - 15) + '" y="' + (cy - 8) + '" width="30" height="16" rx="6" ' +
      'fill="' + INK + '" stroke="' + HULL + '" stroke-width="1.4"/>');
    for (var i = -3; i <= 3; i++) {
      p.push('<line x1="' + (cx + i * 4) + '" y1="' + (cy - 7) + '" x2="' + (cx + i * 4) +
        '" y2="' + (cy + 7) + '" stroke="' + HULL + '" stroke-opacity="0.35" stroke-width="0.6"/>');
    }

    /* the safe approach: fore and aft, at 45 degrees to the wheel plane,
       ending clear of the cones at the tire shoulder. */
    p.push('<line x1="285" y1="18" x2="200" y2="103" stroke="' + SAFE +
      '" stroke-width="2.6" marker-end="url(#' + u + 'a)"/>');
    p.push('<line x1="84" y1="197" x2="160" y2="121" stroke="' + SAFE +
      '" stroke-width="2.6" marker-end="url(#' + u + 'a)"/>');

    /* the unsafe direction: straight down the wheel plane */
    p.push('<line x1="' + (cx + 22) + '" y1="86" x2="' + (cx + 158) +
      '" y2="86" stroke="' + WARN + '" stroke-width="1.6" ' +
      'stroke-dasharray="3 3" marker-end="url(#' + u + 'b)"/>');
    p.push('<line x1="' + (cx - 22) + '" y1="138" x2="' + (cx - 158) +
      '" y2="138" stroke="' + WARN + '" stroke-width="1.6" ' +
      'stroke-dasharray="3 3" marker-end="url(#' + u + 'b)"/>');

    /* captions inside the figure */
    p.push(text(344, 12, 'NOSE &#8594;', ACCENT, 10, 'end', '700'));
    p.push(text(20, cy - 5, 'wheel plane', MUTED, 8, 'start', '400'));
    p.push(text(326, 48, 'TIRE HAZARD AREA', WARN, 8.5, 'end', '700'));
    p.push(text(326, 59, 'fragments fly fore / aft', MUTED, 7.5, 'end', '400'));
    p.push(text(20, cy + 68, 'RIM HAZARD AREA', DANGER, 8.5, 'start', '700'));
    p.push(text(20, cy + 78, 'a rim burst can kill', MUTED, 7.5, 'start', '400'));
    p.push(text(250, 44, 'APPROACH ~45&#176;', SAFE, 9, 'start', '700'));
    p.push(text(120, 192, 'APPROACH ~45&#176;', SAFE, 9, 'start', '700'));

    /* legend */
    p.push('<rect x="14" y="214" width="332" height="24" rx="5" fill="' + INK +
      '" fill-opacity="0.5" stroke="' + EDGE + '" stroke-opacity="0.4"/>');
    p.push('<line x1="24" y1="226" x2="46" y2="226" stroke="' + SAFE + '" stroke-width="2.6"/>');
    p.push(text(52, 229, 'approach at ~45&#176;', SAFE, 8, 'start', '600'));
    p.push('<rect x="150" y="220" width="12" height="12" fill="' + WARN + '" fill-opacity="0.25" stroke="' + WARN + '"/>');
    p.push(text(168, 229, 'tire hazard area', MUTED, 8, 'start', '400'));
    p.push('<rect x="262" y="220" width="12" height="12" fill="' + DANGER + '" fill-opacity="0.6" stroke="' + DANGER + '"/>');
    p.push(text(280, 229, 'rim hazard area', MUTED, 8, 'start', '400'));

    p.push('</svg>');
    return p.join('');
  }

  /* ── Hazard-zone schematic index ────────────────────────────────────── */

  var ZONES = [
    { f: 0.93, y: 0,    key: '1', label: 'Battery, avionics & oxygen (flight deck / forward bay)' },
    { f: 0.70, y: 0,    key: '2', label: 'Cabin oxygen & portable bottles (as stowed)' },
    { f: 0.46, y: 0,    key: '3', label: 'Wing & centre fuel tanks' },
    { f: 0.46, y: 1,    key: '4', label: 'Hydraulics, accumulators & brakes (wheel wells)' },
    { f: 0.52, y: -1,   key: '5', label: 'Engine oil & fuel lines (nacelles)' },
    { f: 0.07, y: 0,    key: '6', label: 'APU & tail cone' }
  ];

  function zonesSVG(ac) {
    var L = ac.dims.lengthM, W = ac.dims.widthM, span = ac.dims.spanM;
    var vw = 340, vh = 220, pad = 18;
    var x0 = pad, x1 = vw - pad;
    var sx = (x1 - x0) / L;
    var cy = 104;
    var bodyH = Math.max(9, Math.min(W * sx, 34));
    var semi = Math.max(26, Math.min((span / 2) * sx, 76));
    var wingX = x0 + 0.45 * (x1 - x0);
    var p = [];

    p.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + vw + ' ' + vh +
      '" class="hz-svg hz-svg--zones" role="img" aria-label="Schematic hazard-zone ' +
      'index for the ' + ac.name + '">');

    /* tailplane */
    var tx = x0 + 0.08 * (x1 - x0);
    p.push('<polygon points="' + n(tx + 6) + ',' + n(cy - bodyH * 0.4) + ' ' +
      n(tx - 10) + ',' + n(cy - semi * 0.42) + ' ' + n(tx - 16) + ',' + n(cy - semi * 0.42) + ' ' +
      n(tx - 6) + ',' + n(cy - bodyH * 0.4) + '" fill="' + HULL + '" stroke="' + EDGE + '" stroke-width="0.6"/>');
    p.push('<polygon points="' + n(tx + 6) + ',' + n(cy + bodyH * 0.4) + ' ' +
      n(tx - 10) + ',' + n(cy + semi * 0.42) + ' ' + n(tx - 16) + ',' + n(cy + semi * 0.42) + ' ' +
      n(tx - 6) + ',' + n(cy + bodyH * 0.4) + '" fill="' + HULL + '" stroke="' + EDGE + '" stroke-width="0.6"/>');

    /* wings (swept trapezoid, mirrored) */
    [1, -1].forEach(function (side) {
      var leR = wingX + 0.10 * (x1 - x0);
      var teR = wingX - 0.09 * (x1 - x0);
      var tip = 0.30 * (x1 - x0);
      p.push('<polygon points="' + n(leR) + ',' + n(cy + side * bodyH * 0.4) + ' ' +
        n(leR - tip) + ',' + n(cy + side * semi) + ' ' +
        n(teR - tip) + ',' + n(cy + side * semi) + ' ' +
        n(teR) + ',' + n(cy + side * bodyH * 0.4) + '" fill="' + HULL + '" ' +
        'stroke="' + EDGE + '" stroke-width="0.6" fill-opacity="0.9"/>');
    });

    /* fuselage */
    p.push('<rect x="' + n(x0) + '" y="' + n(cy - bodyH / 2) + '" width="' + n(x1 - x0) +
      '" height="' + n(bodyH) + '" rx="' + n(bodyH / 2) + '" fill="' + HULL + '" ' +
      'stroke="' + EDGE + '" stroke-width="0.7"/>');

    /* pins */
    ZONES.forEach(function (z) {
      var px = x0 + z.f * (x1 - x0);
      var py = cy + z.y * (z.y === 0 ? 0 : (semi * 0.66));
      if (z.y !== 0) {
        p.push('<line x1="' + n(px) + '" y1="' + n(cy + (z.y > 0 ? bodyH * 0.5 : -bodyH * 0.5)) +
          '" x2="' + n(px) + '" y2="' + n(py) + '" stroke="' + GOLD +
          '" stroke-width="0.8" stroke-dasharray="2 2"/>');
      }
      p.push('<circle cx="' + n(px) + '" cy="' + n(py) + '" r="7.5" fill="' + INK +
        '" stroke="' + GOLD + '" stroke-width="1.2"/>');
      p.push(text(px, py + 3.2, z.key, GOLD, 9, 'middle', '700'));
    });

    p.push(text(24, 16, 'Schematic only &#8212; not to scale. Read the per-type reference below.', MUTED, 8, 'start', '400'));
    p.push(text(vw - 24, 16, 'NOSE &#8594;', ACCENT, 9.5, 'end', '700'));
    p.push('</svg>');

    /* legend as an accessible list beside/under the figure */
    var items = '<ol class="hz-legend">';
    ZONES.forEach(function (z) {
      items += '<li><span class="hz-legend__k">' + z.key + '</span>' + z.label + '</li>';
    });
    items += '</ol>';
    return p.join('') + items;
  }

  global.ARFF_HAZARD = {
    wheelBrakeSVG: wheelBrakeSVG,
    zonesSVG: zonesSVG
  };
})(window);
