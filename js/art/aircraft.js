/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   PARAMETRIC AIRCRAFT ART
   -------------------------------------------------------------------------
   Draws plan and side schematics from the aircraft's own dimensions, so the
   picture is a scaled likeness rather than a stock drawing. A 747 really is
   drawn longer and wider than a 737; an ATR really is drawn high-wing with
   propeller discs.

   Why parametric instead of photographs
   -------------------------------------
   Manufacturer photographs cannot be licensed for redistribution, and a
   schematic can carry exit lettering, door stations and tap targets that a
   photo cannot. Every drawing below is generated from the numbers in
   js/data/aircraft.js, so when a dimension is corrected the art corrects
   with it.

   Coordinate system
   -----------------
   Metres, with the NOSE TO THE RIGHT. x = 0 at the tail, x = lengthM at the
   nose. y = 0 on the centreline; the aircraft's LEFT is negative y (screen
   up) and its RIGHT is positive y (screen down). The SVG viewBox is grown a
   little past the extremities so nothing clips.
   ========================================================================= */

(function (global) {
  'use strict';

  var INK = '#0B1A2E';
  var HULL = '#E9EDF3';
  var HULL_EDGE = '#7C8DA6';
  var ACCENT = '#0A78D8';
  var WARN = '#D9480F';
  var GOLD = '#C9924F';

  /** Per-family wing / engine / tail proportions. Fractions of length. */
  var FAMILY = {
    narrowTwin: {
      wingPos: 0.47, sweepDeg: 25, rootChord: 0.165, tipChord: 0.045,
      engines: 'underwing2', wingMount: 'low', tail: 'conventional'
    },
    wideTwin: {
      wingPos: 0.45, sweepDeg: 30, rootChord: 0.21, tipChord: 0.05,
      engines: 'underwing2', wingMount: 'low', tail: 'conventional'
    },
    fourEngine: {
      wingPos: 0.43, sweepDeg: 34, rootChord: 0.23, tipChord: 0.05,
      engines: 'underwing4', wingMount: 'low', tail: 'conventional'
    },
    doubleDeck: {
      wingPos: 0.45, sweepDeg: 32, rootChord: 0.23, tipChord: 0.055,
      engines: 'underwing4', wingMount: 'low', tail: 'conventional'
    },
    regionalJet: {
      wingPos: 0.47, sweepDeg: 23, rootChord: 0.21, tipChord: 0.06,
      engines: 'rearFuselage2', wingMount: 'low', tail: 'tTail'
    },
    turboprop: {
      wingPos: 0.46, sweepDeg: 2, rootChord: 0.23, tipChord: 0.15,
      engines: 'props2', wingMount: 'high', tail: 'conventional'
    }
  };

  function num(v, fallback) { return (typeof v === 'number' && isFinite(v)) ? v : fallback; }

  /** Round to 2dp for compact path data. */
  function r2(v) { return Math.round(v * 100) / 100; }

  /**
   * Work out where the floor-level doors sit along the fuselage.
   * Real station data where the manufacturer publishes it, evenly spaced
   * otherwise. Returns an array of { stationM, side }.
   */
  function doorStations(ac) {
    var L = ac.dims.lengthM;
    var floorDoors = Math.max(2, (ac.exits.total || 8) - (ac.exits.overwing || 0));

    if (ac.exits.doors && ac.exits.doors.length) {
      var out = [];
      ac.exits.doors.forEach(function (d) {
        out.push({ n: d.n, stationM: d.stationM, side: 'L' });
        out.push({ n: d.n, stationM: d.stationM, side: 'R' });
      });
      return out;
    }

    /* Realistic station sets for the common pair counts, derived from where
       these doors actually sit: a single pair is always forward (regional
       jets), a pair at each end for narrowbodies, and an even spread for the
       long widebody cabins. */
    var pairs = Math.max(1, Math.round(floorDoors / 2));
    var fracs;
    if (pairs === 1) fracs = [0.14];
    else if (pairs === 2) fracs = [0.13, 0.82];
    else {
      fracs = [];
      for (var j = 0; j < pairs; j++) fracs.push(0.10 + (0.80 * j) / (pairs - 1));
    }

    var out2 = [];
    fracs.forEach(function (f, i) {
      var s = L * f;
      out2.push({ n: i + 1, stationM: s, side: 'L' });
      out2.push({ n: i + 1, stationM: s, side: 'R' });
    });
    return out2;
  }

  /** Wing plan polygon for one side (+1 right / -1 left). */
  function wingPoly(ac, fam, side) {
    var L = ac.dims.lengthM;
    var span = ac.dims.spanM;
    var semi = span / 2;
    var rootX = L * fam.wingPos;
    var rootChord = L * fam.rootChord;
    var tipChord = L * fam.tipChord;
    var sweep = Math.tan(fam.sweepDeg * Math.PI / 180) * semi; /* x shift at tip */
    var yRoot = side * (ac.dims.widthM * 0.2);
    var yTip = side * semi;

    /* Leading edge from root to tip sweeps back; trailing edge roughly
       parallel with a slight forward taper. */
    var leRootX = rootX + rootChord * 0.5;
    var leTipX = leRootX - sweep;
    var teRootX = rootX - rootChord * 0.5;
    var teTipX = leTipX - tipChord;
    return [
      [leRootX, yRoot],
      [leTipX, yTip],
      [teTipX, yTip],
      [teRootX, yRoot]
    ];
  }

  function polyPoints(pts) {
    return pts.map(function (p) { return r2(p[0]) + ',' + r2(p[1]); }).join(' ');
  }

  /** One under-wing nacelle, drawn as a rounded capsule aligned with the wing. */
  function nacelle(ac, fam, side, frac) {
    var L = ac.dims.lengthM;
    var span = ac.dims.spanM;
    var semi = span / 2;
    var rootX = L * fam.wingPos;
    var rootChord = L * fam.rootChord;
    var tipChord = L * fam.tipChord;
    var sweep = Math.tan(fam.sweepDeg * Math.PI / 180) * semi;
    var y = side * semi * frac;
    var t = frac; /* 0 root, 1 tip */
    var leX = rootX + rootChord * 0.5 - sweep * t;
    var chord = rootChord + (tipChord - rootChord) * t;
    var len = Math.min(chord * 1.5, L * 0.11);
    var width = Math.min(len * 0.42, ac.dims.widthM * 0.95);
    /* Sit the nacelle so its rear overlaps the wing leading edge — a real
       under-wing engine protrudes ahead of the LE, it does not float free. */
    var cx = leX + len * 0.18;
    return { cx: cx, cy: y, len: len, width: width, angle: -side * fam.sweepDeg * 0.5 };
  }

  function engineNacelles(ac, fam) {
    var out = [];
    if (fam.engines === 'underwing2') {
      out.push(nacelle(ac, fam, -1, 0.34));
      out.push(nacelle(ac, fam, 1, 0.34));
    } else if (fam.engines === 'underwing4') {
      out.push(nacelle(ac, fam, -1, 0.26));
      out.push(nacelle(ac, fam, 1, 0.26));
      out.push(nacelle(ac, fam, -1, 0.54));
      out.push(nacelle(ac, fam, 1, 0.54));
    }
    return out;
  }

  /** Two engines on the rear fuselage — CRJ, E-Jet, Fokker 100.
     The tail is at x = 0 and the nose at x = L, so rear-mounted engines sit
     AFT of the wing, around 0.30L, not ahead of it. */
  function rearPods(ac) {
    var L = ac.dims.lengthM, W = ac.dims.widthM;
    var len = L * 0.14;
    var width = Math.max(W * 0.55, L * 0.038);
    var cx = L * 0.30;
    var cy = W * 0.5 + width * 0.5;
    return [
      { cx: cx, cy: -cy, len: len, width: width },
      { cx: cx, cy: cy, len: len, width: width }
    ];
  }

  /** Turboprop powerplants: a nacelle on the wing with a propeller disc ahead. */
  function propAssemblies(ac, fam) {
    var L = ac.dims.lengthM, semi = ac.dims.spanM / 2;
    var cx = L * fam.wingPos + L * 0.045;
    /* Disc radius from the real propeller diameter (ATR 72 ≈ 3.9 m), not
       from fuselage length, which would make it absurdly large. */
    var disk = Math.min(L * 0.075, ac.dims.spanM * 0.072);
    var out = [];
    [-1, 1].forEach(function (side) {
      out.push({ cx: cx, cy: side * semi * 0.30, disk: disk });
    });
    return out;
  }

  /* ── Plan view ───────────────────────────────────────────────────────── */

  function planSVG(ac, opts) {
    opts = opts || {};
    var hotspots = opts.hotspots !== false;
    var fam = FAMILY[ac.artKey] || FAMILY.narrowTwin;
    var L = ac.dims.lengthM;
    var span = ac.dims.spanM;
    var W = ac.dims.widthM;
    var pad = Math.max(3, L * 0.06);
    var semi = span / 2;

    var minX = -pad, maxX = L + pad;
    var minY = -semi - pad, maxY = semi + pad;
    var vbW = maxX - minX, vbH = maxY - minY;

    var parts = [];
    parts.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
      r2(minX) + ' ' + r2(minY) + ' ' + r2(vbW) + ' ' + r2(vbH) +
      '" class="ac-plan" role="img" aria-label="' + ac.name + ' plan view">');

    /* Horizontal stabiliser. Roots sit on the centreline and are covered by
       the fuselage, which is drawn afterwards. Anchoring them at the full
       fuselage half-width would leave them floating off the tapered tail. */
    var hsX = L * 0.085;
    var hsSpan = span * 0.34;
    var hsChord = L * 0.07;
    parts.push('<polygon points="' +
      polyPoints([
        [hsX + hsChord * 0.5, -W * 0.08],
        [hsX - hsChord * 0.3, -hsSpan / 2],
        [hsX - hsChord * 0.7, -hsSpan / 2],
        [hsX - hsChord * 0.5, -W * 0.08]
      ]) + '" fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.35"/>');
    parts.push('<polygon points="' +
      polyPoints([
        [hsX + hsChord * 0.5, W * 0.08],
        [hsX - hsChord * 0.3, hsSpan / 2],
        [hsX - hsChord * 0.7, hsSpan / 2],
        [hsX - hsChord * 0.5, W * 0.08]
      ]) + '" fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.35"/>');

    /* Wings. */
    [-1, 1].forEach(function (side) {
      parts.push('<polygon points="' + polyPoints(wingPoly(ac, fam, side)) +
        '" fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.4"/>');
    });

    /* Engines. Three families, three mountings. */
    if (fam.engines === 'rearFuselage2') {
      rearPods(ac).forEach(function (n) {
        parts.push('<rect x="' + r2(n.cx - n.len / 2) + '" y="' + r2(n.cy - n.width / 2) +
          '" width="' + r2(n.len) + '" height="' + r2(n.width) +
          '" rx="' + r2(n.width / 2) + '" fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.35"/>' +
          '<circle cx="' + r2(n.cx + n.len / 2 - n.width * 0.3) + '" cy="' + r2(n.cy) +
          '" r="' + r2(n.width * 0.38) + '" fill="none" stroke="' + ACCENT + '" stroke-width="0.4"/>');
      });
    } else if (fam.engines === 'props2') {
      propAssemblies(ac, fam).forEach(function (p) {
        /* Nacelle on the wing... */
        parts.push('<rect x="' + r2(p.cx - p.disk * 0.35) + '" y="' + r2(p.cy - p.disk * 0.34) +
          '" width="' + r2(p.disk * 1.2) + '" height="' + r2(p.disk * 0.68) +
          '" rx="' + r2(p.disk * 0.3) + '" fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.35"/>');
        /* ...and the propeller disc ahead of it. */
        parts.push('<circle cx="' + r2(p.cx) + '" cy="' + r2(p.cy) + '" r="' + r2(p.disk) +
          '" fill="rgba(233,237,243,.4)" stroke="' + HULL_EDGE + '" stroke-width="0.4"/>');
        [0, 60, 120].forEach(function (deg) {
          var a = deg * Math.PI / 180;
          parts.push('<line x1="' + r2(p.cx - Math.cos(a) * p.disk) + '" y1="' + r2(p.cy - Math.sin(a) * p.disk) +
            '" x2="' + r2(p.cx + Math.cos(a) * p.disk) + '" y2="' + r2(p.cy + Math.sin(a) * p.disk) +
            '" stroke="' + HULL_EDGE + '" stroke-width="0.3"/>');
        });
        parts.push('<circle cx="' + r2(p.cx) + '" cy="' + r2(p.cy) + '" r="' + r2(p.disk * 0.16) +
          '" fill="' + INK + '"/>');
      });
    } else {
      engineNacelles(ac, fam).forEach(function (n) {
        parts.push('<g transform="rotate(' + r2(-n.angle) + ' ' + r2(n.cx) + ' ' + r2(n.cy) + ')">' +
          '<rect x="' + r2(n.cx - n.len / 2) + '" y="' + r2(n.cy - n.width / 2) +
          '" width="' + r2(n.len) + '" height="' + r2(n.width) +
          '" rx="' + r2(n.width / 2) + '" fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.35"/>' +
          '<circle cx="' + r2(n.cx + n.len / 2) + '" cy="' + r2(n.cy) + '" r="' +
          r2(n.width * 0.42) + '" fill="none" stroke="' + ACCENT + '" stroke-width="0.4"/>' +
          '</g>');
      });
    }

    /* Fuselage: a tapered capsule, nose right. */
    var bowX = L - W * 0.5;
    var tailX = W * 0.35;
    parts.push('<path d="' +
      'M ' + r2(tailX) + ' ' + r2(-W * 0.28) +
      ' L ' + r2(bowX) + ' ' + r2(-W * 0.5) +
      ' Q ' + r2(L) + ' ' + r2(-W * 0.1) + ' ' + r2(L) + ' 0' +
      ' Q ' + r2(L) + ' ' + r2(W * 0.1) + ' ' + r2(bowX) + ' ' + r2(W * 0.5) +
      ' L ' + r2(tailX) + ' ' + r2(W * 0.28) +
      ' Q ' + r2(tailX * 0.3) + ' 0 ' + r2(tailX) + ' ' + r2(-W * 0.28) +
      ' Z" fill="#F7F9FC" stroke="' + INK + '" stroke-width="0.5"/>');

    /* Tail fin, seen from above as a small wedge on the centreline. */
    parts.push('<polygon points="' +
      polyPoints([
        [hsX + hsChord * 0.3, 0],
        [hsX - hsChord * 0.8, 0],
        [L * 0.015, 0]
      ]) + '" fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.35" opacity="0.65"/>');

    /* Doors / overwing exits. */
    var ds = doorStations(ac);
    ds.forEach(function (d) {
      var yy = d.side === 'L' ? -W * 0.5 : W * 0.5;
      var h = Math.max(1.6, W * 0.42);
      var datum = hotspots ? ' data-hotspot="door" data-side="' + d.side + '" data-station="' + r2(d.stationM) + '" data-door="' + d.n + '"' : '';
      parts.push('<line x1="' + r2(d.stationM) + '" y1="' + r2(yy - h / 2) +
        '" x2="' + r2(d.stationM) + '" y2="' + r2(yy + h / 2) +
        '" stroke="' + ACCENT + '" stroke-width="' + r2(Math.max(0.7, W * 0.18)) + '" stroke-linecap="round"' + datum + '/>');
    });

    /* Overwing exits. */
    var ow = ac.exits.overwing || 0;
    if (ow > 0) {
      var rootX = L * fam.wingPos;
      var perSide = Math.max(1, Math.round(ow / 2));
      for (var s = -1; s <= 1; s += 2) {
        for (var k = 0; k < perSide; k++) {
          var fx = rootX - (L * 0.05) - k * (L * 0.055);
          var yy2 = s * (W * 0.5 + 0.4);
          var datum2 = hotspots ? ' data-hotspot="overwing" data-side="' + (s < 0 ? 'L' : 'R') + '" data-station="' + r2(fx) + '"' : '';
          parts.push('<rect x="' + r2(fx - 0.6) + '" y="' + r2(yy2 - Math.max(0.7, W * 0.34) / 2) +
            '" width="1.2" height="' + r2(Math.max(0.7, W * 0.34)) +
            '" rx="0.5" fill="' + WARN + '"' + datum2 + '/>');
        }
      }
    }

    /* Scale bar. Each drawing fills its own box, so this is what conveys the
       real size: a 20 m bar looks short on an A380 and long on an ATR. */
    var sbLen = 20;
    var sbX = minX + pad * 0.4;
    var sbY = maxY - pad * 0.32;
    var sbFont = Math.max(1.9, L * 0.026);
    parts.push('<g class="scalebar">' +
      '<line x1="' + r2(sbX) + '" y1="' + r2(sbY) + '" x2="' + r2(sbX + sbLen) + '" y2="' + r2(sbY) +
      '" stroke="' + INK + '" stroke-width="0.45"/>' +
      '<line x1="' + r2(sbX) + '" y1="' + r2(sbY - pad * 0.16) + '" x2="' + r2(sbX) + '" y2="' + r2(sbY + pad * 0.16) +
      '" stroke="' + INK + '" stroke-width="0.45"/>' +
      '<line x1="' + r2(sbX + sbLen) + '" y1="' + r2(sbY - pad * 0.16) + '" x2="' + r2(sbX + sbLen) + '" y2="' + r2(sbY + pad * 0.16) +
      '" stroke="' + INK + '" stroke-width="0.45"/>' +
      '<text x="' + r2(sbX + sbLen / 2) + '" y="' + r2(sbY - pad * 0.26) +
      '" text-anchor="middle" font-size="' + r2(sbFont) + '" fill="' + INK + '">' + sbLen + ' m</text>' +
      '</g>');

    parts.push('</svg>');
    return parts.join('');
  }

  /* ── Side view ───────────────────────────────────────────────────────── */

  function sideSVG(ac, opts) {
    opts = opts || {};
    var hotspots = opts.hotspots !== false;
    var fam = FAMILY[ac.artKey] || FAMILY.narrowTwin;
    var L = ac.dims.lengthM;
    var H = ac.dims.heightM;
    var W = ac.dims.widthM;
    var pad = Math.max(3, L * 0.05);
    /* Screen coordinates: y grows downward. The ground line sits near the
       bottom and the fin top near y = 0, so the profile reads the right way
       up. */
    var groundY = H;
    var bodyCy = H * 0.68;
    var bodyR = Math.max(W * 0.5, H * 0.07);

    var minX = -pad, maxX = L + pad;
    var minY = -pad * 0.4, maxY = H + pad * 0.55;
    var vbW = maxX - minX, vbH = maxY - minY;

    var parts = [];
    parts.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
      r2(minX) + ' ' + r2(minY) + ' ' + r2(vbW) + ' ' + r2(vbH) +
      '" class="ac-side" role="img" aria-label="' + ac.name + ' side view">');

    /* Ground line. */
    parts.push('<line x1="' + r2(minX) + '" y1="' + groundY + '" x2="' + r2(maxX) +
      '" y2="' + groundY + '" stroke="' + HULL_EDGE + '" stroke-width="0.4" stroke-dasharray="1.6 1.4"/>');

    /* Fuselage capsule. */
    parts.push('<rect x="' + r2(W * 0.2) + '" y="' + r2(bodyCy - bodyR) +
      '" width="' + r2(L - W * 0.2) + '" height="' + r2(bodyR * 2) +
      '" rx="' + r2(bodyR) + '" fill="#F7F9FC" stroke="' + INK + '" stroke-width="0.5"/>');

    /* Tail fin. */
    var finX = L * 0.10;
    var finTopY = pad * 0.15;
    parts.push('<path d="M ' + r2(finX + L * 0.11) + ' ' + r2(bodyCy - bodyR * 0.4) +
      ' L ' + r2(finX + L * 0.045) + ' ' + r2(finTopY) +
      ' L ' + r2(finX - L * 0.02) + ' ' + r2(finTopY + H * 0.08) +
      ' L ' + r2(finX) + ' ' + r2(bodyCy - bodyR * 0.4) + ' Z"' +
      ' fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.4"/>');

    /* Wing root, in profile. */
    var wr = L * fam.wingPos;
    parts.push('<polygon points="' +
      polyPoints([
        [wr - L * fam.rootChord * 0.5, bodyCy + bodyR * 0.5],
        [wr + L * fam.rootChord * 0.5, bodyCy + bodyR * 0.5],
        [wr + L * fam.rootChord * 0.1, bodyCy + bodyR * 0.5 + H * 0.05],
        [wr - L * fam.rootChord * 0.6, bodyCy + bodyR * 0.5 + H * 0.05]
      ]) + '" fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.4"/>');

    /* Engines in profile. */
    if (fam.engines === 'rearFuselage2') {
      var rp = L * 0.30, rl = L * 0.16, rr = Math.max(W * 0.16, H * 0.045);
      parts.push('<rect x="' + r2(rp - rl / 2) + '" y="' + r2(bodyCy + bodyR * 0.1) +
        '" width="' + r2(rl) + '" height="' + r2(rr * 2) + '" rx="' + r2(rr) +
        '" fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.4"/>');
      parts.push('<circle cx="' + r2(rp + rl / 2 - rr * 0.6) + '" cy="' + r2(bodyCy + bodyR * 0.1) +
        '" r="' + r2(rr * 0.8) + '" fill="none" stroke="' + ACCENT + '" stroke-width="0.4"/>');
    } else if (fam.engines === 'props2') {
      /* High wing on top of the fuselage, engine and propeller hung from it,
         so the disc sits well clear of the ground. */
      var ppx = L * fam.wingPos + L * 0.06, ppr = Math.min(H * 0.26, W * 0.8);
      var wingY = bodyCy - bodyR * 0.75;
      parts.push('<rect x="' + r2(ppx - L * 0.06) + '" y="' + r2(wingY - ppr * 0.22) +
        '" width="' + r2(L * 0.14) + '" height="' + r2(ppr * 0.5) + '" rx="' + r2(ppr * 0.25) +
        '" fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.4"/>');
      /* Propeller disc seen edge-on becomes a tall ellipse. */
      parts.push('<ellipse cx="' + r2(ppx) + '" cy="' + r2(wingY) +
        '" rx="' + r2(ppr * 0.14) + '" ry="' + r2(ppr) +
        '" fill="rgba(233,237,243,.4)" stroke="' + HULL_EDGE + '" stroke-width="0.4"/>');
    } else {
      engineNacelles(ac, fam).forEach(function (n) {
        var ex = L * fam.wingPos;
        var len = n.len, eR = Math.max(n.width * 0.5, H * 0.035);
        /* Some types hang engines low; keep the pod clear of the ground. */
        var nacY = bodyCy + bodyR * 1.1;
        var maxBottom = groundY - H * 0.03;
        if (nacY + eR * 2 > maxBottom) nacY = maxBottom - eR * 2;
        parts.push('<rect x="' + r2(ex - len * 0.2) + '" y="' + r2(nacY) +
          '" width="' + r2(len) + '" height="' + r2(eR * 2) +
          '" rx="' + r2(eR) + '" fill="' + HULL + '" stroke="' + HULL_EDGE + '" stroke-width="0.4"/>');
        /* Inlet highlight at the FRONT (nose is to the right). */
        parts.push('<circle cx="' + r2(ex - len * 0.2 + len - eR * 0.7) + '" cy="' + r2(nacY + eR) +
          '" r="' + r2(eR * 0.5) + '" fill="none" stroke="' + ACCENT + '" stroke-width="0.4"/>');
      });
    }

    /* Landing gear. Wheel centres sit one radius above the ground so the
       tyres rest on it rather than straddling it. */
    var wheelR = Math.max(0.5, H * 0.02);
    var wheelCy = groundY - wheelR;
    var noseX = L * 0.86;
    var mainX = L * 0.44;
    parts.push('<line x1="' + r2(noseX) + '" y1="' + r2(bodyCy + bodyR) +
      '" x2="' + r2(noseX) + '" y2="' + r2(wheelCy) + '" stroke="' + INK + '" stroke-width="0.5"/>');
    if (ac.gear.mainLegs >= 2) {
      parts.push('<line x1="' + r2(mainX) + '" y1="' + r2(bodyCy + bodyR) +
        '" x2="' + r2(mainX) + '" y2="' + r2(wheelCy) + '" stroke="' + INK + '" stroke-width="0.5"/>');
      if (ac.gear.mainLegs === 4) {
        parts.push('<line x1="' + r2(mainX + L * 0.06) + '" y1="' + r2(bodyCy + bodyR) +
          '" x2="' + r2(mainX + L * 0.06) + '" y2="' + r2(wheelCy) + '" stroke="' + INK + '" stroke-width="0.5"/>');
      }
    }
    parts.push('<circle cx="' + r2(noseX) + '" cy="' + r2(wheelCy) + '" r="' + r2(wheelR) + '" fill="' + INK + '"/>');
    parts.push('<circle cx="' + r2(mainX) + '" cy="' + r2(wheelCy) + '" r="' + r2(wheelR) + '" fill="' + INK + '"/>');

    /* Doors in profile. */
    doorStations(ac).filter(function (d) { return d.side === 'L'; }).forEach(function (d) {
      var datum = hotspots ? ' data-hotspot="door" data-side="' + d.side + '" data-station="' + r2(d.stationM) + '"' : '';
      parts.push('<rect x="' + r2(d.stationM - 0.5) + '" y="' + r2(bodyCy - bodyR * 0.35) +
        '" width="1" height="' + r2(bodyR * 1.35) + '" fill="' + ACCENT + '"' + datum + '/>');
    });

    /* Overall height datum. */
    parts.push('<line x1="' + r2(maxX - pad * 0.35) + '" y1="' + r2(groundY) + '" x2="' + r2(maxX - pad * 0.35) +
      '" y2="0" stroke="' + GOLD + '" stroke-width="0.4"/>');
    parts.push('<line x1="' + r2(maxX - pad * 0.45) + '" y1="0" x2="' + r2(maxX - pad * 0.25) +
      '" y2="0" stroke="' + GOLD + '" stroke-width="0.4"/>');
    parts.push('<line x1="' + r2(maxX - pad * 0.45) + '" y1="' + r2(groundY) + '" x2="' + r2(maxX - pad * 0.25) +
      '" y2="' + r2(groundY) + '" stroke="' + GOLD + '" stroke-width="0.4"/>');
    parts.push('<text x="' + r2(maxX - pad * 0.5) + '" y="' + r2(pad * 0.9) +
      '" font-size="' + r2(Math.max(2.0, H * 0.085)) + '" text-anchor="end" fill="' + GOLD + '">' + H + ' m</text>');

    parts.push('</svg>');
    return parts.join('');
  }

  global.ARFF_ART = {
    planSVG: planSVG,
    sideSVG: sideSVG,
    doorStations: doorStations,
    FAMILY: FAMILY
  };
})(window);
